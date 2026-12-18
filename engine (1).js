"use strict";
__m["js/learn/engine.js"] = (() => {

// Stop-on-error engine for lessons: the cursor only advances on the correct key (like TypingClub).

class LessonEngine {
  constructor(text) {
    this.text = text;
    this.pos = 0;
    this.keystrokes = 0;
    this.errors = 0;
    this.startTime = null;
    this.endTime = null;
  }

  get done() {
    return this.pos >= this.text.length;
  }

  get next() {
    return this.text[this.pos] ?? null;
  }

  /** @returns {'ok'|'error'|'ignored'} */
  type(ch, now = Date.now()) {
    if (this.done) return 'ignored';
    if (this.startTime === null) this.startTime = now;
    this.keystrokes++;
    if (ch === this.text[this.pos]) {
      this.pos++;
      if (this.done) this.endTime = now;
      return 'ok';
    }
    this.errors++;
    return 'error';
  }

  elapsed(now = Date.now()) {
    if (this.startTime === null) return 0;
    return ((this.endTime ?? now) - this.startTime) / 1000;
  }

  wpm(now = Date.now()) {
    const s = this.elapsed(now);
    return s > 0 ? (this.pos / 5) / (s / 60) : 0;
  }

  accuracy() {
    return this.keystrokes ? ((this.keystrokes - this.errors) / this.keystrokes) * 100 : 100;
  }
}

/** 0-3 stars. 1 = passed (>=85%), 2 = clean (>=93%), 3 = clean and at least minWpm. */
function starsFor(accuracy, wpm, minWpm = 0) {
  if (accuracy < 85) return 0;
  if (accuracy >= 97 && wpm >= minWpm) return 3;
  if (accuracy >= 93) return 2;
  return 1;
}

return { LessonEngine, starsFor };
})();
