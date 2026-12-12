const projects = [
  {
    id: 'ghar', title: 'Ghar Tak', type: 'games', category: 'Browser game · Google Game On',
    summary: 'A game about the everyday harassment a college student faces on her walk home.',
    tools: ['JavaScript', 'HTML5 Canvas', 'Web Audio'],
    detail: [
      'Getting home safely ends a day. The next morning, the same walk begins again. I designed Ghar Tak around that repeating journey through an Indian neighbourhood.',
      'Players switch lanes, jump and slide to avoid obstacles. Collecting enough courage unlocks Speak Up, the action that interrupts harassment. Speaking up to all four voices and reaching home breaks the loop.',
      'I used the Canvas API to give a three-lane street a sense of depth. Street sounds, music and Hindi dialogue change the feel of the walk as the days get harder.'
    ],
    repo: 'Ghar-Tak', live: ['Play game','https://ghartak-psi.vercel.app/','play'],
    post: '7533238417057349633'
  },
  {
    id: 'echo', title: 'Echo VI', type: 'hardware', category: 'Robotics · Arduino',
    summary: 'A robot car that responds to seven clap patterns and stops when it senses an obstacle.',
    tools: ['Arduino Uno', 'HC-SR04', 'L298N'],
    detail: [
      'I built Echo VI in school to control a small robot car without a phone or a remote. A sound sensor counts claps. One toggles the headlight, two drive the car forward and three stop it.',
      'The ultrasonic sensor checks the path ahead every 100 milliseconds. If it detects an obstacle closer than 15 cm, the controller stops the motors.'
    ],
    repo: 'Arduino-Obstacle-Avoiding-Car'
  },
  {
    id: 'karigari', title: 'Karigari', type: 'software', category: 'AI marketplace · Smart India Hackathon',
    featured: true,
    tools: ['TypeScript', 'Convex', 'Razorpay'],
    detail: [
      'For our internal round of Smart India Hackathon, we built Karigari for artisans who want to sell online in their own language.',
      'The maker takes a photo and records a voice note about the piece. Karigari uses both to write and translate a description, choose a category and suggest a price with an explanation.',
      'Open a product in the market to see the piece and meet its maker, or choose “Sell with AI” to explore the listing process.'
    ],
    repo: 'Karigari', live: ['Try live demo', document.getElementById('karigari-live').href, 'screen']
  },
  {
    id: 'nexus', title: 'NexusPlan', type: 'software', category: 'AI agent · Team Neural Nexus',
    summary: 'An event planning agent that adjusts catering and budgets as RSVPs change.',
    tools: ['Next.js', 'Python', 'FastAPI', 'Groq'],
    detail: [
      'Our team built NexusPlan to handle what happens after the invitations go out. It checks attendance against the event rules, revises the catering order, drafts a vendor update and verifies the changes.',
      'In our sample event, 96 of 150 invited guests confirmed. The agent proposed 105 meals at ₹300 each. The projected bill dropped from ₹45,000 to ₹31,500, a difference of ₹13,500 in the demo.',
      'The sandbox keeps emails as drafts. A log records each change so the organiser can review it.'
    ],
    repo: 'nexusplan', post: '7507501610005311490'
  },
  {
    id: 'mark', title: 'Mark 1', type: 'software', category: 'Android · Study Jams',
    summary: 'My first Android app, a short interactive quiz built in Kotlin.',
    tools: ['Kotlin', 'Android Studio'],
    detail: [
      'I built Mark 1 during Android Study Jams 2026 with GDG OnCampus JSS Noida. The goal was small enough to finish and try on a real phone.',
      'Building a quiz gave me a way to learn how an Android project fits together, from writing Kotlin to running the app and testing the interaction on a device.'
    ],
    repo: 'Mark1-Android-Quiz', post: '7512582264367570944'
  },
  {
    id: 'bulb', title: 'Echo Bulb', type: 'hardware', category: 'Home automation · Arduino',
    summary: 'An Arduino light that switches on and off with a clap.',
    tools: ['Arduino Uno', 'Sound sensing', 'Home automation'],
    detail: [
      'I built Echo Bulb to turn a light on and off with a clap. A sound sensor picks up the clap and an Arduino switches the light.',
      'It’s a simple way to control a light from across the room without reaching for a switch or opening an app.'
    ],
    repo: 'Echo-Bulb'
  },
  {
    id: 'voice', title: 'SpeakEasy AI', type: 'software', category: 'Prototype · StarForge Hackathon',
    summary: 'A voice-based interview coach.', icon: 'voice',
    tools: ['Voice interaction', 'AI prototyping'],
    detail: ['At my first hackathon, two weeks into college, my team made a demo for practising interviews out loud. It gave the user a chance to speak to an AI interviewer and rehearse an answer in real time.', 'We focused the prototype on the conversation itself. It was my first experience building an AI project with a team on a deadline.'],
    post: '7495932226350751744'
  },
  {
    id: 'hotel', title: 'Hotel Management System', type: 'software', category: 'Database project · Python',
    summary: 'Room allocation, occupancy and billing in one console.', icon: 'database',
    tools: ['Python', 'MySQL', 'mysql-connector-python'],
    detail: ['This menu-driven Python application uses a MySQL database to keep room availability and customer records in sync.', 'Staff can assign rooms, update guest details, check occupancy and calculate bills with GST and service charges.'],
    repo: 'Python-Hotel-Management-System'
  },
  {
    id: 'bad-date', title: 'Bad Date', type: 'software', category: 'Worst UI Competition · IIIT Delhi',
    summary: 'A date picker with a runaway Submit button.', icon: 'calendar',
    tools: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Figma Make'],
    detail: [
      'For IIIT Delhi’s Worst UI Competition, I used Figma Make to turn a date picker into a guessing game. Answer “earlier” or “later” and each guess halves the search range.',
      'Try the guessing game below. The full demo adds shuffling tiles, Roman numerals and a Submit button that runs away.'
    ],
    repo: 'worst-ui-competition',
    live: ['Try Live Demo','https://bad-date-plum.vercel.app/','play'],
    design: ['Figma design','https://www.figma.com/make/SqhU6Qg18rtIiukNGjxnki/Worst-UI-Competition?p=f','screen']
  }
];

