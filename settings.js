"use strict";
__m["js/settings.js"] = (() => {
const { load, save } = __m["js/storage.js"];

const THEMES = [
  { id: 'void', name: 'void' },
  { id: 'paper', name: 'paper' },
  { id: 'aurora', name: 'aurora' },
  { id: 'ember', name: 'ember' },
  { id: 'terminal', name: 'terminal' },
  { id: 'ocean', name: 'ocean' },
  { id: 'dusk', name: 'dusk' },
  { id: 'mono', name: 'mono' },
];

const FONTS = [
  { id: 'nunito', name: 'Nunito Bold', css: "'Nunito', system-ui, sans-serif", weight: 700 },
  { id: 'jetbrains', name: 'JetBrains Mono', css: "'JetBrains Mono', ui-monospace, monospace" },
  { id: 'fira', name: 'Fira Code', css: "'Fira Code', ui-monospace, monospace" },
  { id: 'roboto', name: 'Roboto Mono', css: "'Roboto Mono', ui-monospace, monospace" },
  { id: 'space', name: 'Space Mono', css: "'Space Mono', ui-monospace, monospace" },
  { id: 'plex', name: 'IBM Plex Mono', css: "'IBM Plex Mono', ui-monospace, monospace" },
  { id: 'lexend', name: 'Lexend (sans)', css: "'Lexend', system-ui, sans-serif" },
  { id: 'system', name: 'System mono', css: "ui-monospace, 'SF Mono', Menlo, Consolas, monospace" },
];

const CARETS = ['line', 'block', 'underline', 'outline'];
const CARET_SPEEDS = { slow: 340, normal: 230, fast: 110 }; // glide time in ms
const SOUNDS = ['off', 'click', 'soft', 'typewriter', 'beep'];
const BACKGROUNDS = ['grid', 'particles', 'off'];

const DEFAULTS = {
  theme: 'void',
  font: 'jetbrains',
  fontSize: 28,
  caret: 'line',
  smoothCaret: true,
  caretSpeed: 'normal', // 'slow' | 'normal' | 'fast'
  sound: 'off',
  volume: 0.4,
  background: 'grid',
  tilt: true,
  liveStats: 'wpm', // 'off' | 'wpm' | 'all'
  mode: 'time', // 'time' | 'words' | 'quote'
  time: 30,
  words: 25,
  quote: 'short',
  punctuation: false,
  numbers: false,
  intro: true,
};

const listeners = new Set();
const state = { ...DEFAULTS, ...load('settings', {}) };

/** Read-only view of the current settings. */
const settings = new Proxy(state, {
  set() {
    throw new Error('Use set(key, value) to change settings');
  },
});

function set(key, value) {
  if (!(key in DEFAULTS)) return;
  state[key] = value;
  save('settings', state);
  applySettings();
  listeners.forEach((fn) => fn(key, value));
}

function onChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** Pushes settings into CSS custom properties / data attributes on <html>. */
function applySettings() {
  const root = document.documentElement;
  const font = FONTS.find((f) => f.id === state.font) || FONTS[0];
  root.dataset.theme = state.theme;
  root.dataset.caret = state.caret;
  root.dataset.smooth = state.smoothCaret ? '1' : '0';
  root.dataset.bg = state.background;
  root.style.setProperty('--font-typing', font.css);
  root.style.setProperty('--fs', `${state.fontSize}px`);
  root.style.setProperty('--caret-ms', `${CARET_SPEEDS[state.caretSpeed] ?? 230}ms`);
  root.style.setProperty('--fw', String(font.weight || 400));
}

return { THEMES, FONTS, CARETS, CARET_SPEEDS, SOUNDS, BACKGROUNDS, DEFAULTS, settings, set, onChange, applySettings };
})();
