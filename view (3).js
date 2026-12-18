"use strict";
__m["js/games/view.js"] = (() => {
const { h } = __m["js/dom.js"];
const { load } = __m["js/storage.js"];
const { mountIntercept } = __m["js/games/intercept.js"];
const { mountRace } = __m["js/games/race.js"];
// Games hub (#/games) and routing into each game.

const GAMES = [
  {
    id: 'race',
    title: 'Race',
    tag: 'multiplayer - up to 8',
    text: 'Create a room, share the 5-letter code, and race your friends on the same text. Live lanes, countdown, results.',
    art: 'race',
  },
  {
    id: 'intercept',
    title: 'Intercept',
    tag: 'solo - arcade',
    text: 'Words drift toward your core. Type them to lock on and destroy them before they land. Calm, minimal and forgiving.',
    art: 'intercept',
  },
];

function mountGames(outlet, params = {}) {
  if (params.game === 'intercept') return mountIntercept(outlet, params);
  if (params.game === 'race') return mountRace(outlet, params);

  const best = load('intercept-best', 0);
  outlet.append(
    h(
      'div',
      { class: 'games-hub' },
      h('div', { class: 'eyebrow' }, 'play'),
      h('h1', {}, 'Games'),
      h('p', { class: 'muted hub-sub' }, 'Typing is better with a little pressure.'),
      h(
        'div',
        { class: 'game-cards' },
        GAMES.map((g) =>
          h(
            'a',
            { class: 'game-card glass', href: `#/games/${g.id}`, dataset: { tilt: '' } },
            h('div', { class: `art art-${g.art}` }, art(g.art)),
            h('div', { class: 'eyebrow' }, g.tag),
            h('h2', {}, g.title),
            h('p', { class: 'muted' }, g.text),
            g.id === 'intercept' && best ? h('div', { class: 'muted small' }, `best score ${best}`) : null,
          ),
        ),
      ),
    ),
  );
}

// tiny inline SVG illustrations that follow the theme colours
function art(kind) {
  const wrap = (inner) => h('span', { html: `<svg viewBox="0 0 200 90" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">${inner}</svg>` });
  if (kind === 'race') {
    return wrap(
      `<line x1="10" y1="20" x2="190" y2="20" opacity=".25"/><line x1="10" y1="45" x2="190" y2="45" opacity=".25"/><line x1="10" y1="70" x2="190" y2="70" opacity=".25"/>
       <line x1="10" y1="20" x2="150" y2="20" stroke="var(--main)"/><circle cx="150" cy="20" r="5" fill="var(--main)" stroke="none"/>
       <line x1="10" y1="45" x2="110" y2="45" stroke="var(--main-2)"/><circle cx="110" cy="45" r="5" fill="var(--main-2)" stroke="none"/>
       <line x1="10" y1="70" x2="70" y2="70" stroke="var(--error)"/><circle cx="70" cy="70" r="5" fill="var(--error)" stroke="none"/>`,
    );
  }
  return wrap(
    `<path d="M20 82 A80 80 0 0 1 180 82" opacity=".2"/><path d="M50 82 A50 50 0 0 1 150 82" opacity=".3"/>
     <circle cx="100" cy="76" r="9" stroke="var(--main)"/><circle cx="100" cy="76" r="3" fill="var(--main)" stroke="none"/>
     <path d="M100 66 L100 38" stroke="var(--main)" stroke-dasharray="3 5" opacity=".6"/>
     <path d="M100 22 l7 8 l-7 8 l-7 -8 z" stroke="var(--main)"/><path d="M52 40 l6 7 l-6 7 l-6 -7 z"/><path d="M150 30 l6 7 l-6 7 l-6 -7 z"/>`,
  );
}

return { mountGames };
})();
