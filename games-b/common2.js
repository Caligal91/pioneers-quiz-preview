/* Shared data + helpers for the v2 Level B game style previews (short a, GRADE 2 level).
   Pictures are emoji for the preview only; the built version uses the kids' picture set and the Lexi voice. */
const SHORT_A={bat:'🦇',crab:'🦀',hat:'🎩',map:'🗺️',van:'🚐',flag:'🚩',ant:'🐜',bag:'👜',pan:'🍳',ham:'🍖',jam:'🍓',backpack:'🎒',snack:'🥨',plant:'🪴',camp:'🏕️',splash:'💦',basket:'🧺',magnet:'🧲',cactus:'🌵',hammer:'🔨',lamp:'💡',ladder:'🪜',rabbit:'🐰',stamp:'📮',trash:'🗑️',track:'🛤️',grandma:'👵',sandwich:'🥪'};
const NOT_A={bed:'🛏️',pig:'🐷',dog:'🐶',sun:'☀️',fish:'🐟',cup:'🥤',frog:'🐸',bus:'🚌',duck:'🦆',log:'🪵',tent:'⛺',drum:'🥁',sock:'🧦',ship:'🚢',nest:'🪹',jet:'✈️',truck:'🚚',bell:'🔔'};
/* The lesson's 6 spelling words (from the Short A lesson) + grade 2 stretch words */
const SPELL=[{w:'bats',e:'🦇',s:'Bats sleep all day.'},{w:'plan',e:'📋',s:'We made a plan for the trip.'},{w:'grab',e:'🤏',s:'Grab your bag and go.'},{w:'flat',e:'🫓',s:'The tyre went flat.'},{w:'ran',e:'🏃',s:'Fran ran fast.'},{w:'sat',e:'🪑',s:'Dad sat and clapped.'}];
const STRETCH=[{w:'snack',e:'🥨',s:'I had a snack at camp.'},{w:'splash',e:'💦',s:'The frog made a big splash.'},{w:'basket',e:'🧺',s:'The basket is full of jam.'},{w:'backpack',e:'🎒',s:'Pack your backpack.'},{w:'plant',e:'🪴',s:'The plant sat on the shelf.'},{w:'grandma',e:'👵',s:'Grandma had a hat.'}];
/* Fill the gap: read the sentence, pick the short a word */
const GAPS=[
 {s:'The crab ran across the ___ sand.',a:'black',o:['black','block','blink']},
 {s:'Brad packed a ___ for the camp.',a:'backpack',o:['backpack','bucket','bookbag']},
 {s:'Dad sat on the ___ and clapped.',a:'grass',o:['grass','grease','grace']},
 {s:'The rabbit ate a ___ in the garden.',a:'plant',o:['plant','plane','plain']},
 {s:'Fran had a ham ___ for lunch.',a:'sandwich',o:['sandwich','sandpit','sundae']},
 {s:'The magnet will ___ the nail.',a:'grab',o:['grab','grub','grib']},
 {s:'Splash! The frog jumped in the ___ pond.',a:'flat',o:['flat','fat','felt']}
];
/* Sentence order (grade 2: 5-6 word sentences) */
const ORDER=[['The','crab','ran','across','the','sand'],['Dad','sat','and','clapped','at','camp'],['Brad','had','a','snack','in','his','bag'],['Bats','sleep','in','a','dark','cave']];
/* Minimal sets (hear a word, choose which) */
const MINI=[['bat','bit','but'],['pan','pen','pin'],['hat','hit','hot'],['mat','met','mud'],['sand','send','sound'],['camp','cramp','crimp']];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
/* Modern, soft sound design (sine/triangle, quick envelopes) instead of arcade square-wave beeps */
let ac;function tone(f,d=.12,t='sine',v=.06,at=0){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+at;o.type=t;o.frequency.setValueAtTime(f,n);g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+.012);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g);g.connect(ac.destination);o.start(n);o.stop(n+d+.02)}catch(e){}}
const ding=()=>{tone(784,.14,'sine',.07);tone(1175,.2,'sine',.06,.09)};
const buzz=()=>{tone(220,.18,'triangle',.07);tone(170,.22,'triangle',.06,.1)};
const pop=()=>tone(520,.06,'sine',.05);
/* Preview voice = browser voice. The built version uses the recorded Lexi voice. */
function say(t){try{const u=new SpeechSynthesisUtterance(t);u.lang='en-AU';u.rate=.88;const v=speechSynthesis.getVoices().find(v=>/en.AU/i.test(v.lang));if(v)u.voice=v;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
/* Modern confetti: small coloured rounded shapes (no emoji) */
function confetti(colors=['#7c5cff','#22d3a6','#ffb020','#ff5c7a','#3ab0ff'],n=70){for(let k=0;k<n;k++){const s=document.createElement('i');const w=6+Math.random()*8;s.style.cssText=`position:fixed;top:-14px;left:${Math.random()*100}vw;width:${w}px;height:${w*(Math.random()>.5?1:.45)}px;background:${colors[k%colors.length]};border-radius:${Math.random()>.5?'50%':'2px'};pointer-events:none;z-index:999;opacity:.95;transition:transform ${1.6+Math.random()*1.6}s cubic-bezier(.2,.6,.3,1),opacity 2.8s;`;document.body.appendChild(s);requestAnimationFrame(()=>requestAnimationFrame(()=>{s.style.transform=`translate(${(Math.random()-.5)*160}px,${95+Math.random()*15}vh) rotate(${Math.random()*900}deg)`;s.style.opacity=.0}));setTimeout(()=>s.remove(),3400)}}
