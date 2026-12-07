// ============ POEMS (public domain) ============
const POEMS = [
  {
    title: "Sonnet 18", author: "William Shakespeare", year: 1609,
    note: "Shoir sevgilisini yozga qiyoslaydi, lekin uning go'zalligi undan ham abadiy ekanini aytadi.",
    text: `Shall I compare thee to a summer's day?
Thou art more lovely and more temperate:
Rough winds do shake the darling buds of May,
And summer's lease hath all too short a date;
Sometime too hot the eye of heaven shines,
And often is his gold complexion dimm'd;
And every fair from fair sometime declines,
By chance or nature's changing course untrimm'd;
But thy eternal summer shall not fade
Nor lose possession of that fair thou ow'st;
Nor shall Death brag thou wander'st in his shade,
When in eternal lines to time thou grow'st:
So long as men can breathe or eyes can see,
So long lives this, and this gives life to thee.`
  },
  {
    title: "The Tyger", author: "William Blake", year: 1794,
    note: "Yirtqich yo'lbarsning go'zalligi va dahshatiga hayrat: uni qanday qudrat yaratgan?",
    text: `Tyger Tyger, burning bright,
In the forests of the night;
What immortal hand or eye,
Could frame thy fearful symmetry?

In what distant deeps or skies.
Burnt the fire of thine eyes?
On what wings dare he aspire?
What the hand, dare seize the fire?

And what shoulder, & what art,
Could twist the sinews of thy heart?
And when thy heart began to beat,
What dread hand? & what dread feet?

What the hammer? what the chain?
In what furnace was thy brain?
What the anvil? what dread grasp
Dare its deadly terrors clasp?

When the stars threw down their spears,
And water'd heaven with their tears:
Did he smile his work to see?
Did he who made the Lamb make thee?

Tyger Tyger burning bright,
In the forests of the night:
What immortal hand or eye,
Dare frame thy fearful symmetry?`
  },
  {
    title: "The Lamb", author: "William Blake", year: 1789,
    note: "Kichkina qo'zichoqqa murojaat: seni kim yaratgan? Bolalarcha sodda, ammo chuqur she'r.",
    text: `Little Lamb who made thee
Dost thou know who made thee
Gave thee life & bid thee feed.
By the stream & o'er the mead;
Gave thee clothing of delight,
Softest clothing wooly bright;
Gave thee such a tender voice,
Making all the vales rejoice!
Little Lamb who made thee
Dost thou know who made thee

Little Lamb I'll tell thee,
Little Lamb I'll tell thee!
He is called by thy name,
For he calls himself a Lamb:
He is meek & he is mild,
He became a little child:
I a child & thou a lamb,
We are called by his name.
Little Lamb God bless thee.
Little Lamb God bless thee.`
  },
  {
    title: "Hope is the thing with feathers", author: "Emily Dickinson", year: 1891,
    note: "Umid qalbda yashaydigan, so'zsiz kuylaydigan va hech narsa so'ramaydigan qushga o'xshaydi.",
    text: `"Hope" is the thing with feathers
That perches in the soul,
And sings the tune without the words,
And never stops at all,

And sweetest in the gale is heard;
And sore must be the storm
That could abash the little Bird
That kept so many warm.

I've heard it in the chillest land,
And on the strangest Sea;
Yet, never, in extremity,
It asked a crumb of me.`
  },
  {
    title: "I'm Nobody! Who are you?", author: "Emily Dickinson", year: 1891,
    note: "Shuhrat va mashhurlikning kulgili tomoni haqida hazilkash she'r.",
    text: `I'm Nobody! Who are you?
Are you—Nobody—too?
Then there's a pair of us!
Don't tell! they'd advertise—you know!

How dreary—to be—Somebody!
How public—like a Frog—
To tell one's name—the livelong June—
To an admiring Bog!`
  },
  {
    title: "I Wandered Lonely as a Cloud", author: "William Wordsworth", year: 1807,
    note: "Yolg'iz sayr paytida ko'rilgan narsisslar manzarasi keyinchalik xotirada quvonch manbaiga aylanadi.",
    text: `I wandered lonely as a cloud
That floats on high o'er vales and hills,
When all at once I saw a crowd,
A host, of golden daffodils;
Beside the lake, beneath the trees,
Fluttering and dancing in the breeze.

Continuous as the stars that shine
And twinkle on the milky way,
They stretch'd in never-ending line
Along the margin of a bay:
Ten thousand saw I at a glance,
Tossing their heads in sprightly dance.

The waves beside them danced; but they
Out-did the sparkling waves in glee:
A poet could not but be gay,
In such a jocund company:
I gazed—and gazed—but little thought
What wealth the show to me had brought:

For oft, when on my couch I lie
In vacant or in pensive mood,
They flash upon that inward eye
Which is the bliss of solitude;
And then my heart with pleasure fills,
And dances with the daffodils.`
  },
  {
    title: "Ozymandias", author: "Percy Bysshe Shelley", year: 1818,
    note: "Buyuk shoh haykali vayron bo'lib yotibdi: har qanday qudrat va shon-shuhrat vaqt oldida o'tkinchi.",
    text: `I met a traveller from an antique land,
Who said—"Two vast and trunkless legs of stone
Stand in the desert. . . . Near them, on the sand,
Half sunk a shattered visage lies, whose frown,
And wrinkled lip, and sneer of cold command,
Tell that its sculptor well those passions read
Which yet survive, stamped on these lifeless things,
The hand that mocked them, and the heart that fed;
And on the pedestal, these words appear:
My name is Ozymandias, King of Kings;
Look on my Works, ye Mighty, and despair!
Nothing beside remains. Round the decay
Of that colossal Wreck, boundless and bare
The lone and level sands stretch far away."`
  },
  {
    title: "If—", author: "Rudyard Kipling", year: 1910,
    note: "Otaning o'g'liga nasihati: sabr, o'ziga ishonch va matonat bilan haqiqiy inson bo'lish yo'li.",
    text: `If you can keep your head when all about you
Are losing theirs and blaming it on you,
If you can trust yourself when all men doubt you,
But make allowance for their doubting too;
If you can wait and not be tired by waiting,
Or being lied about, don't deal in lies,
Or being hated, don't give way to hating,
And yet don't look too good, nor talk too wise:

If you can dream—and not make dreams your master;
If you can think—and not make thoughts your aim;
If you can meet with Triumph and Disaster
And treat those two impostors just the same;
If you can bear to hear the truth you've spoken
Twisted by knaves to make a trap for fools,
Or watch the things you gave your life to, broken,
And stoop and build 'em up with worn-out tools:

If you can make one heap of all your winnings
And risk it on one turn of pitch-and-toss,
And lose, and start again at your beginnings
And never breathe a word about your loss;
If you can force your heart and nerve and sinew
To serve your turn long after they are gone,
And so hold on when there is nothing in you
Except the Will which says to them: "Hold on!"

If you can talk with crowds and keep your virtue,
Or walk with Kings—nor lose the common touch,
If neither foes nor loving friends can hurt you,
If all men count with you, but none too much;
If you can fill the unforgiving minute
With sixty seconds' worth of distance run,
Yours is the Earth and everything that's in it,
And—which is more—you'll be a Man, my son!`
  },
  {
    title: "Invictus", author: "William Ernest Henley", year: 1888,
    note: "Eng og'ir sinovlarda ham taslim bo'lmaslik va o'z taqdirining egasi bo'lish haqida.",
    text: `Out of the night that covers me,
Black as the pit from pole to pole,
I thank whatever gods may be
For my unconquerable soul.

In the fell clutch of circumstance
I have not winced nor cried aloud.
Under the bludgeonings of chance
My head is bloody, but unbowed.

Beyond this place of wrath and tears
Looms but the Horror of the shade,
And yet the menace of the years
Finds, and shall find me, unafraid.

It matters not how strait the gate,
How charged with punishments the scroll,
I am the master of my fate,
I am the captain of my soul.`
  },
  {
    title: "A Red, Red Rose", author: "Robert Burns", year: 1794,
    note: "Sevgi haqidagi mashhur she'r: sevgilisini qizil atirgulga va yoqimli kuyga o'xshatadi. (Shotland lahjasida.)",
    text: `O my Luve is like a red, red rose
That's newly sprung in June;
O my Luve is like the melodie
That's sweetly play'd in tune.

As fair art thou, my bonnie lass,
So deep in luve am I;
And I will luve thee still, my dear,
Till a' the seas gang dry.

Till a' the seas gang dry, my dear,
And the rocks melt wi' the sun;
I will luve thee still, my dear,
While the sands o' life shall run.

And fare thee weel, my only Luve!
And fare thee weel a while!
And I will come again, my Luve,
Tho' it were ten thousand mile.`
  },
  {
    title: "Bright Star", author: "John Keats", year: 1820,
    note: "Shoir yulduzdek sobit bo'lishni orzu qiladi, lekin sevgilisining yonida yashashni afzal ko'radi.",
    text: `Bright star, would I were stedfast as thou art—
Not in lone splendour hung aloft the night
And watching, with eternal lids apart,
Like nature's patient, sleepless Eremite,
The moving waters at their priestlike task
Of pure ablution round earth's human shores,
Or gazing on the new soft-fallen mask
Of snow upon the mountains and the moors—
No—yet still stedfast, still unchangeable,
Pillow'd upon my fair love's ripening breast,
To feel for ever its soft fall and swell,
Awake for ever in a sweet unrest,
Still, still to hear her tender-taken breath,
And so live ever—or else swoon to death.`
  },
  {
    title: "Leisure", author: "William Henry Davies", year: 1911,
    note: "Shoshilinch hayotda to'xtab, atrofga qarashga vaqt topa olmasak, bu qanday hayot?",
    text: `What is this life if, full of care,
We have no time to stand and stare.

No time to stand beneath the boughs
And stare as long as sheep or cows:

No time to see, when woods we pass,
Where squirrels hide their nuts in grass:

No time to see, in broad daylight,
Streams full of stars, like skies at night:

No time to turn at Beauty's glance,
And watch her feet, how they can dance:

No time to wait till her mouth can
Enrich that smile her eyes began?

A poor life this if, full of care,
We have no time to stand and stare.`
  }
];