const $ = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
const icon = name => '<svg aria-hidden="true" class="ic"><use href="#'+name+'"/></svg>';
const plus = '<span aria-hidden="true" class="plus">'+icon('add')+'</span>';
const element = id => document.getElementById(id);
const button = item => '<h3><button type="button" aria-haspopup="dialog" data-id="'+item.id+'">'+item.title+'</button></h3>';

for (const p of projects) {
  // Featured projects already have a fully usable HTML card without JavaScript.
  if (p.featured) {
    $('button[data-id="'+p.id+'"]').hidden=false;
    continue;
  }
  const card=document.createElement('article');
  card.className=(p.icon?'minor ':'project ')+p.id;
  card.dataset.type=p.type;
  if(p.id==='bad-date') card.id='bad-date-project';
  if (p.icon) {
    card.innerHTML='<span class="tile">'+icon(p.icon)+'</span><div>'+button(p)+'<p>'+p.summary+'</p></div>'+plus;
    element('other-projects').append(card);
  } else {
    card.innerHTML='<div class="art" aria-hidden="true"><div class="cover"></div></div><div class="project-body"><div class="p-title">'+button(p)+plus+'</div><p>'+p.summary+'</p><div class="meta">'+p.tools.join(' · ')+'</div></div>';
    element('grid').insertBefore(card,element('other-projects'));
  }
}

const filters=all('.filters button');
const cards=all('#projects article[data-type]');
for(const filter of filters){
  filter.addEventListener('click',()=>{
    const selected=filter.dataset.cat;
    filters.forEach(b=>b.setAttribute('aria-pressed', String(b===filter)));
    let count=0;
    for(const card of cards){
      card.hidden=selected!=='all' && card.dataset.type!==selected;
      if(!card.hidden) count++;
    }
    element('other-projects').hidden=!$('#other-projects article:not([hidden])');
    element('result-count').textContent=count+' project'+(count===1?'':'s')+' shown';
  });
}

// Illustrate the two physical states without assuming a calibrated threshold.
const soilUI=$('.soil-ui');
function showMotorState(){
  const watering=element('dry').checked;
  $('.motor').classList.toggle('watering',watering);
  element('motor-state').textContent=watering?'Motor on · Water flowing':'Motor off · No water flow';
}
soilUI.addEventListener('change',showMotorState);
window.addEventListener('pageshow',showMotorState);
showMotorState();
soilUI.hidden=false;

