document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll(".section");
  const searchInput = document.getElementById("search");

  // Section switching
  function showSection(id) {
    sections.forEach(sec => sec.classList.toggle("active", sec.id === id));
    navLinks.forEach(link => link.classList.toggle("active", link.dataset.target === id));
    searchInput.value = "";
    filterCards("");
  }

  navLinks.forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const target = link.dataset.target;
      showSection(target);
      history.replaceState(null, "", "#" + target);
    });
  });

  // Open section from URL hash
  const hash = location.hash.replace("#", "");
  if (hash && document.getElementById(hash)) {
    showSection(hash);
  }

  // Search filter (works inside the visible section)
  function filterCards(query) {
    const q = query.trim().toLowerCase();
    document.querySelectorAll(".section.active .searchable").forEach(card => {
      const text = card.textContent.toLowerCase();
      card.classList.toggle("hidden", q !== "" && !text.includes(q));
    });
  }

  searchInput.addEventListener("input", e => filterCards(e.target.value));
});
