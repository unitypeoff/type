"use strict";
__m["js/typing/words.js"] = (() => {
const { rand, pick } = __m["js/dom.js"];
// Word lists and quotes + the generator that builds a test.
// COMMON is a list of short, everyday English words (easy to type, like Monkeytype's "english" mode).
// Add or remove words freely: just keep them lowercase and separated by spaces.

const COMMON = `about add again against age ago aid aim air all also always am and angle another are area arm as ask at ate away back bag ball be before begin big bird black blue boat book both bus busy but cake call calm can car cat chair change child city clean come could course cup dad dark dash day did die dig dish do does dog done door down draw dream dress drink drive drop dry during dust each early easy eight end even eye fact family farm fast father feel feet fell felt few field fight fill find fine fire first fish fit flash flat food foot for fork form full game gas gate general get girl give glad glass go goal gone good got govern guess had hair half hall hand hard has have he head hear heard height held help her here high hill him his hit home hope hot hour house how if in into is it its jar jet job join joke keep key knee knife know lad lady lake lamp land lap last late laugh lead leaf learn leave less lesson let lid life light line lip list little live luck lucky make man map may me mean might milk moon more most mother move nation never new night no not now of off on one only open or other our out over own paint park pen people person phone plan play present problem public put rain ran read ready real rest rid right rise risk river road roof room root rope rose rule rush sad safe said salad sale same sand sat save say says scale sea seat see seem sell send set shake shall share sharp she sheet shelf shell shield shine ship shoe shop shore should show sight sign silk sing sister sit sleep slip small smell smile snail snake snow so soil some song sorry spell spend stand star state stick still stir stone stop store storm such sugar suit system table take team tell than that the their them then there these they thing think this those thought thread three through throw tie tight till time tin tire to toe too took top toss touch town turn twist up us use user usual very view visit wait wake walk wall want war warm was wash watch way we wear week weight well were west wet what wheel when where which while white who whom whose wild will win wind wing winter wish with without wood word work world worry would write year you your`
  .split(/\s+/)
  .filter(Boolean);

const QUOTES = {
  short: [
    "The only way to do great work is to love what you do.",
    "Simplicity is the ultimate sophistication.",
    "Stay hungry, stay foolish.",
    "Whatever you are, be a good one.",
    "Well done is better than well said.",
    "Fall seven times, stand up eight.",
    "The best way out is always through.",
    "Do or do not, there is no try.",
    "A journey of a thousand miles begins with a single step.",
    "Practice makes progress, not perfect.",
    "Slow is smooth, and smooth is fast.",
    "Every expert was once a beginner.",
    "Small steps every day lead to big results.",
    "Keep your eyes on the screen and your fingers on the home row.",
    "Done is better than perfect.",
    "The secret of getting ahead is getting started.",
    "Little by little, a little becomes a lot.",
    "It always seems impossible until it is done.",
    "You miss every shot you do not take.",
    "Courage is taking the next step anyway.",
    "What you do every day matters more than what you do once in a while.",
    "Believe you can and you are halfway there.",
    "The harder you work, the luckier you get.",
    "Dream big, start small, act now.",
    "A calm mind types faster than a rushed one.",
    "Look at the words, not at your hands.",
    "Accuracy first, speed will follow.",
    "Great things take time and a lot of tries.",
    "Mistakes are proof that you are trying.",
    "Be patient with yourself, you are learning.",
    "The future belongs to those who keep practising.",
    "Good habits are built one day at a time.",
    "Focus on the next word, not the whole page.",
    "Breathe, relax your shoulders, and keep typing.",
    "Every day is a fresh page to write on.",
    "Curiosity is the engine of learning.",
    "Quiet effort beats loud talent.",
    "Start where you are and use what you have.",
    "Strong roots grow from small seeds.",
    "The best time to begin was yesterday, the next best time is now.",
  ],
  medium: [
    "It does not matter how slowly you go as long as you do not stop. Small steps, taken every single day, will carry you farther than any sudden burst of effort ever could.",
    "The quick brown fox jumps over the lazy dog, and then it sits down to think about how fast the world moves when nobody is watching the clock.",
    "Typing is a skill like any other. At first every key feels far away, but with patience your fingers learn the map, and one day you stop looking at all.",
    "Great things are not done by impulse, but by a series of small things brought together. Keep showing up, keep practising, and let the results follow.",
    "A river cuts through rock not because of its power but because of its persistence. Keep going, one word after another, and the shape of your skill will change.",
    "Learning feels slow while it is happening and fast when you look back. Trust the process, stay curious, and celebrate the small wins along the way.",
    "When you type without looking, your mind is free to follow the idea instead of the keys. That freedom is the whole point of learning to touch type.",
    "There is a quiet joy in doing something well. The steady rhythm of your hands, the soft sound of the keys, and the words appearing exactly as you imagined them.",
    "Nobody becomes fast overnight. Speed is the shadow of accuracy, and accuracy is the child of patience. Look after the first two and the third will come.",
    "The day starts with a blank page. You can fill it with doubt, or you can fill it with words. Choose the words, and then choose the next ones.",
    "A good teacher once said that the best way to learn is to teach. So explain what you know, write it down, and watch your own understanding grow clearer.",
    "Every great story begins with a single sentence. It does not have to be perfect, it only has to exist. You can always fix it later, but you cannot fix a blank page.",
    "Between the idea in your head and the text on the screen there is only your hands. Train them well, and the distance between thought and word becomes almost nothing.",
    "Racing against others is fun, but the best race is against yesterday's you. If you are even a little faster or a little cleaner than before, you have already won.",
  ],
  long: [
    "We are what we repeatedly do. Excellence, then, is not an act but a habit. If you want to get faster at typing, do not chase speed first. Chase accuracy, keep your wrists relaxed, look at the screen and not at the keys, and speed will arrive on its own once your fingers trust the layout. The people who type fastest are usually not the ones who try hardest in a single session, but the ones who practise a little every day.",
    "In the beginning the keyboard is a wall of letters and every word is a small puzzle. Then something quiet happens. The home row becomes a place you know without looking, your index fingers find their bumps, and words begin to flow out of your hands before you have finished thinking them. That moment, when the keyboard disappears and only the idea is left, is what every typist is really practising for.",
    "Imagine a long road with no map. You can walk it by staring at your feet, or you can lift your head and watch the horizon. Typing is the same. When you stare at the keys you move slowly and tire quickly, but when you look ahead at the words your hands follow like a trained horse. Lift your eyes, trust your fingers, and the road will pass beneath you.",
    "Some people think talent decides everything, but in typing it is mostly kindness to yourself. Short sessions, a clear goal, and a calm mind beat long hours of frustration. When you make a mistake, do not punish yourself, simply notice it and move on to the next letter. Over weeks the mistakes grow smaller, the rhythm grows steadier, and one day you realise you have become the typist you wanted to be.",
    "The sound of a keyboard can be a kind of music. Each key has its own note, each word is a short phrase, and each sentence is a melody that you compose with your fingertips. A good typist does not hammer, they play. They keep a gentle touch, an even tempo, and a relaxed posture, and the music flows without effort from the first line to the last.",
    "When a team races together, something special happens. For a few minutes everyone is focused on the same words, the same clock and the same finish line. Nobody checks their phone, nobody drifts away. When the countdown ends, only the keys are left. Win or lose, you come out of it a little sharper, and you remember that practising together is far more fun than practising alone.",
  ],
};

const PUNCT_END = ['.', ',', '!', '?', ';', ':'];

/** Build a list of words for the given mode settings. */
function generateWords({ mode, count = 50, punctuation = false, numbers = false, quote = 'short' }) {
  if (mode === 'quote') {
    const q = pick(QUOTES[quote] || QUOTES.short);
    return q.split(/\s+/);
  }
  const out = [];
  for (let i = 0; i < count; i++) {
    let w = pick(COMMON);
    if (numbers && Math.random() < 0.15) w = String(rand(1000));
    if (punctuation) {
      if (i === 0 || /[.!?]$/.test(out[i - 1] || '')) w = w[0].toUpperCase() + w.slice(1);
      if (Math.random() < 0.12) w += pick(PUNCT_END);
      else if (Math.random() < 0.03) w = `"${w}"`;
    }
    out.push(w);
  }
  return out;
}

return { COMMON, QUOTES, generateWords };
})();
