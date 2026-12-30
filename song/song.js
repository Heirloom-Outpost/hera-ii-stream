// HERA II "now playing" card: everything that can change without touching the page's code.
// The page (index.html beside this file) reads this file again every 15 seconds.
//
//   x, y, scale   where the card sits on the 1920x1080 picture (x, y = its top left corner; scale 1 = full size)
//   width         the card's width before scale; 0 = it fits its words. 698 at scale 0.59 is 412 on the picture:
//                 the game camera's width, with the card's left edge on the camera's (x 1480)
//   eyebrow       the small words over the title while a song plays
//   idle          what to do when nothing is playing: "hide" (the card leaves) or "last" (it stays, under lastEyebrow;
//                 Last.fm only)
//   lastEyebrow   the small words used with idle: "last"
//   stay          0 = the card stays up while a song plays; a number = it shows for that many seconds
//                 at each new song, then leaves
//   every         seconds between reads of Last.fm or ListenBrainz (8 at the least)
//   everySpotify  seconds between reads of Spotify itself (3 at the least)
//   scroll        "on" = a title or artist too long for the card slides to its end and back; "off" = it ends in "..."
//   scrollSpeed   how fast it slides, in card pixels a second (before scale)
//   scrollRest    seconds it rests at each end
//   colours       the card's colours
//
// Who is listening is NOT here. It rides in the OBS source's own address:
//   .../song/?spotify=<Client ID of your own Spotify app>
// (or ?user=<Last.fm user name>&key=<Last.fm API key>, or ?lb=<ListenBrainz user name>)
window.SONG = {
  x: 1480, y: 660, scale: 0.59, width: 698,
  eyebrow: "Now playing",
  idle: "hide",
  lastEyebrow: "Last played",
  stay: 0,
  every: 12,
  everySpotify: 5,
  scroll: "on",
  scrollSpeed: 60,
  scrollRest: 2.5,
  colours: {
    back: "rgba(12,6,34,.92)",
    edge: "#ff4fd8",
    glow: "rgba(255,79,216,.45)",
    eyebrow: "#1fe3ff",
    title: "#ffe24a",
    artist: "#b9aee0"
  }
};
