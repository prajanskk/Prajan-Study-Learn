// ═══════════════════════════════════════════
//  VERCEL WEB ANALYTICS
// ═══════════════════════════════════════════
import { inject } from '@vercel/analytics';
inject();

// ═══════════════════════════════════════════
//  QUESTION BANK
// ═══════════════════════════════════════════
const QUESTIONS = {
  science: [
    {q:"What is the speed of light in a vacuum?",opts:["300,000 km/s","150,000 km/s","450,000 km/s","3,000 km/s"],ans:0,exp:"Light travels at approximately 299,792 km/s (~3×10⁸ m/s) in a vacuum — the universal speed limit."},
    {q:"Which subatomic particle has a positive charge?",opts:["Electron","Neutron","Proton","Photon"],ans:2,exp:"Protons carry a +1 elementary charge and reside in the atomic nucleus alongside neutrons."},
    {q:"What is the chemical formula for water?",opts:["H₂O₂","HO","H₂O","H₃O"],ans:2,exp:"Water is two hydrogen atoms covalently bonded to one oxygen atom — H₂O."},
    {q:"What force keeps planets in orbit around the Sun?",opts:["Magnetic force","Nuclear force","Electromagnetic force","Gravitational force"],ans:3,exp:"Gravity — described by Newton's law of universal gravitation and refined by Einstein's general relativity."},
    {q:"What is the powerhouse of the cell?",opts:["Nucleus","Ribosome","Mitochondria","Chloroplast"],ans:2,exp:"Mitochondria produce ATP via cellular respiration, supplying energy for cellular processes."},
    {q:"Which gas makes up the majority of Earth's atmosphere?",opts:["Oxygen","Carbon dioxide","Argon","Nitrogen"],ans:3,exp:"Nitrogen (N₂) constitutes about 78% of Earth's atmosphere; oxygen is ~21%."},
    {q:"What is Newton's Second Law of Motion?",opts:["F = mv","F = ma","v = at","p = mv"],ans:1,exp:"F = ma: force equals mass times acceleration. A net force on an object changes its momentum."},
    {q:"The pH of a neutral solution at 25°C is:",opts:["0","7","14","5"],ans:1,exp:"pH 7 is neutral — equal concentrations of H⁺ and OH⁻ ions. Below 7 is acidic; above 7 is basic."},
    {q:"What type of bond shares electrons between atoms?",opts:["Ionic bond","Metallic bond","Covalent bond","Hydrogen bond"],ans:2,exp:"Covalent bonds share electron pairs between atoms, creating stable molecules like H₂O and CO₂."},
    {q:"Which law states that energy cannot be created or destroyed?",opts:["Ohm's Law","Boyle's Law","First Law of Thermodynamics","Newton's Third Law"],ans:2,exp:"The First Law of Thermodynamics (conservation of energy): total energy in a closed system remains constant."},
    {q:"DNA stands for:",opts:["Dynamic Nucleic Acid","Deoxyribonucleic Acid","Dinitrogen Acid","Deoxyribose Amino Acid"],ans:1,exp:"Deoxyribonucleic Acid — carries genetic instructions for development and functioning of living organisms."},
    {q:"What is the unit of electrical resistance?",opts:["Volt","Ampere","Watt","Ohm"],ans:3,exp:"The ohm (Ω), named after Georg Ohm, measures resistance. Ohm's Law: V = IR."},
    {q:"Which planet has the most moons in our solar system?",opts:["Jupiter","Saturn","Uranus","Neptune"],ans:1,exp:"As of recent counts, Saturn holds the record with 146 confirmed moons, surpassing Jupiter."},
    {q:"What process do plants use to make food from sunlight?",opts:["Respiration","Fermentation","Photosynthesis","Digestion"],ans:2,exp:"Photosynthesis converts CO₂ + H₂O + light energy → glucose + O₂, occurring in chloroplasts."},
    {q:"The atomic number of Carbon is:",opts:["6","12","8","14"],ans:0,exp:"Carbon has 6 protons (atomic number = 6). Its most common isotope, C-12, has 6 neutrons too."},
  ],
  math: [
    {q:"What is the derivative of sin(x)?",opts:["cos(x)","-cos(x)","tan(x)","-sin(x)"],ans:0,exp:"d/dx[sin(x)] = cos(x). This fundamental result comes from the limit definition of the derivative."},
    {q:"Solve for x: 2x + 6 = 18",opts:["x = 6","x = 8","x = 4","x = 12"],ans:0,exp:"2x = 18 − 6 = 12, so x = 6. Always isolate the variable by inverse operations."},
    {q:"What is the value of π to five decimal places?",opts:["3.14159","3.14260","3.14142","3.15926"],ans:0,exp:"π ≈ 3.14159265…, the ratio of a circle's circumference to its diameter."},
    {q:"Which of these is a prime number?",opts:["51","57","61","91"],ans:2,exp:"61 is prime (only divisible by 1 and 61). 51=3×17, 57=3×19, 91=7×13."},
    {q:"What is 7! (7 factorial)?",opts:["5040","720","2520","40320"],ans:0,exp:"7! = 7×6×5×4×3×2×1 = 5040. Factorials count permutations."},
    {q:"The area of a circle with radius r is:",opts:["2πr","πr²","πd","2πr²"],ans:1,exp:"Area = πr². The circumference is 2πr. Don't confuse the two!"},
    {q:"What is log₂(64)?",opts:["8","4","6","3"],ans:2,exp:"log₂(64) = 6 because 2⁶ = 64. Logarithms are the inverse of exponentiation."},
    {q:"If f(x) = x² + 3x, what is f(4)?",opts:["28","16","22","20"],ans:0,exp:"f(4) = 4² + 3(4) = 16 + 12 = 28."},
    {q:"What is the quadratic formula?",opts:["x = (b ± √(b²-4ac)) / 2a","x = -b/2a","x = (-b ± √(b²+4ac)) / 2a","x = b² - 4ac"],ans:0,exp:"The quadratic formula solves ax²+bx+c=0: x = (−b ± √(b²−4ac)) / 2a."},
    {q:"The sum of angles in a triangle equals:",opts:["90°","360°","180°","270°"],ans:2,exp:"Interior angles of any triangle sum to 180°. For a quadrilateral it's 360°."},
    {q:"What is 15% of 200?",opts:["30","25","35","20"],ans:0,exp:"15% × 200 = 0.15 × 200 = 30. Percent means 'per hundred'."},
    {q:"The Pythagorean theorem states:",opts:["a+b=c","a²+b²=c²","a²-b²=c","2a+b=c²"],ans:1,exp:"In a right triangle: a² + b² = c², where c is the hypotenuse (longest side)."},
    {q:"What is the integral of x with respect to x?",opts:["x","x²","x²/2 + C","2x"],ans:2,exp:"∫x dx = x²/2 + C. The power rule for integration: ∫xⁿ dx = xⁿ⁺¹/(n+1) + C."},
    {q:"Simplify: (3x²)(4x³)",opts:["7x⁵","12x⁵","12x⁶","7x⁶"],ans:1,exp:"(3×4)(x²⁺³) = 12x⁵. Multiply coefficients; add exponents when bases are the same."},
    {q:"What is the probability of rolling a 6 on a fair die?",opts:["1/3","1/4","1/6","1/2"],ans:2,exp:"A fair die has 6 equally likely outcomes. P(6) = 1/6 ≈ 16.67%."},
  ],
  cs: [
    {q:"What data structure uses LIFO (Last-In, First-Out) ordering?",opts:["Queue","Stack","Linked List","Tree"],ans:1,exp:"A stack is a LIFO structure — like a pile of plates. Operations: push (add) and pop (remove from top)."},
    {q:"What is the time complexity of binary search?",opts:["O(n)","O(n²)","O(log n)","O(1)"],ans:2,exp:"Binary search halves the search space each step, giving O(log n) time complexity — very efficient!"},
    {q:"Which protocol is used to browse the web?",opts:["FTP","SSH","HTTP/HTTPS","SMTP"],ans:2,exp:"HTTP (HyperText Transfer Protocol) and its secure version HTTPS are used to transfer web content."},
    {q:"In Python, what does 'len([1,2,3])' return?",opts:["2","4","3","Error"],ans:2,exp:"len() returns the number of items in a sequence. [1,2,3] has 3 elements, so len returns 3."},
    {q:"What does RAM stand for?",opts:["Read Access Memory","Random Access Memory","Rapid Application Module","Remote Area Memory"],ans:1,exp:"RAM (Random Access Memory) is volatile primary memory — data is lost when power is off."},
    {q:"Which sorting algorithm has average O(n log n) complexity?",opts:["Bubble Sort","Insertion Sort","Selection Sort","Merge Sort"],ans:3,exp:"Merge Sort guarantees O(n log n) in all cases by dividing and merging sorted subarrays."},
    {q:"What is a 'null pointer' in C/C++?",opts:["A pointer to zero","A pointer to freed memory","A pointer that doesn't point to any valid object","An uninitialized variable"],ans:2,exp:"A null pointer holds address 0 (NULL), indicating it doesn't reference any valid memory location."},
    {q:"What does SQL stand for?",opts:["Structured Query Language","Simple Question Language","Standard Query Logic","Stored Question List"],ans:0,exp:"SQL (Structured Query Language) is the standard language for managing relational databases."},
    {q:"Which layer of the OSI model handles IP addressing?",opts:["Physical","Data Link","Network","Transport"],ans:2,exp:"Layer 3 (Network) handles logical addressing (IP) and routing of packets between networks."},
    {q:"In Object-Oriented Programming, 'inheritance' means:",opts:["An object can have multiple forms","A class acquires properties of another class","Hiding internal details","Bundling data with methods"],ans:1,exp:"Inheritance lets a child class acquire attributes/methods of a parent class, promoting code reuse."},
    {q:"What is the binary representation of decimal 10?",opts:["1010","1100","1001","0110"],ans:0,exp:"10 in binary is 1010: 1×8 + 0×4 + 1×2 + 0×1 = 8+2 = 10."},
    {q:"Which data structure is best for implementing a BFS (Breadth-First Search)?",opts:["Stack","Priority Queue","Queue","Hash Map"],ans:2,exp:"BFS uses a Queue (FIFO) to explore nodes level by level, visiting neighbors before deeper nodes."},
    {q:"What is a 'deadlock' in operating systems?",opts:["A system crash","When two processes wait indefinitely for each other's resources","A memory overflow","A scheduling error"],ans:1,exp:"Deadlock: two or more processes wait forever because each holds a resource the other needs."},
    {q:"Which HTTP method is used to send data to a server?",opts:["GET","DELETE","HEAD","POST"],ans:3,exp:"POST sends data in the request body to create/update server-side resources. GET retrieves data."},
    {q:"What is Big-O notation used for?",opts:["Measuring memory","Describing algorithm time/space complexity","Counting loops","Measuring network speed"],ans:1,exp:"Big-O describes how algorithm runtime or space requirements scale with input size — crucial for efficiency analysis."},
  ]
};

