"use strict";
__m["js/typing/history.js"] = (() => {
const { load, save } = __m["js/storage.js"];

const KEY = 'history';
const MAX = 300;

function getHistory() {
  return load(KEY, []);
}

function addResult(r) {
  const list = getHistory();
  list.push({ ...r, at: Date.now() });
  save(KEY, list.slice(-MAX));
}

/** Best WPM for a mode label like "time 30". */
function personalBest(label) {
  const best = getHistory()
    .filter((r) => r.label === label)
    .reduce((m, r) => Math.max(m, r.wpm), 0);
  return best;
}

function clearHistory() {
  save(KEY, []);
}

return { getHistory, addResult, personalBest, clearHistory };
})();