const panel=element('detail');
const demoMarkup=`
 <section class="demo" aria-label="Echo VI simulation">
  <div class="demo-head"><strong>Try the controls</strong><button type="button" id="reset">Reset</button></div>
  <p>This simulation uses buttons in place of the sound sensor.</p>
  <div class="track" aria-hidden="true">
   <svg id="car" viewBox="0 0 68 38">
    <path id="lamp" fill="#f5be15" d="M62 18 77 9v18l-15-5Z"/>
    <path fill="currentColor" d="M2 21q0-5 4-5h49l8 4v10H2Z"/>
    <path d="M10 18v-7h27v7M15 11V6h8v5m18 5q1-19 10-8" fill="none" stroke="#12141c" stroke-width="3"/>
    <rect x="47" y="6" width="10" height="9" rx="2" fill="#727c96"/><path d="M58 6v9" stroke="#12141c" stroke-width="3"/>
    <circle cx="14" cy="29" r="9" fill="#111527"/><circle cx="50" cy="29" r="9" fill="#111527"/>
    <circle cx="14" cy="29" r="3" fill="white"/><circle cx="50" cy="29" r="3" fill="white"/>
   </svg>
  </div>
  <div class="demo-control">
   <button type="button" id="light" aria-pressed="false">1 clap</button>
   <button type="button" id="drive">2 claps</button>
   <button type="button" id="stop">3 claps</button>
   <button type="button" id="obstacle" aria-pressed="false">Add obstacle</button>
  </div>
  <output id="feedback" aria-live="polite">Car stopped. Try two claps to start.</output>
 </section>`;
function runDemo(){
  const car=element('car'),track=$('.track'),status=element('feedback'),block=element('obstacle'),lamp=element('light');
  let mode='stopped',reached=false,journey;
  const clear=()=>{clearTimeout(journey);car.style.transition='none';car.classList.remove('moving');car.style.left='0';void car.offsetWidth;car.style.removeProperty('left');car.style.removeProperty('transition');};
  const drive=()=>{
    clear();
    const blocked=track.classList.contains('blocked');
    mode='moving';
    status.textContent='Two claps. Driving forward.';
    car.classList.add('moving');
    journey=setTimeout(()=>{
      mode='stopped';reached=blocked;
      status.textContent=blocked?'Object at 12 cm. Motors stopped automatically.':'Test run complete. Add an obstacle and try again.';
    },660);
  };
  const stop=()=>{
    const offset=car.offsetLeft;
    clearTimeout(journey);mode='stopped';
    car.style.transition='none';car.classList.remove('moving');car.style.left=offset+'px';void car.offsetWidth;car.style.removeProperty('transition');
    status.textContent='Three claps. Motors stopped.';
  };
  lamp.onclick=()=>{const active=car.classList.toggle('lit');lamp.setAttribute('aria-pressed',String(active));status.textContent=active?'One clap. Headlight on.':'One clap. Headlight off.';};
  block.onclick=()=>{
    const blocked=track.classList.toggle('blocked');
    block.textContent=blocked?'Remove obstacle':'Add obstacle';
    block.setAttribute('aria-pressed',String(blocked));
    if(mode==='moving') drive();
    else {clear();reached=false;status.textContent=blocked?'Obstacle on the track. Try two claps.':'Path clear. Try two claps.';}
  };
  element('drive').onclick=()=>{if(reached){status.textContent='Still blocked at 12 cm. Remove the obstacle first.';return;}drive();};
  element('stop').onclick=stop;
  element('reset').onclick=()=>{
    clear();mode='stopped';reached=false;car.classList.remove('lit');track.classList.remove('blocked');
    block.setAttribute('aria-pressed','false');lamp.setAttribute('aria-pressed','false');block.textContent='Add obstacle';status.textContent='Car stopped. Try two claps to start.';
  };
  panel.addEventListener('close',()=>clearTimeout(journey),{once:true});
}

const dateSearchMarkup = `
  <section class="demo date-search" aria-label="Bad Date search demo">
    <div class="demo-head"><strong>Date search preview</strong><button type="button" id="restart-date">Reset</button></div>
    <p>Think of a date between 2000 and 2050. Is it earlier or later than my guess?</p>
    <div class="date-status" role="status" aria-live="polite" aria-atomic="true">
      <div id="date-step"></div>
      <div id="date-guess"></div>
    </div>
    <div class="demo-control date-actions">
      <button type="button" id="earlier">Earlier</button>
      <button type="button" id="exact-date">That’s it</button>
      <button type="button" id="later">Later</button>
    </div>
  </section>`;