// Shuffle utility
function shuffle(arr){return [...arr].sort(()=>Math.random()-.5)}

// ═══════════════════════════════════════════
//  STATE
// ═══════════════════════════════════════════
const PER_QUIZ = 10;
let state = {
  subject:'',questions:[],current:0,
  score:0,correct:0,wrong:0,
  answered:false,timerInterval:null,timeLeft:20,
  totalScore: parseInt(localStorage.getItem('prajan-total')||'0'),
  subjectProgress:{
    science: parseInt(localStorage.getItem('prajan-prog-science')||'0'),
    math: parseInt(localStorage.getItem('prajan-prog-math')||'0'),
    cs: parseInt(localStorage.getItem('prajan-prog-cs')||'0'),
  }
};

const SUBJECTS = {
  science:{label:'Science',color:'var(--mint)',hex:'#00E5C3'},
  math:{label:'Mathematics',color:'var(--amber)',hex:'#FFB830'},
  cs:{label:'Computer Science',color:'var(--violet)',hex:'#A855F7'},
};

// ═══════════════════════════════════════════
//  INIT
// ═══════════════════════════════════════════
document.addEventListener('DOMContentLoaded',()=>{
  document.getElementById('total-score').textContent = state.totalScore;
  document.getElementById('prog-science').style.width = state.subjectProgress.science+'%';
  document.getElementById('prog-math').style.width = state.subjectProgress.math+'%';
  document.getElementById('prog-cs').style.width = state.subjectProgress.cs+'%';
  initCanvas();
});

