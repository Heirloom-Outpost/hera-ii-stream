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
// Shiro like the rest of HERA II Remote. The card's words are December's (2026-12-28): the thank-you marathon,
// no clock, beds. The strip rests this marathon: its marks below are November's and its source stays hidden.
window.MARATHON = {
  start: "",
  banked: null,

  // December 2026: the strip is the bed trail. "at" is how many beds are down; the session sets it at each bed.
  // (With no "at", the strip counts hours on air from "start", as it did in November.)
  strip: {
    hours: 100,
    at: 38,
    first: { big: "BEDS", small: "THE TREK" },
    marks: [
      { at: 20, big: "20" },
      { at: 40, big: "40" },
      { at: 50, big: "50", small: "HALFWAY" },
      { at: 60, big: "60" },
      { at: 80, big: "80" }
    ],
    last: { big: "100", small: "TO JAPAN" }
  },

  card: {
    x: 597, y: 168, scale: 0.689,
    // the short card: when "short" is here it is drawn instead of everything below it
    short: {
      title: "MINECRAFT MARATHON",
      big: "$2.50 = A BED AND YOUR SIGN",
      rows: [["Sub / gift / Prime", "1 BED"], ["Tier 2", "2 BEDS"], ["Tier 3", "5 BEDS"], ["500 bits", "2 BEDS"]],
      foot: "ALL 100 BEDS, ONE INN",
      more: "!mcm26 for more"
    },
    eyebrow: "Marathon rules",
    title: "MINECRAFT MARATHON",
    tag: "Streaming to say thank you.",
    // the box at the top right (the clock's box in November) and the two words under it
    clock: "100 BEDS",
    clockLeft: "$2.50 = 1 BED",
    clockRight: "TO JAPAN",
    howHeading: "How it works",
    how: "No clock. Streaming for as long as it feels good, up to 48 hours across the week. The trek: 60,000 blocks to the far northwest corner of BBQ SMP. At the end, a little build with a sign that says Japan.",
    tableHead: ["Support", "Beds"],
    rows: [
      ["Tier 1 / gift / Prime sub", "1 BED"],
      ["Tier 2 sub", "2 BEDS"],
      ["Tier 3 sub", "5 BEDS"],
      ["500 bits", "2 BEDS"],
      ["$5 tip", "2 BEDS"]
    ],
    // the boxes on the right, top to bottom; cyan: true gives a box the cyan edge
    boxes: [
      { heading: "Beds", big: "EVERY $2.50 = A BED AND YOUR SIGN", line: "For the first $250 of the week, because that's what goes to Japan. Tip one over and your name goes on two.", cyan: true },
      { heading: "The inn", big: "ALL 100 BEDS, ONE INN", line: "Every bed goes in one big inn on the trek. Gifted a sub? !claim a bed in it." },
      { heading: "Getting beds", big: "PACK \u00B7 CRAFT \u00B7 VILLAGES", line: "Last resort: teleport to spawn, bring back the bed and only the bed, return to the same spot." }
    ],
    // one small line at the foot of the card; leave it out or empty for none
    note: "If you want your own sign, just ask."
  }
};
