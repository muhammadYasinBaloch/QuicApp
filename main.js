// ── QUESTIONS ──
const Q = {
  html:[
    {q:"Which tag creates the biggest heading?",          o:["<h6>","<h1>","<head>","<big>"],       a:1},
    {q:"Which tag is used to create a hyperlink?",        o:["<link>","<a>","<href>","<url>"],       a:1},
    {q:"Which tag inserts an image?",                     o:["<picture>","<photo>","<img>","<src>"],  a:2},
    {q:"What does HTML stand for?",                       o:["Hyper Text Markup Language","High Tech Modern Language","Home Tool Markup Language","Hyperlinks and Text Markup Language"], a:0},
    {q:"Which tag creates an unordered list?",            o:["<ol>","<list>","<ul>","<li>"],          a:2},
    {q:"Which attribute adds alternative text to an image?", o:["title","alt","src","name"],          a:1},
    {q:"Which tag is used for a paragraph?",              o:["<para>","<p>","<pg>","<txt>"],          a:1},
    {q:"Which tag makes text bold?",                      o:["<bold>","<b>","<strong>","Both b and strong"], a:3},
    {q:"Where is the <head> tag placed?",                 o:["Inside <body>","Before <html>","Inside <html> before <body>","After <body>"], a:2},
    {q:"Which tag creates a line break?",                 o:["<lb>","<break>","<br>","<newline>"],    a:2},
    {q:"Which input type creates a checkbox?",            o:['type="check"','type="checkbox"','type="box"','type="tick"'], a:1},
    {q:"Which tag defines a table row?",                  o:["<td>","<th>","<tr>","<table>"],         a:2},
    {q:"Which HTML element is used for navigation links?",o:["<menu>","<nav>","<link>","<section>"],  a:1},
    {q:"Which tag creates a dropdown list?",              o:["<input>","<dropdown>","<select>","<list>"], a:2},
    {q:"What is the correct way to write a comment in HTML?", o:["// comment","/* comment */","<!-- comment -->","# comment"], a:2},
  ],
  css:[
    {q:"Which property changes text color?",              o:["font-color","text-color","color","foreground"], a:2},
    {q:"Which property adds space inside an element's border?", o:["margin","spacing","padding","border-space"], a:2},
    {q:"How do you select an element with id='name'?",    o:[".name","name","*name","#name"],         a:3},
    {q:"Which property makes text bold in CSS?",          o:["font-weight: bold","text-weight: bold","font-style: bold","bold: true"], a:0},
    {q:"Which value of display creates a flexbox container?", o:["block","flex","inline","grid"],    a:1},
    {q:"What does 'em' unit refer to?",                   o:["Root font size","Parent element font size","Screen width","Fixed pixels"], a:1},
    {q:"Which property sets the background color?",       o:["color","bg","background-color","fill"], a:2},
    {q:"How do you make all <p> tags red?",               o:["p { color: red; }","p.color = red","<p style=red>","p { text: red; }"], a:0},
    {q:"Which property controls element stacking order?", o:["order","layer","z-index","stack"],      a:2},
    {q:"Which CSS property adds a shadow to text?",       o:["box-shadow","text-shadow","font-shadow","shadow"], a:1},
    {q:"What does 'position: fixed' do?",                 o:["Fixes element to parent","Fixes element to viewport","Removes from flow","Locks size"], a:1},
    {q:"Which selector targets every element?",           o:["#all",".all","* ","all"],               a:2},
    {q:"How do you add a border-radius to make a circle?", o:["border: round","border-radius: 50%","border-circle: yes","radius: 100%"], a:1},
    {q:"Which property controls transparency?",           o:["visibility","transparency","opacity","alpha"], a:2},
    {q:"Which property sets space OUTSIDE an element?",   o:["padding","spacing","margin","border"],  a:2},
  ],
  js:[
    {q:"How do you declare a variable in modern JS?",     o:["variable x","var/let/const","v x","int x"], a:1},
    {q:"Which method adds an item to the end of an array?", o:["push()","add()","append()","insert()"], a:0},
    {q:"What does '===' check?",                          o:["Value only","Type only","Value AND type","Neither"], a:2},
    {q:"How do you write a comment in JavaScript?",       o:["<!-- comment -->","// comment","# comment","** comment"], a:1},
    {q:"Which method converts a string to uppercase?",    o:["toUpper()","toUpperCase()","uppercase()","upper()"], a:1},
    {q:"What does 'typeof' return for a number?",         o:['"integer"','"number"','"int"','"num"'],  a:1},
    {q:"How do you write an if-else statement?",          o:["if x {} else {}","if (x) {} else {}","if [x] {} else {}","check (x) {} else {}"], a:1},
    {q:"Which method removes the last item from an array?", o:["remove()","pop()","delete()","splice(-1)"], a:1},
    {q:"What does 'NaN' stand for?",                      o:["Not a Name","No and Nothing","Not a Number","Null and None"], a:2},
    {q:"Which keyword is used to create a function?",     o:["func","def","function","method"],        a:2},
    {q:"How do you select an element by id in JS?",       o:["getElement('id')","getElementById('id')","selectId('id')","findById('id')"], a:1},
    {q:"What is the result of 5 + '3' in JavaScript?",   o:["8","53","'53'","Error"],                  a:2},
    {q:"Which loop runs AT LEAST once?",                  o:["for","while","do...while","forEach"],    a:2},
    {q:"How do you check the length of an array?",        o:["arr.size","arr.count","arr.length","arr.total"], a:2},
    {q:"What does 'console.log()' do?",                   o:["Saves data","Prints to browser console","Creates an alert","Logs to server"], a:1},
  ]
};

