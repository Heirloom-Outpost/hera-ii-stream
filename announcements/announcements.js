// HERA II announcements: the living list of what there is to announce right now.
// announcements-card.html (OBS source "BRS Announcements Card") reads this file every 10 seconds.
// A change committed here reaches the stream once GitHub Pages has published it. Nothing else needs touching.
//
// One entry per announcement, in the order they show:
//   title    short heading
//   line     one line under it
//   until    optional "YYYY-MM-DD": shown through that day, then it drops off by itself
//   qr       optional picture file beside this one; an entry with a qr is a featured block; two show side by side
//   link     optional short text printed in a box beside the QR code
//
// Built 2026-10-13 in HERA II's session, on the Director's word: one card that holds all announcements.
// Refreshed 2026-12-05 on the Director's "pass all": the tournament's sign-up is out; Hopper's Box and
// coaching are in; the weekly days are in the footer.
window.ANNOUNCE = {
  items: [
    { title: "Remote D&D one-shots",
      line: "Three-hour one-shots on Discord, Hopperpot as DM. Every table starts with a session zero. No experience needed.",
      qr: "dnd-oneshots-qr.png" },
    { title: "Rocket League tournament",
      line: "The next tournament is in January. Sign-ups are open now.",
      qr: "tournament-signup-qr.png" },
    { title: "Hopper's Box™ Founder's Edition",
      line: "Built by hand. $179.99 + $13 shipping, US only, plus tax. Type !box. HOPPER'S BOX is a trademark of Jose-Ivan Ramirez, used under license." },
    { title: "Life coaching, one-on-one",
      line: "By video, for adults. A free 30-minute intake first. Type !coaching." },
    { title: "Animation 101",
      line: "Live at the Community Study Group." }
  ],
  // one line under the featured blocks, for what they share
  feat_note: "Scan a code, or type !signup in chat for both links",
  footer: "Weekly: Tue, Wed, Thu at 1 PM CT. Type !discord to join the server"
};
