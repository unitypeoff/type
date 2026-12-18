"use strict";
__m["js/app.js"] = (() => {
const { applySettings, settings } = __m["js/settings.js"];
const { initBackground } = __m["js/background.js"];
const { initTilt } = __m["js/tilt.js"];
const { initDrawer } = __m["js/drawer.js"];
const { route, startRouter } = __m["js/router.js"];
const { $, $$ } = __m["js/dom.js"];
const { mountTyping } = __m["js/typing/view.js"];
const { mountLearn } = __m["js/learn/view.js"];
const { mountGames } = __m["js/games/view.js"];
const { mountStats } = __m["js/stats.js"];

applySettings();
initBackground();
initTilt();
initDrawer();
playIntro();

route('/type', mountTyping);
route('/learn', mountLearn);
route('/learn/:id', mountLearn);
route('/games', mountGames);
route('/games/:game', mountGames);
route('/games/:game/:code', mountGames);
route('/stats', mountStats);

startRouter($('#view'), (path) => {
  $$('#links a').forEach((a) => a.classList.toggle('active', path.startsWith(a.dataset.r)));
  window.scrollTo(0, 0);
});

function playIntro() {
  const intro = $('#intro');
  if (!settings.intro) {
    intro.remove();
    return;
  }
  const word = $('#intro-word');
  [...'unitype'].forEach((ch, i) => {
    const s = document.createElement('span');
    s.textContent = ch;
    s.style.setProperty('--i', i);
    word.append(s);
  });
  setTimeout(() => intro.classList.add('out'), 2100);
  setTimeout(() => intro.remove(), 2900);
}

return {  };
})();