// ============ ARTICLES (original, written for this site) ============
const ARTICLES = [
  {
    title: "Why Reading Poetry Improves Your English",
    meta: "Language learning | 3 min read",
    uz: "She'r kam so'zda ko'p ma'no beradi, talaffuz va ritmni his qilishga yordam beradi.",
    body: [
      "Poetry packs a lot of meaning into very few words. Because every word is chosen with care, readers meet vocabulary, rhythm and imagery in their most concentrated form. Reading a short poem several times shows you how words work together, something that is hard to see in long, ordinary texts.",
      "Poems also train your ear. Rhyme and rhythm help you feel the natural stress patterns of English. Try reading a poem aloud, record yourself, and compare your voice with a native speaker's reading. You will quickly notice where your pronunciation can improve.",
      "Finally, poetry encourages slow, attentive reading. This habit helps you in exams and in everyday life, because you learn to notice details, tone and hidden meaning."
    ]
  },
  {
    title: "How to Build a Daily Reading Habit",
    meta: "Study skills | 3 min read",
    uz: "Kuniga 10 daqiqadan boshlab, o'qishni odatga aylantirish yo'llari.",
    body: [
      "The secret of a reading habit is to start small. Ten minutes a day is better than two hours once a week. Choose a fixed time, for example after dinner or before sleep, and link reading to something you already do every day.",
      "Pick material you actually enjoy. If a book feels like a punishment, you will stop reading it. Short stories, poems, blog posts and news articles are all excellent choices for English learners.",
      "Keep a small notebook for new words and write one sentence for each. At the end of the week, review your list. Tracking your progress on a calendar also helps, because every marked day motivates you to keep going."
    ]
  },
  {
    title: "The Origins of English Proverbs",
    meta: "Culture | 4 min read",
    uz: "Ingliz maqollari qayerdan kelgan: og'zaki an'ana, Injil, Ezop masallari va yozuvchilar.",
    body: [
      "Proverbs are short sayings that carry the experience of many generations. Most of them began as spoken language, passed from parent to child, from farmer to neighbour, from merchant to customer. Nobody knows who first said 'Many hands make light work', but everybody understands it.",
      "Many English proverbs come from older sources: the Bible, ancient fables such as those of Aesop, Latin sayings, and medieval folk wisdom. Later, writers like Shakespeare gave new life to old expressions, and collectors such as John Ray, who published a famous collection of English proverbs in 1670, helped to preserve them in writing.",
      "Today proverbs are still very useful for learners. They teach grammar in short, memorable sentences, and they show how English speakers think about work, friendship, time and money."
    ]
  },
  {
    title: "Practical Tips for Learning New Vocabulary",
    meta: "Language learning | 4 min read",
    uz: "Yangi so'zlarni kontekstda o'rganish, takrorlash va gap tuzish orqali eslab qolish.",
    body: [
      "Learn words in context, not in isolation. A word list can tell you what 'bright' means, but a sentence like 'Bright star, would I were stedfast as thou art' shows you how a word lives in real language.",
      "Use spaced repetition. Review a new word after one day, then after three days, then after a week. Each review moves the word deeper into long-term memory. Flashcard apps can automate this, but a simple notebook works too.",
      "Most importantly, use new words yourself. Write three sentences with each one, or try to include it in a conversation today. A word you use once is worth ten words you only read."
    ]
  },
  {
    title: "Why Mistakes Are Part of Learning",
    meta: "Motivation | 3 min read",
    uz: "Xatolardan qo'rqmaslik: ular o'rganish jarayonining tabiiy qismi.",
    body: [
      "Many learners are afraid to speak because they do not want to make mistakes. But mistakes are not a sign of failure; they are proof that you are trying. Every error shows you exactly what you still need to practise.",
      "Think about how children learn their first language. They make hundreds of mistakes and nobody expects them to be perfect. Adults can learn in the same way: speak first, correct later.",
      "A useful habit is to keep a 'mistake journal'. Write down each error and the correct form. After a month you will see clear progress, and your confidence will grow with it."
    ]
  },
  {
    title: "A Short Guide to Shakespeare's Language",
    meta: "Literature | 4 min read",
    uz: "Shekspir tilidagi 'thou', 'thee', 'hath' kabi so'zlar va ularni qanday tushunish kerak.",
    body: [
      "Shakespeare wrote in Early Modern English, which is close to our English but not identical. You will often see 'thou' (you, singular), 'thee' (you, as an object), 'thy' (your) and endings such as '-eth' in words like 'hath' (has) and 'doth' (does).",
      "A good way to read Shakespeare is to start with the sonnets. He wrote 154 of them, each with just fourteen lines. Read the poem once for the general idea, then again slowly, looking up difficult words. Reading aloud makes the rhythm clear.",
      "Shakespeare is also often credited with introducing or popularising many everyday words and phrases. Even if some of these claims are debated, it is true that his work shaped the English we speak today."
    ]
  },
  {
    title: "Improve Your English by Listening",
    meta: "Study skills | 3 min read",
    uz: "Tinglab tushunish ko'nikmasini podkastlar va 'shadowing' usuli bilan rivojlantirish.",
    body: [
      "Listening is one of the most important and most neglected skills. If you cannot understand spoken English, speaking becomes much harder as well. Fortunately, there is more audio material available today than ever before.",
      "Start with short podcasts or videos on topics that interest you. Listen first without subtitles, then with English subtitles, and finally listen again without them. This three-step method trains your ear step by step.",
      "Try 'shadowing': play a short sentence and repeat it immediately, copying the speaker's rhythm and intonation. Five minutes a day is enough to improve your pronunciation and fluency."
    ]
  },
  {
    title: "How to Write a Simple Essay in English",
    meta: "Writing | 4 min read",
    uz: "Insho tuzilishi: kirish, asosiy qism va xulosa. Oddiy va aniq yozish qoidalari.",
    body: [
      "A good essay has three parts: an introduction, a body and a conclusion. In the introduction, present your topic and state your main idea in one clear sentence, often called the thesis.",
      "Each paragraph of the body should discuss one idea. Begin with a topic sentence, then add reasons, examples and explanations. Use linking words such as 'however', 'for example' and 'therefore' to connect your thoughts.",
      "In the conclusion, repeat your main idea in new words and finish with a final thought. Always leave time to read your essay again and correct spelling and grammar mistakes."
    ]
  }
];

