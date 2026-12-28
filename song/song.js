// HERA II "now playing" card: everything that can change without touching the page's code.
// The page (index.html beside this file) reads this file again every 15 seconds.
//
//   x, y, scale   where the card sits on the 1920x1080 picture (x, y = its top left corner; scale 1 = full size)
//   eyebrow       the small words over the title while a song plays
//   idle          what to do when nothing is playing: "hide" (the card leaves) or "last" (it stays, under lastEyebrow;
//                 Last.fm only)
//   lastEyebrow   the small words used with idle: "last"
//   stay          0 = the card stays up while a song plays; a number = it shows for that many seconds
//                 at each new song, then leaves
//   every         seconds between reads of Last.fm or ListenBrainz (8 at the least)
//   everySpotify  seconds between reads of Spotify itself (3 at the least)
//   colours       the card's colours
//
// Who is listening is NOT here. It rides in the OBS source's own address:
//   .../song/?spotify=<Client ID of your own Spotify app>
// (or ?user=<Last.fm user name>&key=<Last.fm API key>, or ?lb=<ListenBrainz user name>)
window.SONG = {
  x: 40, y: 900, scale: 1,
  eyebrow: "Now playing",
  idle: "hide",
  lastEyebrow: "Last played",
  stay: 0,
  every: 12,
  everySpotify: 5,
  colours: {
    back: "rgba(12,6,34,.92)",
    edge: "#ff4fd8",
    glow: "rgba(255,79,216,.45)",
    eyebrow: "#1fe3ff",
    title: "#ffe24a",
    artist: "#b9aee0"
  }
};
