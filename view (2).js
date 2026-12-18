"use strict";
__m["js/learn/view.js"] = (() => {
const { h } = __m["js/dom.js"];
const { load, save } = __m["js/storage.js"];
const { go } = __m["js/router.js"];
const { LESSONS, STAGES, lessonById, makeDrill } = __m["js/learn/lessons.js"];
const { LessonEngine, starsFor } = __m["js/learn/engine.js"];
const { buildKeyboard, keyInfo, FINGER_NAMES, shiftSide } = __m["js/learn/keyboard.js"];
const { playKey, playError, playDone, unlock } = __m["js/sound.js"];
// Learn section: course map (#/learn) and the lesson player (#/learn/:id).

const getProgress = () => load('lessons', {});
const setProgress = (p) => save('lessons', p);

const isUnlocked = (id, progress) => {
  if (progress.__all) return true;
  return id === 1 || (progress[id - 1]?.stars ?? 0) >= 1;
};

const starRow = (n) => h('span', { class: 'stars', 'aria-label': `${n} of 3 stars` }, [0, 1, 2].map((i) => h('i', { class: i < n ? 'on' : '' }, '★')));

function mountLearn(outlet, params = {}) {
  if (params.id) return mountLesson(outlet, lessonById(params.id));
  return mountMap(outlet);
}

// ---------------------------------------------------------------- course map
function mountMap(outlet) {
  const progress = getProgress();
  const total = LESSONS.length;
  const done = LESSONS.filter((l) => progress[l.id]?.stars).length;
  const next = LESSONS.find((l) => !progress[l.id]?.stars && isUnlocked(l.id, progress)) || LESSONS[total - 1];

  const hero = h(
    'div',
    { class: 'learn-hero glass', dataset: { tilt: '' } },
    h('div', { class: 'eyebrow' }, 'touch typing course'),
    h('h1', {}, 'Learn to type without looking.'),
    h('p', { class: 'muted' }, 'Short lessons, one new key at a time. Finish a lesson with 85% accuracy to unlock the next. Earn three stars for clean, fast typing.'),
    h(
      'div',
      { class: 'hero-row' },
      h('a', { class: 'btn primary', href: `#/learn/${next.id}` }, done ? `continue - lesson ${next.id}` : 'start lesson 1'),
      h('div', { class: 'progress' }, h('div', { style: { width: `${(done / total) * 100}%` } })),
      h('span', { class: 'muted' }, `${done}/${total} lessons`),
    ),
  );

  const stages = STAGES.map((stage) => {
    const lessons = LESSONS.filter((l) => l.stage === stage.id);
    return h(
      'section',
      { class: 'stage-block' },
      h('div', { class: 'stage-title' }, h('h2', {}, stage.title), h('p', { class: 'muted' }, stage.blurb)),
      h(
        'div',
        { class: 'lesson-grid' },
        lessons.map((l) => {
          const p = progress[l.id];
          const open = isUnlocked(l.id, progress);
          return h(
            open ? 'a' : 'div',
            { class: 'lesson-card glass' + (open ? '' : ' locked') + (p?.stars ? ' done' : ''), href: open ? `#/learn/${l.id}` : false, dataset: open ? { tilt: '' } : {} },
            h('div', { class: 'num' }, String(l.id).padStart(2, '0')),
            h('div', { class: 'lt' }, l.title),
            open ? starRow(p?.stars || 0) : h('span', { class: 'lock' }, 'locked'),
            p?.wpm ? h('div', { class: 'muted small' }, `${Math.round(p.wpm)} wpm - ${Math.round(p.acc)}%`) : null,
          );
        }),
      ),
    );
  });

  const skip = h(
    'button',
    { class: 'link-btn', onclick: () => { const p = getProgress(); p.__all = !p.__all; setProgress(p); go('/learn'); } },
    progress.__all ? 're-lock lessons' : 'already know how to type? unlock all lessons',
  );

  outlet.append(h('div', { class: 'learn' }, hero, ...stages, skip));
}

// ---------------------------------------------------------------- lesson player
function mountLesson(outlet, lesson) {
  if (!lesson) {
    outlet.append(h('p', {}, 'Lesson not found. '), h('a', { class: 'btn', href: '#/learn' }, 'back to course'));
    return;
  }
  const progress = getProgress();
  if (!isUnlocked(lesson.id, progress)) {
    go('/learn');
    return;
  }

  let engine, text, started = false, timerId;
  const kb = buildKeyboard();
  const root = h('div', { class: 'lesson' });
  outlet.append(root);

  const finger = h('div', { class: 'finger-hint' });
  const board = h('div', { class: 'drill', tabindex: '0' });
  const meta = h('div', { class: 'lesson-meta' });

  function header() {
    return h(
      'div',
      { class: 'lesson-head' },
      h('a', { class: 'btn', href: '#/learn' }, '< course'),
      h('div', {}, h('div', { class: 'eyebrow' }, `lesson ${lesson.id} - ${lesson.stageTitle}`), h('h2', {}, lesson.title)),
    );
  }

  // ----- intro
  function showIntro() {
    root.replaceChildren(
      header(),
      h(
        'div',
        { class: 'glass intro-card', dataset: { tilt: '' } },
        lesson.focus
          ? h('div', { class: 'new-keys' }, [...lesson.focus].map((c) => h('span', { class: 'big-key f' + (keyInfo(c)?.finger ?? 8) }, c)))
          : h('div', { class: 'new-keys' }, h('span', { class: 'big-key plain' }, '...')),
        h('p', { class: 'tip' }, lesson.tip),
        h('div', { class: 'keyboard-wrap' }, kb.el),
        h('div', { class: 'intro-actions' }, h('button', { class: 'btn primary', onclick: begin }, 'start  (enter)')),
      ),
    );
    // show the new keys on the keyboard
    if (lesson.focus) kb.show(lesson.focus[0]);
  }

  // ----- practice
  function begin() {
    text = makeDrill(lesson);
    engine = new LessonEngine(text);
    started = true;
    root.replaceChildren(
      header(),
      h('div', { class: 'glass practice' }, meta, board, finger, h('div', { class: 'keyboard-wrap' }, kb.el)),
    );
    renderDrill();
    paintMeta();
    board.focus({ preventScroll: true });
    timerId = setInterval(paintMeta, 250);
  }

  function renderDrill() {
    board.replaceChildren(
      ...[...text].map((c, i) =>
        h('span', { class: 'c' + (i < engine.pos ? ' done' : '') + (i === engine.pos ? ' cur' : '') + (c === ' ' ? ' sp' : ''), dataset: { i } }, c === ' ' ? ' ' : c),
      ),
    );
    const next = engine.next;
    const info = kb.show(next);
    if (!next) {
      finger.textContent = '';
      return;
    }
    let msg = '';
    if (info?.space) msg = 'space - either thumb';
    else if (info) {
      msg = FINGER_NAMES[info.finger];
      if (info.shifted) msg += ` + ${shiftSide(info.finger)} shift`;
    }
    finger.textContent = msg;
  }

  function paintMeta() {
    if (!engine) return;
    const pct = Math.round((engine.pos / text.length) * 100);
    meta.replaceChildren(
      h('div', { class: 'progress thin' }, h('div', { style: { width: pct + '%' } })),
      h('span', {}, `${Math.round(engine.wpm())} wpm`),
      h('span', {}, `${Math.round(engine.accuracy())}% accuracy`),
      h('span', { class: 'muted' }, `${engine.pos}/${text.length}`),
    );
  }

  function onKey(e) {
    if (!root.isConnected) return;
    if (document.getElementById('drawer').classList.contains('open')) return;
    if (!started) {
      if (e.key === 'Enter') begin();
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      clearInterval(timerId);
      begin();
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1) return;
    e.preventDefault();
    if (!engine || engine.done) return;
    unlock();
    const res = engine.type(e.key);
    if (res === 'ok') {
      playKey();
      renderDrill();
      if (engine.done) finish();
    } else if (res === 'error') {
      playError();
      kb.flashError(e.key);
      const cur = board.querySelector('.cur');
      if (cur) {
        cur.classList.remove('shake');
        void cur.offsetWidth;
        cur.classList.add('shake');
      }
    }
    paintMeta();
  }

  function finish() {
    clearInterval(timerId);
    playDone();
    const wpm = engine.wpm();
    const acc = engine.accuracy();
    const stars = starsFor(acc, wpm, lesson.minWpm || 0);
    const p = getProgress();
    const old = p[lesson.id] || {};
    p[lesson.id] = { stars: Math.max(old.stars || 0, stars), wpm: Math.max(old.wpm || 0, wpm), acc: Math.max(old.acc || 0, acc) };
    setProgress(p);

    const nextLesson = lessonById(lesson.id + 1);
    const passed = stars >= 1;
    const needText = lesson.minWpm && acc >= 97 && wpm < lesson.minWpm ? `Reach ${lesson.minWpm} wpm for the third star.` : '';
    root.replaceChildren(
      header(),
      h(
        'div',
        { class: 'glass result-card learn-result', dataset: { tilt: '' } },
        starRow(stars),
        h('h2', {}, passed ? (stars === 3 ? 'Flawless.' : 'Lesson complete') : 'Almost there'),
        h('p', { class: 'muted' }, passed ? needText || 'Nice work.' : 'You need 85% accuracy to pass. Slow down, accuracy first - speed comes later.'),
        h(
          'div',
          { class: 'result-grid', style: { justifyContent: 'center', borderTop: 0 } },
          h('div', { class: 'stat' }, h('div', { class: 'k' }, 'speed'), h('div', { class: 'v' }, Math.round(wpm) + ' wpm')),
          h('div', { class: 'stat' }, h('div', { class: 'k' }, 'accuracy'), h('div', { class: 'v' }, Math.round(acc) + '%')),
          h('div', { class: 'stat' }, h('div', { class: 'k' }, 'mistakes'), h('div', { class: 'v' }, engine.errors)),
        ),
        h(
          'div',
          { class: 'result-actions', style: { justifyContent: 'center' } },
          h('button', { class: 'btn', onclick: () => begin() }, 'retry  (tab)'),
          passed && nextLesson ? h('a', { class: 'btn primary', href: `#/learn/${nextLesson.id}` }, 'next lesson') : null,
          passed && !nextLesson ? h('a', { class: 'btn primary', href: '#/games' }, 'try the games') : null,
        ),
      ),
    );
    started = false;
    retryOnTab = true;
  }

  let retryOnTab = false;
  const onKeyWrap = (e) => {
    // after finishing: Tab = retry, Enter = next/continue
    if (!started && retryOnTab) {
      if (e.key === 'Tab') {
        e.preventDefault();
        retryOnTab = false;
        begin();
        return;
      }
      if (e.key === 'Enter') {
        const p = getProgress()[lesson.id];
        if (p?.stars && lessonById(lesson.id + 1)) go(`/learn/${lesson.id + 1}`);
        return;
      }
    }
    onKey(e);
  };
  window.addEventListener('keydown', onKeyWrap);
  showIntro();

  return {
    destroy() {
      clearInterval(timerId);
      window.removeEventListener('keydown', onKeyWrap);
    },
  };
}

return { mountLearn };
})();
