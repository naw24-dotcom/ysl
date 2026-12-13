/* ======================================================
   LIBRARY: yahan kitabein aur series likho.
   - Nayi kitab: books ke andar ek aur { ... } line add karo.
   - id wali kitab khulti hai (neeche BOOK_REGISTRY mein uska data hai).
   - bina id wali kitab "Coming soon" dikhti hai.
   library-data.js ko chapters.js aur mir.js ke BAAD load karna hai.
   ====================================================== */
const LIBRARY = [
  {
    series: "Legacy of Gods",
    books: [
      { id: "story", no: 3, title: typeof NOVEL_TITLE !== "undefined" ? NOVEL_TITLE : "Legacy of Gods" },
    ],
  },
  {
    series: "MIR",
    books: [
      { id: "mir", no: 1, title: "The Art of Obsession" },
      { no: 2, title: "Book Two" },
      { no: 3, title: "Book Three" },
      { no: 4, title: "Book Four" },
      { no: 5, title: "Book Five" },
    ],
  },
];

/* Har khulne wali kitab: progress ki key, chapters, aur aakhir ka text */
const BOOK_REGISTRY = {
  story: {
    key: "janu_reader_v1",
    label: "Legacy of Gods · Book 3",
    chapters: () => (typeof CHAPTERS !== "undefined" ? CHAPTERS : []),
    end: "The next chapter is on its way ✨",
  },
  mir: {
    key: "janu_reader_mir_v1",
    label: "MIR · Book One",
    chapters: () => (typeof MIR_CHAPTERS !== "undefined" ? MIR_CHAPTERS : []),
    end: "End of Book One 🖤 Thank you for reading.",
  },
};