// ═══════════════════════════════════════════
//  QUIZ FLOW
// ═══════════════════════════════════════════
function startQuiz(subject){
  state.subject = subject;
  state.questions = shuffle(QUESTIONS[subject]).slice(0,PER_QUIZ);
  state.current = 0; state.score = 0; state.correct = 0; state.wrong = 0;

  const s = SUBJECTS[subject];
  const badge = document.getElementById('quiz-badge');
  badge.textContent = s.label;
  badge.style.color = s.color;
  badge.style.borderColor = s.color;
  document.getElementById('ring-fill').style.stroke = s.hex;

  document.getElementById('home-screen').style.display='none';
  document.getElementById('quiz-screen').style.display='block';
  document.getElementById('result-screen').style.display='none';
  document.querySelector('.q-card').style.display='block';
  document.getElementById('timer-bar').parentElement.style.display='block';

  renderQuestion();
}

function renderQuestion(){
  const q = state.questions[state.current];
  state.answered = false;

  document.getElementById('q-number').textContent = `Question ${state.current+1} of ${PER_QUIZ}`;
  document.getElementById('q-text').textContent = q.q;
  document.getElementById('progress-text').textContent = `${state.current+1} / ${PER_QUIZ}`;
  document.getElementById('next-btn').style.display='none';
  document.getElementById('explanation-box').innerHTML='';

  // Progress ring
  const pct = (state.current/PER_QUIZ);
  document.getElementById('ring-fill').style.strokeDashoffset = 125.6*(1-pct);

  // Options
  const grid = document.getElementById('options-grid');
  const letters = ['A','B','C','D'];
  grid.innerHTML = q.opts.map((opt,i)=>`
    <button class="option-btn" onclick="selectAnswer(${i})" id="opt-${i}">
      <span class="opt-letter">${letters[i]}</span>
      <span>${opt}</span>
      <span class="check-icon"></span>
    </button>`).join('');

  startTimer(20);
}

