<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Countdown to the 2027 revamp | Nidhog Studios</title>
<meta name="description" content="A countdown to 25 January 2027, when the Nidhog Studios 2027 revamp arrives.">
<meta property="og:title" content="Countdown to the 2027 revamp | Nidhog Studios">
<meta property="og:description" content="A countdown to 25 January 2027, when the Nidhog Studios 2027 revamp arrives.">
<meta property="og:type" content="website">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='14' fill='%23a3363f'/%3E%3Ccircle cx='16' cy='16' r='6' fill='%23dc7d74'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Unbounded:wght@600;800&family=Hanken+Grotesk:wght@400;500;600&display=swap" rel="stylesheet">
<style>
:root {
  --ice: #ffffff;
  --night: #111111;
  --helmet: #a3363f;
  --glow: #dc7d74;
  --mist: #555555;
  --line: #d6d6d6;
  color-scheme: light;
}
* { box-sizing: border-box; }
body {
  margin: 0;
  background: var(--ice);
  color: var(--night);
  font: 400 1.125rem/1.7 "Hanken Grotesk", system-ui, sans-serif;
}
a { color: inherit; }
.wrap { max-width: 72rem; margin: 0 auto; padding-inline: clamp(1.25rem, 5vw, 3.5rem); }
.hero {
  background: var(--night);
  color: var(--ice);
  border-bottom: 6px solid var(--glow);
  padding-bottom: clamp(3.5rem, 8vw, 6rem);
}
.top {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 0.5rem 1.75rem;
  padding-block: 1.5rem;
  font-size: 1rem;
}
.top a { color: var(--ice); text-decoration: none; }
.top a:hover { text-decoration: underline; text-underline-offset: 0.25em; }
.hero-grid {
  display: grid;
  gap: clamp(2rem, 5vw, 4rem);
  align-items: center;
  padding-top: clamp(1rem, 4vw, 3rem);
}
@media (min-width: 800px) {
  .hero-grid { grid-template-columns: minmax(0, 22rem) 1fr; }
}
.logo {
  display: block;
  width: 100%;
  max-width: 22rem;
  height: auto;
  border-radius: 1.5rem;
}
h1 {
  font-family: "Unbounded", system-ui, sans-serif;
  font-weight: 800;
  font-size: clamp(2.8rem, 9vw, 6.5rem);
  line-height: 0.95;
  letter-spacing: -0.03em;
  margin: 0 0 1.25rem;
  overflow-wrap: anywhere;
}
.lede {
  margin: 0 0 2.25rem;
  font-size: clamp(1.25rem, 2.5vw, 1.6rem);
  color: var(--line);
}
.btn {
  display: inline-block;
  background: var(--glow);
  color: var(--night);
  font-weight: 600;
  padding: 0.9rem 1.5rem;
  text-decoration: none;
}
.btn:hover { text-decoration: underline; text-underline-offset: 0.25em; }
.split {
  display: grid;
  gap: clamp(2rem, 6vw, 5rem);
  padding-block: clamp(3rem, 7vw, 5.5rem);
}
@media (min-width: 800px) {
  .split { grid-template-columns: minmax(0, 16rem) 1fr; }
  .split-head { position: sticky; top: 2rem; align-self: start; }
}
h2 {
  font-family: "Unbounded", system-ui, sans-serif;
  font-weight: 600;
  font-size: clamp(1.5rem, 3vw, 2rem);
  line-height: 1.2;
  margin: 0 0 0.75rem;
}
.split div > p { margin: 0 0 1rem; max-width: 62ch; }
.split div > p:last-child { margin-bottom: 0; }
.split-head p { color: var(--mist); }
.game {
  padding-block: 2rem;
  border-top: 1px solid var(--line);
}
.game:first-child { border-top: 0; padding-top: 0; }
.game h3 {
  font-family: "Unbounded", system-ui, sans-serif;
  font-weight: 600;
  font-size: clamp(1.35rem, 2.6vw, 1.75rem);
  line-height: 1.2;
  margin: 0 0 0.6rem;
}
.game h3 a {
  color: var(--helmet);
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 0.2em;
}
.game h3 a:hover { text-decoration-color: var(--night); }
.game p { margin: 0; max-width: 62ch; }
.text-link {
  color: var(--helmet);
  font-weight: 600;
  text-underline-offset: 0.25em;
}
footer {
  background: var(--night);
  color: var(--ice);
  border-top: 6px solid var(--glow);
  padding-block: 2.5rem;
}
footer nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.75rem;
  margin-bottom: 1rem;
}
footer a { color: var(--ice); text-decoration: none; }
footer a:hover { text-decoration: underline; }
footer p { margin: 0; font-size: 0.95rem; color: var(--line); }
:focus-visible {
  outline: 3px solid currentColor;
  outline-offset: 3px;
  border-radius: 2px;
}
.btn:focus-visible { outline-color: var(--glow); }
@media (prefers-reduced-motion: no-preference) {
  .logo { animation: rise 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) both; }
  html { scroll-behavior: smooth; }
}
@keyframes rise {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: none; }
}
.game { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: 1rem 2rem; }
.game-body { flex: 1 1 26rem; min-width: 0; }
.open { flex: none; margin-top: 0.4rem; border: 2px solid var(--night); color: var(--night); font-weight: 600; padding: 0.5rem 1.1rem; text-decoration: none; }
.open:hover { background: var(--night); color: var(--ice); }

