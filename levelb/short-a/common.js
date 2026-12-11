/* Shared data + helpers for the v2 Level B game style previews (short a, GRADE 2 level).
   Pictures are emoji for the preview only; the built version uses the kids' picture set and the Lexi voice. */
const SHORT_A={bat:'🦇',crab:'🦀',hat:'🎩',map:'🗺️',van:'🚐',flag:'🚩',ant:'🐜',bag:'👜',pan:'🍳',ham:'🍖',jam:'🍓',backpack:'🎒',snack:'🥨',plant:'🪴',camp:'🏕️',splash:'💦',basket:'🧺',magnet:'🧲',cactus:'🌵',hammer:'🔨',lamp:'💡',ladder:'🪜',rabbit:'🐰',stamp:'📮',trash:'🗑️',track:'🛤️',grandma:'👵',sandwich:'🥪'};
const NOT_A={bed:'🛏️',pig:'🐷',dog:'🐶',sun:'☀️',fish:'🐟',cup:'🥤',frog:'🐸',bus:'🚌',duck:'🦆',log:'🪵',tent:'⛺',drum:'🥁',sock:'🧦',ship:'🚢',nest:'🪹',jet:'✈️',truck:'🚚',bell:'🔔'};
/* Level B Short a lesson spelling words (8) + similar extras. Pictures are emoji only. */
const SPELL=[{w:'as',e:'🦕',s:'I dressed up as a dinosaur for the party.'},{w:'bats',e:'🦇',s:'Bats fly out at night to find food.'},{w:'flat',e:'🫓',s:'The road was long and flat.'},{w:'grab',e:'🤏',s:'Grab your hat before we go outside.'},{w:'has',e:'🤲',s:'My cat has a long, fluffy tail.'},{w:'plan',e:'📋',s:'We made a plan to go to the beach.'},{w:'ran',e:'🏃',s:'Dad ran fast to catch the bus.'},{w:'sat',e:'🪑',s:'We sat on the mat and read a book.'}];
const EXTRA_S=[{w:'map',e:'🗺️',s:'We looked at the map to find the park.'},{w:'jam',e:'🍓',s:'I like jam on my toast.'},{w:'tap',e:'🚰',s:'Turn off the tap when you finish.'},{w:'clap',e:'👏',s:'Clap your hands to the beat.'}];
const EXTRA_L=[{w:'hand',e:'✋',s:'Hold my hand and cross the road.'},{w:'black',e:'⚫',s:'The cat has soft black fur.'},{w:'crab',e:'🦀',s:'A crab can walk on the sand.'},{w:'flag',e:'🚩',s:'The flag waves in the wind.'},{w:'snack',e:'🥨',s:'I had a snack at camp.'},{w:'camp',e:'⛺',s:'We set up camp by the lake.'}];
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
/* Lexi voice = recorded clips (no browser voice). Reading games never speak the words. */
let _au=null;
function stopVoice(){if(_au){try{_au.pause()}catch(e){}_au=null}}
function play(k){stopVoice();return new Promise(res=>{try{const a=new Audio('./audio/'+k+'.mp3');_au=a;a.onended=res;a.onerror=res;const p=a.play();if(p&&p.catch)p.catch(()=>res())}catch(e){res()}})}
const sayWord=w=>play('w-'+w),saySent=w=>play('s-'+w),instr=k=>play('i-'+k);
const cheer=()=>play('fx/c'+Math.floor(Math.random()*5)),retry=()=>play('fx/t'+Math.floor(Math.random()*4));
/* Modern confetti: small coloured rounded shapes (no emoji) */
function confetti(colors=['#7c5cff','#22d3a6','#ffb020','#ff5c7a','#3ab0ff'],n=70){for(let k=0;k<n;k++){const s=document.createElement('i');const w=6+Math.random()*8;s.style.cssText=`position:fixed;top:-14px;left:${Math.random()*100}vw;width:${w}px;height:${w*(Math.random()>.5?1:.45)}px;background:${colors[k%colors.length]};border-radius:${Math.random()>.5?'50%':'2px'};pointer-events:none;z-index:999;opacity:.95;transition:transform ${1.6+Math.random()*1.6}s cubic-bezier(.2,.6,.3,1),opacity 2.8s;`;document.body.appendChild(s);requestAnimationFrame(()=>requestAnimationFrame(()=>{s.style.transform=`translate(${(Math.random()-.5)*160}px,${95+Math.random()*15}vh) rotate(${Math.random()*900}deg)`;s.style.opacity=.0}));setTimeout(()=>s.remove(),3400)}}
