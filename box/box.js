// The Hopper's Box card: what it says and how it behaves.
// box-card.html (OBS source "BRS Box Card") reads this file every 30 seconds.
window.BOX = {
  kicker: "HOPPERPOT · TYPE !box",
  title: "HOPPER'S BOX™",
  edition: "Founder's Edition",
  photo: "hoppers-box-deployed.png",
  line: "Built by hand. $179.99 + $13 shipping, US only, plus tax.",
  chip: "shop.divineoutlooks.com",
  mark: "HOPPER'S BOX is a trademark of Jose-Ivan Ramirez, used under license.",
  // the chat command that shows the card, how long it stays, and the shortest gap between two showings.
  // The broadcaster's own account skips the gap.
  command: "!box",
  show_seconds: 12,
  cooldown_seconds: 60
};
