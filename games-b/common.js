/* Shared data + helpers for the Level B game style previews (short a). Pictures are emoji for the preview only. */
const WORDS={bat:'🦇',crab:'🦀',hat:'🎩',map:'🗺️',van:'🚐',flag:'🚩',ant:'🐜',bag:'👜',pan:'🍳',cat:'🐱',ham:'🍖',jam:'🍓',apple:'🍎',fan:'🪭'};
const NOT={bed:'🛏️',pig:'🐷',dog:'🐶',sun:'☀️',fish:'🐟',cup:'🥤',frog:'🐸',bus:'🚌',duck:'🦆',log:'🪵'};
const SPELL={bats:'🦇',plan:'📋',grab:'🤏',flat:'🫓',ran:'🏃',sat:'🪑'};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
let ac;function beep(f,d=.1,t='square',v=.05){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain();o.type=t;o.frequency.value=f;g.gain.value=v;o.connect(g);g.connect(ac.destination);o.start();g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+d);o.stop(ac.currentTime+d)}catch(e){}}
const ding=()=>{beep(660,.08);setTimeout(()=>beep(990,.12),80)};
const buzz=()=>beep(150,.25,'sawtooth',.06);
/* Preview voice = browser voice. The built version uses the recorded Lexi voice. */
function say(t){try{const u=new SpeechSynthesisUtterance(t);u.lang='en-AU';u.rate=.85;const v=speechSynthesis.getVoices().find(v=>/en.AU/i.test(v.lang));if(v)u.voice=v;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
function confetti(list=['⭐','🎉','✨'],n=30){for(let k=0;k<n;k++){const s=document.createElement('div');s.textContent=list[k%list.length];s.style.cssText=`position:fixed;top:-30px;left:${Math.random()*100}vw;font-size:26px;pointer-events:none;z-index:99;transition:transform ${1.4+Math.random()*1.4}s linear;`;document.body.appendChild(s);requestAnimationFrame(()=>requestAnimationFrame(()=>{s.style.transform=`translateY(110vh) rotate(${Math.random()*720}deg)`}));setTimeout(()=>s.remove(),3200)}}