function startTimer(secs){
  clearInterval(state.timerInterval);
  state.timeLeft = secs;
  const bar = document.getElementById('timer-bar');
  bar.style.transition='none';bar.style.width='100%';
  setTimeout(()=>{
    bar.style.transition=`width ${secs}s linear`;
    bar.style.width='0%';
  },50);
  state.timerInterval = setInterval(()=>{
    state.timeLeft--;
    if(state.timeLeft<=0){clearInterval(state.timerInterval);if(!state.answered)timeOut();}
  },1000);
}

function timeOut(){
  state.answered=true;
  const q = state.questions[state.current];
  highlightAnswer(-1, q.ans);
  showExplanation(q.exp, false);
  document.getElementById('next-btn').style.display='block';
  showToast('⏰ Time\'s up!');
  state.wrong++;
}

function selectAnswer(idx){
  if(state.answered) return;
  state.answered=true;
  clearInterval(state.timerInterval);

  const q = state.questions[state.current];
  const correct = idx === q.ans;

  highlightAnswer(idx, q.ans);
  showExplanation(q.exp, correct);

  if(correct){state.correct++;state.score+=10;showToast('✓ Correct! +10 pts');}
  else{state.wrong++;showToast('✗ Incorrect');}

  document.getElementById('next-btn').style.display='block';
  document.getElementById('next-btn').textContent =
    state.current+1 < PER_QUIZ ? 'Next Question →' : 'See Results →';
}

function highlightAnswer(chosen, correct){
  for(let i=0;i<4;i++){
    const btn = document.getElementById('opt-'+i);
    if(!btn) continue;
    btn.disabled=true;
    if(i===correct){
      btn.classList.add('correct');
      btn.querySelector('.check-icon').textContent='✓';
    } else if(i===chosen && i!==correct){
      btn.classList.add('wrong');
      btn.querySelector('.check-icon').textContent='✗';
    }
  }
}

function showExplanation(text, correct){
  document.getElementById('explanation-box').innerHTML =
    `<div class="explanation ${correct?'':'wrong-exp'}">
      <strong>${correct?'✓ Correct!':'✗ Incorrect'}</strong> — ${text}
    </div>`;
}

function nextQuestion(){
  state.current++;
  if(state.current >= PER_QUIZ){showResults();return;}
  renderQuestion();
}