function runDateSearch() {
  // Dates are integer UTC days so the range is consistent across time zones.
  const day = 86400000;
  const format = new Intl.DateTimeFormat('en-GB', {day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
  const choices = $('.date-actions');
  const earlier = element('earlier'), later = element('later'), restart = element('restart-date');
  let low, high, guess, round;
  function display(exact=false) {
    guess = Math.floor((low+high)/2);
    const done = exact || low===high;
    element('date-step').textContent = done ? 'Your date' : 'Guess '+round;
    element('date-guess').textContent = format.format(new Date(guess*day));
    choices.hidden = done;
    earlier.disabled = guess<=low;
    later.disabled = guess>=high;
    if (done) restart.focus({preventScroll:true});
    else if (earlier.disabled) element('exact-date').focus({preventScroll:true});
  }
  function reset() {
    low = Date.UTC(2000,0,1)/day;
    high = Date.UTC(2050,11,31)/day;
    round = 1;
    display();
  }
  earlier.onclick = () => { high=guess-1; round++; display(); };
  later.onclick = () => { low=guess+1; round++; display(); };
  element('exact-date').onclick = () => display(true);
  restart.onclick = reset;
  reset();
}

function outbound(label,url,symbol,primary=false){
  return '<a class="button '+(primary?'primary':'outline')+'" href="'+url+'" target="_blank" rel="noopener">'+icon(symbol)+label+'</a>';
}
function openProject(id){
  const p=projects.find(v=>v.id===id);
  const links=[];
  if(p.live) links.push(outbound(...p.live,true));
  if(p.repo) links.push(outbound('View code','https://github.com/amoghlabs/'+p.repo,'github',!p.live));
  if(p.design) links.push(outbound(...p.design));
  if(p.post) links.push(outbound('View post','https://www.linkedin.com/feed/update/urn:li:activity:'+p.post+'/','linkedin',!p.repo));
  const actions='<div class="links">'+links.join('')+'</div>';
  const tech='<p class="tech">'+p.tools.join(' · ')+'</p>';
  const content=id==='bad-date' ? actions+dateSearchMarkup+tech : (id==='echo'?demoMarkup:'')+tech+actions;
  element('inside').innerHTML='<div class="details"><div class="meta">'+p.category+'</div><h2 id="detailTitle">'+p.title+'<span class="blue">.</span></h2>'+
   p.detail.map(v=>'<p>'+v+'</p>').join('')+content+'</div>';
  if (id==='echo') runDemo();
  if (id==='bad-date') runDateSearch();
  panel.showModal();
  panel.scrollTop=0;
  $('.close').focus({preventScroll:true});
}
element('bot').onclick=()=>openProject('echo');
all('button[data-id]').forEach(b=>b.onclick=()=>openProject(b.dataset.id));
$('.close').onclick=()=>panel.close();
panel.onclick=e=>{if(e.target===panel)panel.close();};

const toggle=$('.menu-toggle'),menu=element('menu'),header=$('.mast');
function showMenu(on){
  menu.classList.toggle('show',on);
  toggle.setAttribute('aria-expanded', String(on));
  toggle.setAttribute('aria-label', on?'Close navigation':'Open navigation');
}
toggle.onclick=()=>showMenu(!menu.classList.contains('show'));
document.addEventListener('click',e=>{if(!e.target.closest('.menu-toggle'))showMenu(false);});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&menu.classList.contains('show')) {showMenu(false);toggle.focus();}
});
document.addEventListener('focusin',e=>{if(!header.contains(e.target))showMenu(false);});
const navLinks=all('nav a');
const parts=navLinks.map(a=>$(a.hash));
let onFrame=false;
function refresh(){
  let current=parts.findLastIndex(el=>el.getBoundingClientRect().top<=header.offsetHeight+Math.max(45,window.innerHeight*0.14));
  if (window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-3)current=parts.length-1;
  navLinks.forEach((l,i)=>{if(i===Math.max(current,0)) l.setAttribute('aria-current','location');else l.removeAttribute('aria-current');});
  onFrame=false;
}
window.addEventListener('scroll',()=>{if(!onFrame){onFrame=true;requestAnimationFrame(refresh);}},{passive:true});
window.addEventListener('resize',()=>{if(window.innerWidth>736)showMenu(false);refresh();});
refresh();

// Shared project links still work when a different filter is active.
function followProjectLink(){
  const target=location.hash;
  if (!['#karigari','#bad-date','#bad-date-project','#irrigation'].includes(target)) return;
  const preview=target==='#bad-date';
  const card=element(preview?'bad-date-project':target.slice(1));
  if (card.hidden) document.querySelector('[data-cat="all"]').click();
  if(!preview && panel.open) panel.close();
  card.scrollIntoView({block:target.startsWith('#bad-date')?'center':'start',behavior:'instant'});
  if (preview && !panel.open) {
    card.querySelector('button').focus({preventScroll:true});
    openProject('bad-date');
  }
}
window.addEventListener('hashchange',followProjectLink);
panel.addEventListener('close',()=>{
  if(location.hash==='#bad-date') history.replaceState(null,'','#projects');
});
followProjectLink();
