# UniType ⌨️

**UniType** is a fast, interactive, browser-based typing speed test and touch-typing trainer built with **JavaScript**.

🌐 **Live Site:** [unitype.js.org](https://js.org)

---

## 🚀 JavaScript Features & Architecture

UniType runs entirely in the browser using client-side JavaScript to handle real-time typing mechanics, performance analytics, and user progress:

* **Real-Time Keystroke Engine:** Uses DOM keyboard event listeners (`keydown` / `input`) to detect keystrokes, highlight active keys on an on-screen virtual keyboard, and validate character accuracy with zero lag.
* **Live WPM & Accuracy Calculator:** Calculates Words Per Minute (WPM), raw speed, and error rates dynamically on every keystroke using JavaScript timing intervals (`Date.now()` / `performance.now()`).
* **Structured Touch-Typing Curriculum:** Guides users step-by-step from home-row basics to full keyboard mastery with interactive lessons and finger-placement guides.
* **Distraction-Free Practice Modes:** Includes timed tests, custom word generators, and instant test restarts powered by dynamic DOM manipulation.
* **Client-Side Progress Tracking:** Saves user statistics, lesson completion, and personal bests locally in the browser using the Web Storage API (`localStorage`).

## 🛠️ Built With

* **JavaScript (ES6+)** — Core typing engine, WPM math, event handling, and state management
* **HTML5** — Semantic structure and interactive typing stage
* **CSS3** — Responsive layout, dark-mode theme, and keystroke animations

## 💻 Running Locally

Because UniType is built with pure front-end web technologies, no build tools or installations are required:

1. Clone or download this repository.
2. Open `index.html` in any modern web browser.
