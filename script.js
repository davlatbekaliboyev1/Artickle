document.addEventListener("DOMContentLoaded", () => {
  const $ = id => document.getElementById(id);

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  async function getJSON(url) {
    const r = await fetch(url);
    if (!r.ok) throw new Error("HTTP " + r.status);
    return r.json();
  }

  const search = $("search");
  const countEl = $("count");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll(".section");
  let activeCat = "all";

  /* ---------- Filters (search + proverb category) ---------- */
  function applyFilters() {
    const q = search.value.trim().toLowerCase();
    let visible = 0;
    document.querySelectorAll(".section.active .searchable").forEach(card => {
      const okQ = !q || card.textContent.toLowerCase().includes(q);
      const okC = activeCat === "all" || !card.dataset.cat || card.dataset.cat === activeCat;
      const show = okQ && okC;
      card.classList.toggle("hidden", !show);
      if (show) visible++;
    });
    countEl.textContent = "Ko'rsatilmoqda: " + visible + " ta";
  }
  search.addEventListener("input", applyFilters);

  /* ---------- Navigation ---------- */
  let wikiLoaded = false;
  function showSection(id) {
    sections.forEach(s => s.classList.toggle("active", s.id === id));
    navLinks.forEach(l => l.classList.toggle("active", l.dataset.target === id));
    search.value = "";
    if (id === "articles" && !wikiLoaded) {
      wikiLoaded = true;
      loadWiki(4);
    }
    applyFilters();
  }
  navLinks.forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      showSection(link.dataset.target);
      history.replaceState(null, "", "#" + link.dataset.target);
    });
  });

  /* ---------- Poems ---------- */
  function poemCard(p) {
    const card = el("article", "card searchable");
    const d = el("details");
    const s = el("summary");
    s.append(el("span", "poem-title", p.title));
    const by = " — " + p.author + (p.year ? " (" + p.year + ")" : "");
    s.append(el("span", "meta-inline", by));
    d.append(s);
    d.append(el("div", "poem", p.text));
    if (p.note) {
      const note = el("p", "note");
      note.append(el("strong", null, "Mazmuni: "));
      note.append(document.createTextNode(p.note));
      d.append(note);
    }
    card.append(d);
    return card;
  }

  const poemsLocal = $("poems-local");
  POEMS.forEach(p => poemsLocal.append(poemCard(p)));

  // Online poems (PoetryDB)
  const POETRY_API = "https://poetrydb.org";
  const poemsOnline = $("poems-online");
  const poemsStatus = $("poems-status");
  const morePoemsBtn = $("btn-more-poems");
  const authorSelect = $("author-select");
  let pool = [];
  let shown = 0;

  POETRY_AUTHORS.forEach(a => {
    const o = el("option", null, a);
    o.value = a;
    authorSelect.append(o);
  });

  function renderMorePoems() {
    const slice = pool.slice(shown, shown + 5);
    slice.forEach(p => poemsOnline.append(poemCard(p)));
    shown += slice.length;
    morePoemsBtn.hidden = shown >= pool.length;
    applyFilters();
  }

  async function loadPoems(url) {
    poemsStatus.textContent = "Yuklanmoqda...";
    try {
      const data = await getJSON(url);
      if (!Array.isArray(data) || data.length === 0) throw new Error("empty");
      pool = data
        .filter(d => d && d.lines)
        .map(d => ({ title: d.title, author: d.author, text: d.lines.join("\n") }));
      shown = 0;
      poemsOnline.replaceChildren();
      poemsStatus.textContent = pool.length + " ta she'r topildi.";
      renderMorePoems();
    } catch (err) {
      poemsStatus.textContent = "Yuklab bo'lmadi. Internetni tekshiring yoki keyinroq urinib ko'ring.";
    }
  }

  $("btn-random-poems").addEventListener("click", () => loadPoems(POETRY_API + "/random/5"));
  $("btn-author").addEventListener("click", () => {
    if (!authorSelect.value) {
      poemsStatus.textContent = "Avval muallifni tanlang.";
      return;
    }
    loadPoems(POETRY_API + "/author/" + encodeURIComponent(authorSelect.value));
  });
  morePoemsBtn.addEventListener("click", renderMorePoems);
  loadPoems(POETRY_API + "/random/3");

  /* ---------- Articles ---------- */
  const articlesLocal = $("articles-local");
  ARTICLES.forEach(a => {
    const card = el("article", "card searchable");
    card.append(el("h3", null, a.title));
    card.append(el("p", "meta", a.meta));
    const body = el("div", "article-body");
    a.body.forEach(par => body.append(el("p", null, par)));
    card.append(body);
    const uz = el("p", "note");
    uz.append(el("strong", null, "Qisqacha: "));
    uz.append(document.createTextNode(a.uz));
    card.append(uz);
    articlesLocal.append(card);
  });

  // Wikipedia
  const WIKI_API = "https://en.wikipedia.org/api/rest_v1/page/summary/";
  const wikiBox = $("articles-wiki");
  const wikiStatus = $("wiki-status");
  const moreWikiBtn = $("btn-more-wiki");
  let wikiIdx = 0;

  async function loadWiki(n) {
    const batch = WIKI_TOPICS.slice(wikiIdx, wikiIdx + n);
    wikiIdx += batch.length;
    wikiStatus.textContent = "Yuklanmoqda...";
    const results = await Promise.allSettled(
      batch.map(t => getJSON(WIKI_API + encodeURIComponent(t.replace(/ /g, "_"))))
    );
    let ok = 0;
    results.forEach(r => {
      if (r.status === "fulfilled" && r.value && r.value.extract) {
        ok++;
        const v = r.value;
        const card = el("article", "card searchable");
        card.append(el("h3", null, v.title));
        card.append(el("p", "meta", "Source: Wikipedia"));
        card.append(el("p", null, v.extract));
        const link = el("a", "readmore", "Read the full article on Wikipedia →");
        link.href = (v.content_urls && v.content_urls.desktop && v.content_urls.desktop.page) ||
                    "https://en.wikipedia.org/wiki/" + encodeURIComponent(v.title.replace(/ /g, "_"));
        link.target = "_blank";
        link.rel = "noopener";
        card.append(link);
        wikiBox.append(card);
      }
    });
    wikiStatus.textContent = ok === 0 && batch.length
      ? "Yuklab bo'lmadi. Internetni tekshiring yoki keyinroq urinib ko'ring."
      : "";
    moreWikiBtn.hidden = wikiIdx >= WIKI_TOPICS.length;
    applyFilters();
  }
  moreWikiBtn.addEventListener("click", () => loadWiki(4));

  /* ---------- Proverbs ---------- */
  const grid = $("proverbs-grid");
  PROVERBS.forEach(([en, uz, cat]) => {
    const card = el("div", "card proverb searchable");
    card.dataset.cat = cat;
    card.append(el("p", "proverb-text", "\u201C" + en + "\u201D"));
    card.append(el("p", "proverb-meta", uz));
    card.append(el("span", "tag", cat));
    grid.append(card);
  });

  // Category chips
  const chips = $("chips");
  const cats = ["all", ...new Set(PROVERBS.map(p => p[2]))];
  cats.forEach(c => {
    const b = el("button", "chip" + (c === "all" ? " active" : ""), c === "all" ? "Barchasi" : c);
    b.addEventListener("click", () => {
      activeCat = c;
      chips.querySelectorAll(".chip").forEach(x => x.classList.toggle("active", x === b));
      applyFilters();
    });
    chips.append(b);
  });

  // Proverb of the day
  function showProverb(i) {
    const p = PROVERBS[i % PROVERBS.length];
    $("daily-text").textContent = "\u201C" + p[0] + "\u201D";
    $("daily-uz").textContent = p[1];
  }
  const now = new Date();
  const dayOfYear = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
  showProverb(dayOfYear);
  $("btn-random-proverb").addEventListener("click", () => {
    showProverb(Math.floor(Math.random() * PROVERBS.length));
  });

  /* ---------- Start ---------- */
  const hash = location.hash.replace("#", "");
  showSection(hash && document.getElementById(hash) ? hash : "poems");
});
