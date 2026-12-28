// HERA II marathon: what the marathon's two pages show.
// strip.html (OBS source "BRS Marathon Live Strip") and rules-card.html (OBS source "BRS Marathon Rules Card")
// read this file every 15 seconds. A change committed here reaches the stream once GitHub Pages has
// published it. Nothing on the streaming computer needs touching.
//
//   start    the go-live moment, as "YYYY-MM-DDTHH:MM:SS-06:00". "" leaves the strip at zero.
//   banked   optional: the marathon clock as read at a moment, { clock: "H:MM:SS", at: "<moment>" }.
//            The strip then shades how far the time already on the clock reaches. null for none.
//   strip    the strip's length in hours and its marks
//   card     the rules card: where it sits on the 1920x1080 picture (x, y from the top left corner,
//            scale 1 = full screen) and every word on it
//
// Built 2026-12-28 in HERA II's session, on the Director's word: the marathon's pieces are changed from
// Shiro like the rest of HERA II Remote. The words are November's, unchanged.
window.MARATHON = {
  start: "2026-12-27T12:16:33-06:00",
  banked: null,

  strip: {
    hours: 48,
    first: { big: "GO", small: "MINECRAFT" },
    marks: [
      { at: 8,  big: "8:00" },
      { at: 12, big: "12H" },
      { at: 24, big: "24H", small: "HALFWAY" },
      { at: 36, big: "36H" }
    ],
    last: { big: "48H", small: "THE WALL" }
  },

  card: {
    x: 597, y: 168, scale: 0.689,
    eyebrow: "Subathon rules",
    title: "MINECRAFT MARATHON",
    tag: "Your support keeps the world running.",
    clock: "8:00:00",
    clockLeft: "STARTS AT 8:00",
    clockRight: "HARD CAP 48H",
    howHeading: "How it works",
    how: "The clock starts at 8 hours. Your support adds time. When it hits zero, the marathon ends. Hard cap at 48 hours.",
    tableHead: ["Support", "Time added"],
    rows: [
      ["Tier 1 / gift / Prime sub", "+15 MIN"],
      ["Tier 2 sub", "+30 MIN"],
      ["Tier 3 sub", "+75 MIN"],
      ["100 bits", "+3 MIN"],
      ["Tip", "+3 MIN PER $1"]
    ],
    // the boxes on the right, top to bottom; cyan: true gives a box the cyan edge
    boxes: [
      { heading: "Gift subs", big: "35% OFF 5+ GIFTS", line: "Gift 5 or more Tier 1 subs for 35% less, all marathon long.", cyan: true },
      { heading: "The wheel", big: "1 SUB · 350 BITS · $5 TIP = 1 SPIN", line: "Double spins in Happy Hour." }
    ]
  }
};