function showResults(){
  clearInterval(state.timerInterval);
  document.querySelector('.q-card').style.display='none';
  document.getElementById('timer-bar').parentElement.style.display='none';
  document.getElementById('next-btn').style.display='none';

  const pct = Math.round((state.correct/PER_QUIZ)*100);
  let icon='',label='',sub='';
  if(pct>=90){icon='🏆';label='Outstanding!';sub='You\'ve mastered this subject. Keep pushing the limits.';}
  else if(pct>=70){icon='🎯';label='Well Done!';sub='Strong performance. A bit more practice and you\'ll ace it.';}
  else if(pct>=50){icon='📖';label='Good Effort';sub='Solid foundation. Review the explanations and try again.';}
  else{icon='🔄';label='Keep Practicing';sub='Every expert was once a beginner. Review and retry!';}

  document.getElementById('result-icon').textContent=icon;
  document.getElementById('result-score').textContent=pct+'%';
  document.getElementById('result-label').textContent=label;
  document.getElementById('result-sub').textContent=sub;
  document.getElementById('result-breakdown').innerHTML=`
    <div class="breakdown-row"><span>Subject</span><span class="breakdown-val">${SUBJECTS[state.subject].label}</span></div>
    <div class="breakdown-row"><span>Questions</span><span class="breakdown-val">${PER_QUIZ}</span></div>
    <div class="breakdown-row"><span>Correct</span><span class="breakdown-val correct-val">${state.correct}</span></div>
    <div class="breakdown-row"><span>Incorrect</span><span class="breakdown-val wrong-val">${state.wrong}</span></div>
    <div class="breakdown-row"><span>Score</span><span class="breakdown-val">${state.score} pts</span></div>
  `;

  // Save progress
  state.totalScore += state.score;
  localStorage.setItem('prajan-total', state.totalScore);
  document.getElementById('total-score').textContent = state.totalScore;

  const newProg = Math.max(state.subjectProgress[state.subject], pct);
  state.subjectProgress[state.subject] = newProg;
  localStorage.setItem('prajan-prog-'+state.subject, newProg);

  document.getElementById('retry-btn').onclick = ()=>startQuiz(state.subject);
  document.getElementById('result-screen').style.display='block';
  document.getElementById('ring-fill').style.strokeDashoffset = 0;
}

function goHome(){
  clearInterval(state.timerInterval);
  document.getElementById('quiz-screen').style.display='none';
  document.getElementById('home-screen').style.display='block';
  // refresh progress bars
  document.getElementById('prog-science').style.width = state.subjectProgress.science+'%';
  document.getElementById('prog-math').style.width = state.subjectProgress.math+'%';
  document.getElementById('prog-cs').style.width = state.subjectProgress.cs+'%';
}

// ═══════════════════════════════════════════
//  TOAST
// ═══════════════════════════════════════════
let toastTimer;
function showToast(msg){
  const t=document.getElementById('toast');
  t.textContent=msg;t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>t.classList.remove('show'),2000);
}

// ═══════════════════════════════════════════
//  CANVAS NEURAL BG
// ═══════════════════════════════════════════
function initCanvas(){
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  let W,H,particles=[];

  function resize(){W=canvas.width=window.innerWidth;H=canvas.height=window.innerHeight;createParticles();}
  window.addEventListener('resize',resize);

  function createParticles(){
    particles=[];
    const n = Math.min(60, Math.floor(W*H/18000));
    for(let i=0;i<n;i++){
      particles.push({
        x:Math.random()*W, y:Math.random()*H,
        vx:(Math.random()-.5)*.3, vy:(Math.random()-.5)*.3,
        r:Math.random()*2+1
      });
    }
  }

  function draw(){
    ctx.clearRect(0,0,W,H);
    // Draw connections
    for(let i=0;i<particles.length;i++){
      for(let j=i+1;j<particles.length;j++){
        const dx=particles[i].x-particles[j].x;
        const dy=particles[i].y-particles[j].y;
        const d=Math.sqrt(dx*dx+dy*dy);
        if(d<130){
          ctx.beginPath();
          ctx.moveTo(particles[i].x,particles[i].y);
          ctx.lineTo(particles[j].x,particles[j].y);
          ctx.strokeStyle=`rgba(79,142,247,${.25*(1-d/130)})`;
          ctx.lineWidth=.8;
          ctx.stroke();
        }
      }
    }
    // Draw dots
    particles.forEach(p=>{
      ctx.beginPath();
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle='rgba(79,142,247,.5)';
      ctx.fill();
      p.x+=p.vx; p.y+=p.vy;
      if(p.x<0||p.x>W) p.vx*=-1;
      if(p.y<0||p.y>H) p.vy*=-1;
    });
    requestAnimationFrame(draw);
  }
  resize();
  draw();
}