// ── STUDENT RESULTS ──
const students = [
  {name:"Ali",    topic:"html", score:14},
  {name:"Sara",   topic:"css",  score:13},
  {name:"Hamza",  topic:"js",   score:12},
  {name:"Zara",   topic:"html", score:11},
  {name:"Omar",   topic:"css",  score:10},
  {name:"Nadia",  topic:"js",   score:9},
  {name:"Bilal",  topic:"html", score:15},
  {name:"Hina",   topic:"js",   score:11},
  {name:"Usman",  topic:"css",  score:8},
  {name:"Maryam", topic:"html", score:13},
];

// Render bubbles
const bubblesEl = document.getElementById('bubbles');
students.forEach(s => {
  bubblesEl.innerHTML += `
    <div class="bubble ${s.topic}">
      <div class="bname">${s.name}</div>
      <div class="bscore">${s.score}/15</div>
      <div class="btopic">${s.topic.toUpperCase()}</div>
    </div>`;
});

// ── STATE ──
let topic = '';
let curQ  = 0;
let ans   = [];
let secs  = 900;
let timer = null;
const TOTAL = 900;

function startQuiz(t) {
  topic = t;
  curQ  = 0;
  ans   = new Array(15).fill(null);
  secs  = TOTAL;

  document.getElementById('topic-badge').textContent = t.toUpperCase();
  document.getElementById('topic-badge').className   = 'topic-badge ' + t;
  document.getElementById('timer-bar').className     = t;
  document.getElementById('timeout-msg').style.display = 'none';
  document.getElementById('quiz-screen').style.display = 'block';
  document.getElementById('landing').style.display     = 'none';

  showQ();
  startTimer();
}

function showQ() {
  const q = Q[topic][curQ];
  document.getElementById('q-num').textContent      = `Question ${curQ+1} of 15`;
  document.getElementById('progress-text').textContent = `Question ${curQ+1} of 15`;
  document.getElementById('q-text').textContent     = q.q;

  const opts = document.getElementById('options');
  opts.innerHTML = '';
  q.o.forEach((o, i) => {
    const btn = document.createElement('button');
    btn.className = 'option' + (ans[curQ]===i?' selected':'');
    btn.textContent = o;
    btn.onclick = () => pick(i);
    opts.appendChild(btn);
  });

  document.getElementById('prev-btn').disabled = curQ === 0;
  document.getElementById('next-btn').textContent = curQ === 14 ? '✓ Submit' : 'Next →';
}

function pick(i) {
  ans[curQ] = i;
  document.querySelectorAll('.option').forEach((b, idx) => {
    b.classList.toggle('selected', idx === i);
  });
}

function nextQ() {
  if (curQ < 14) { curQ++; showQ(); }
  else submitQuiz(false);
}
function prevQ() {
  if (curQ > 0) { curQ--; showQ(); }
}

function startTimer() {
  clearInterval(timer);
  updateTimer();
  timer = setInterval(() => {
    secs--;
    updateTimer();
    if (secs <= 0) { clearInterval(timer); submitQuiz(true); }
  }, 1000);
}

function updateTimer() {
  const m = String(Math.floor(secs/60)).padStart(2,'0');
  const s = String(secs%60).padStart(2,'0');
  const el = document.getElementById('timer');
  el.textContent = `${m}:${s}`;
  el.className   = secs < 120 ? 'red' : '';
  document.getElementById('timer-bar').style.width = (secs/TOTAL*100)+'%';
}

function submitQuiz(timedOut) {
  clearInterval(timer);
  if (timedOut) document.getElementById('timeout-msg').style.display = 'block';

  let correct = 0;
  Q[topic].forEach((q, i) => { if (ans[i] === q.a) correct++; });
  const wrong = 15 - correct;
  const pct   = Math.round(correct/15*100);
  const pass  = pct >= 60;

  document.getElementById('score-big').textContent = `${correct}/15`;
  document.getElementById('score-circle').className = 'score-circle' + (pass?'':' fail');
  document.getElementById('res-title').textContent  = pass ? (pct===100?'Perfect! 🎉':pct>=80?'Excellent! 🌟':'Good Job! 👍') : 'Keep Practicing! 💪';
  document.getElementById('res-msg').textContent    = pass
    ? `You scored ${pct}% and passed the ${topic.toUpperCase()} quiz!`
    : `You scored ${pct}%. You need 60% to pass. Try again!`;
  document.getElementById('s-correct').textContent = correct;
  document.getElementById('s-wrong').textContent   = wrong;
  document.getElementById('s-pct').textContent     = pct+'%';

  document.getElementById('quiz-screen').style.display  = 'none';
  document.getElementById('result-screen').style.display = 'block';
}

function retryQuiz() {
  document.getElementById('result-screen').style.display = 'none';
  startQuiz(topic);
}
function goHome() {
  document.getElementById('result-screen').style.display = 'none';
  document.getElementById('landing').style.display = 'block';
}
function quitQuiz() {
  if (confirm('Quit the quiz? Progress will be lost.')) {
    clearInterval(timer);
    document.getElementById('quiz-screen').style.display = 'none';
    document.getElementById('landing').style.display = 'block';
  }
}