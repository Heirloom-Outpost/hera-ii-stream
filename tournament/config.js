// Tournament overlays: where the data comes from. One place to change.
window.RL_CONFIG = {
  // overlay.json beside these pages. A page opened with ?src=<address of another overlay.json> reads that one instead.
  url: 'overlay.json',
  // how often each page looks for a change, in milliseconds
  poll_ms: 15000,
  // the blue chip on the scorebug's left plate and the orange one on its right; false hides them
  side_chips: true
};