</style>
<style>
.skip {
  position: absolute;
  left: 1rem;
  top: -4rem;
  z-index: 10;
  background: var(--glow);
  color: var(--night);
  padding: 0.6rem 1rem;
  font-weight: 600;
  text-decoration: none;
}
.skip:focus { top: 1rem; }
[hidden] { display: none !important; }
.hero-inner {
  max-width: 72rem;
  margin: 0 auto;
  padding: 1.5rem clamp(1.25rem, 5vw, 3.5rem) 0;
}
.top {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 0.5rem 1.75rem;
  padding-block: 0.5rem 1.5rem;
  font-size: 1rem;
}
.top a { color: var(--ice); text-decoration: none; }
.top a:hover { text-decoration: underline; text-underline-offset: 0.25em; }
h1 {
  font-family: "Unbounded", system-ui, sans-serif;
  font-weight: 800;
  font-size: clamp(2rem, 5.5vw, 3.75rem);
  line-height: 1;
  letter-spacing: -0.02em;
  margin: clamp(1.5rem, 4vw, 3rem) 0 1rem;
}
.lede {
  margin: 0 0 clamp(2.5rem, 6vw, 4rem);
  font-size: clamp(1.2rem, 2.4vw, 1.5rem);
  color: var(--line);
}
.clock {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 2rem 1.5rem;
}
@media (min-width: 640px) {
  .clock { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}
.unit {
  border-top: 2px solid var(--glow);
  padding-top: 1rem;
}
.num {
  display: block;
  font-family: "Unbounded", system-ui, sans-serif;
  font-weight: 800;
  font-size: clamp(2.5rem, 7vw, 5rem);
  line-height: 1;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
}
.label {
  display: block;
  margin-top: 0.6rem;
  color: var(--line);
}
.note {
  margin: 1.75rem 0 0;
  font-size: 0.95rem;
  color: var(--line);
}
.done {
  margin: 0;
  font-family: "Unbounded", system-ui, sans-serif;
  font-weight: 600;
  font-size: clamp(1.5rem, 3vw, 2.25rem);
  line-height: 1.2;
}
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 2.5rem;
  padding-bottom: clamp(3rem, 7vw, 5rem);
}
.btn {
  display: inline-block;
  background: var(--glow);
  color: var(--night);
  font-weight: 600;
  padding: 0.9rem 1.5rem;
  text-decoration: none;
}
.btn:hover { text-decoration: underline; text-underline-offset: 0.25em; }
.btn:focus-visible { outline-color: var(--glow); }
.btn-outline {
  display: inline-block;
  border: 2px solid var(--ice);
  color: var(--ice);
  font-weight: 600;
  padding: 0.9rem 1.5rem;
  text-decoration: none;
}
.btn-outline:hover { background: var(--ice); color: var(--night); }
.btn-outline:focus-visible { outline-color: var(--ice); }
.photo { margin: 2.5rem 0 0; max-width: 18rem; }
.photo img { display: block; width: 100%; height: auto; border-radius: 1.25rem; }
.photo-credit { margin: 0.75rem 0 0; font-size: 0.9rem; color: var(--line); }
</style>
<style>
.hero { background: #2e2e2e; }
footer { background: #2e2e2e; }
</style>
<style>
body { background: #fbf8f7; }
.split { border-top-color: #eadcda; }
.split h2 { color: #a3363f; }
.split h2::before { content: ""; display: block; width: 2.5rem; height: 4px; background: #dc7d74; margin-bottom: 1rem; }
.num { color: #dc7d74; }
</style>
</head>
<body>
<a class="skip" href="#countdown">Skip to the countdown</a>
<header class="hero">
<div class="hero-inner">
<nav class="top" aria-label="Main">
<a href="https://z3keeek1ng.github.io/Nidhog-Studios/">Nidhog Studios</a>
<a href="https://z3keeek1ng.github.io/2027-revamp/">Learn more</a>
<a href="https://www.youtube.com/watch?v=Bexq4JuUId4">Trailer</a>
</nav>
<h1>The big 2027 revamp</h1>
<p class="lede">Nidhog Studios is coming on 25 January 2027.</p>
<div id="countdown">
<ul class="clock" aria-label="Time until 25 January 2027">
<li class="unit"><span class="num" data-unit="days">--</span><span class="label">days</span></li>
<li class="unit"><span class="num" data-unit="hours">--</span><span class="label">hours</span></li>
<li class="unit"><span class="num" data-unit="minutes">--</span><span class="label">minutes</span></li>
<li class="unit"><span class="num" data-unit="seconds">--</span><span class="label">seconds</span></li>
</ul>
<p class="note">Counts down to midnight on 25 January 2027, in your local time.</p>
</div>
<p class="done" id="done" hidden>The big 2027 revamp is out now.</p>
<div class="actions">
<a class="btn" href="https://z3keeek1ng.github.io/2027-revamp/">Learn more</a>
<a class="btn-outline" href="https://www.youtube.com/watch?v=Bexq4JuUId4">Watch the trailer</a>
</div>
</div>
</header>
<footer>
<div class="wrap">
<nav aria-label="Footer">
<a href="https://z3keeek1ng.github.io/Nidhog-Studios/">Nidhog Studios</a>
<a href="https://z3keeek1ng.github.io/Z3keK-ng-Portfolio/">Portfolio</a>
<a href="https://www.youtube.com/@Z3keeeK1ngYT/shorts">YouTube</a>
</nav>
<p>Nidhog Studios is a TradeMark of <a href="https://z3keeek1ng.github.io/Z3keK-ng-Portfolio/">Z3keK!ng</a>©</p>
</div>
</footer>
<script>
(function () {
  var target = new Date(2027, 0, 25);
  var clock = document.getElementById('countdown');
  var done = document.getElementById('done');
  var nums = {
    days: document.querySelector('[data-unit="days"]'),
    hours: document.querySelector('[data-unit="hours"]'),
    minutes: document.querySelector('[data-unit="minutes"]'),
    seconds: document.querySelector('[data-unit="seconds"]')
  };
  var timer;
  function pad(n) { return String(n).padStart(2, '0'); }
  function tick() {
    var ms = target - new Date();
    if (ms <= 0) {
      clock.hidden = true;
      done.hidden = false;
      clearInterval(timer);
      return;
    }
    var total = Math.floor(ms / 1000);
    var days = Math.floor(total / 86400);
    total -= days * 86400;
    var hours = Math.floor(total / 3600);
    total -= hours * 3600;
    var minutes = Math.floor(total / 60);
    var seconds = total - minutes * 60;
    nums.days.textContent = days;
    nums.hours.textContent = pad(hours);
    nums.minutes.textContent = pad(minutes);
    nums.seconds.textContent = pad(seconds);
  }
  tick();
  timer = setInterval(tick, 1000);
})();
</script>
</body>
</html>