// ============ PROVERBS: [English, Uzbek meaning, category] ============
const PROVERBS = [
  // Mehnat
  ["Practice makes perfect.", "Mashq mukammallik keltiradi.", "Mehnat"],
  ["Where there's a will, there's a way.", "Istak bo'lsa, yo'l topiladi.", "Mehnat"],
  ["No pain, no gain.", "Mashaqqatsiz natija bo'lmaydi.", "Mehnat"],
  ["Rome wasn't built in a day.", "Katta ishlar bir kunda bitmaydi.", "Mehnat"],
  ["The early bird catches the worm.", "Erta turgan yutadi.", "Mehnat"],
  ["Strike while the iron is hot.", "Temir qizigida bos: fursatni boy berma.", "Mehnat"],
  ["Actions speak louder than words.", "Harakat so'zdan kuchli.", "Mehnat"],
  ["A journey of a thousand miles begins with a single step.", "Ming chaqirimlik yo'l bir qadamdan boshlanadi.", "Mehnat"],
  ["Slow and steady wins the race.", "Sekin, lekin barqaror harakat qilgan yutadi.", "Mehnat"],
  ["Many hands make light work.", "Ko'pchilik bilan ish yengil bo'ladi.", "Mehnat"],
  ["Don't put off till tomorrow what you can do today.", "Bugungi ishni ertaga qoldirma.", "Mehnat"],
  ["If at first you don't succeed, try, try again.", "Birinchi urinish bo'lmasa, qayta urin.", "Mehnat"],

  // Donolik
  ["Knowledge is power.", "Bilim — kuch.", "Donolik"],
  ["Look before you leap.", "Sakrashdan oldin qara: o'ylab ish qil.", "Donolik"],
  ["Better safe than sorry.", "Afsuslanishdan ko'ra ehtiyot bo'lgan yaxshi.", "Donolik"],
  ["A stitch in time saves nine.", "O'z vaqtida qilingan ish katta muammodan saqlaydi.", "Donolik"],
  ["Curiosity killed the cat.", "Haddan ortiq qiziquvchanlik zarar keltirishi mumkin.", "Donolik"],
  ["Don't judge a book by its cover.", "Kitobni muqovasiga qarab baholama.", "Donolik"],
  ["All that glitters is not gold.", "Yaltiraganning hammasi oltin emas.", "Donolik"],
  ["The pen is mightier than the sword.", "Qalam qilichdan kuchli.", "Donolik"],
  ["Two heads are better than one.", "Ikki bosh bir boshdan yaxshi.", "Donolik"],
  ["Fortune favors the bold.", "Jasurlarga omad kulib boqadi.", "Donolik"],
  ["An apple a day keeps the doctor away.", "Kuniga bitta olma shifokordan uzoqlashtiradi.", "Donolik"],
  ["Speech is silver, silence is golden.", "Gap kumush, sukut oltin.", "Donolik"],
  ["Too many cooks spoil the broth.", "Oshpaz ko'p bo'lsa, osh sho'r bo'ladi.", "Donolik"],

  // Do'stlik
  ["A friend in need is a friend indeed.", "Qiyinchilikda do'st bilinadi.", "Do'stlik"],
  ["Birds of a feather flock together.", "O'xshash o'xshash bilan yuradi.", "Do'stlik"],
  ["A man is known by the company he keeps.", "Odam do'stidan bilinadi.", "Do'stlik"],
  ["Out of sight, out of mind.", "Ko'zdan nari, dildan nari.", "Do'stlik"],
  ["Absence makes the heart grow fonder.", "Ayriliq sog'inchni kuchaytiradi.", "Do'stlik"],
  ["Do unto others as you would have them do unto you.", "Boshqalarga o'zing xohlagandek munosabatda bo'l.", "Do'stlik"],
  ["United we stand, divided we fall.", "Birlikda kuch bor.", "Do'stlik"],
  ["Blood is thicker than water.", "Qarindoshlik rishtasi hamma narsadan kuchli.", "Do'stlik"],

  // Sabr
  ["Patience is a virtue.", "Sabr — buyuk fazilat.", "Sabr"],
  ["Good things come to those who wait.", "Kutganga yaxshilik keladi.", "Sabr"],
  ["Every cloud has a silver lining.", "Har bir qora bulutning ortida yorug'lik bor.", "Sabr"],
  ["It's always darkest before the dawn.", "Tong oldidan eng qorong'i bo'ladi.", "Sabr"],
  ["This too shall pass.", "Bu ham o'tib ketadi.", "Sabr"],
  ["Better late than never.", "Kech bo'lsa ham, hech qachondan yaxshi.", "Sabr"],
  ["Time heals all wounds.", "Vaqt barcha yaralarni davolaydi.", "Sabr"],
  ["Time and tide wait for no man.", "Vaqt hech kimni kutmaydi.", "Sabr"],

  // Pul
  ["A penny saved is a penny earned.", "Tejagan pul topilgan pulga teng.", "Pul"],
  ["Money doesn't grow on trees.", "Pul daraxtda o'smaydi.", "Pul"],
  ["Don't put all your eggs in one basket.", "Hamma tuxumni bitta savatga solma.", "Pul"],
  ["Easy come, easy go.", "Oson kelgan oson ketadi.", "Pul"],
  ["Waste not, want not.", "Isrof qilma, muhtoj bo'lmaysan.", "Pul"],
  ["Don't count your chickens before they hatch.", "Natija chiqmasdan turib xulosa qilma.", "Pul"],

  // Hayot
  ["Honesty is the best policy.", "Halollik — eng yaxshi yo'l.", "Hayot"],
  ["Pride comes before a fall.", "Mag'rurlik yiqilishdan oldin keladi.", "Hayot"],
  ["Easier said than done.", "Aytish oson, qilish qiyin.", "Hayot"],
  ["Charity begins at home.", "Yaxshilik uydan boshlanadi.", "Hayot"],
  ["When in Rome, do as the Romans do.", "Yurtiga yarasha yur.", "Hayot"],
  ["You can't teach an old dog new tricks.", "Qari itga yangi hunar o'rgatib bo'lmaydi.", "Hayot"],
  ["The grass is always greener on the other side.", "Qo'shnining o'tlog'i doim yashilroq ko'rinadi.", "Hayot"],
  ["Where there's smoke, there's fire.", "Tutun bor joyda olov bor.", "Hayot"],
  ["Every dog has its day.", "Har kimning omadli kuni bo'ladi.", "Hayot"],
  ["Actions have consequences.", "Har bir ishning oqibati bor.", "Hayot"]
];

// ============ ONLINE SOURCES ============
const POETRY_AUTHORS = [
  "William Shakespeare", "William Blake", "Emily Dickinson", "John Keats",
  "Robert Burns", "Percy Bysshe Shelley", "William Wordsworth", "Lord Byron",
  "Edgar Allan Poe", "Walt Whitman", "Alfred Lord Tennyson", "Oscar Wilde",
  "Christina Rossetti", "Samuel Taylor Coleridge", "Thomas Hardy"
];

const WIKI_TOPICS = [
  "Poetry", "Proverb", "William Shakespeare", "Emily Dickinson",
  "English language", "Sonnet", "Haiku", "Metaphor",
  "Idiom", "Alliteration", "Romanticism", "Edgar Allan Poe",
  "Oscar Wilde", "Mark Twain", "Charles Dickens", "Jane Austen",
  "Short story", "Novel", "Fable", "Aesop"
];
