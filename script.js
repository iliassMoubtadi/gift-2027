const screens=[...document.querySelectorAll('.screen')];
function show(id){screens.forEach(s=>s.classList.toggle('active',s.id===id));window.scrollTo({top:0,behavior:'smooth'});}
const target=new Date('2027-01-01T00:00:00');
function tick(){let diff=Math.max(0,target-Date.now());const vals=[Math.floor(diff/86400000),Math.floor(diff/3600000)%24,Math.floor(diff/60000)%60,Math.floor(diff/1000)%60];['days','hours','minutes','seconds'].forEach((id,i)=>document.getElementById(id).textContent=String(vals[i]).padStart(2,'0'));}
tick();setInterval(tick,1000);
document.getElementById('skipCountdown').onclick=()=>show('greeting');
document.getElementById('toEnvelope').onclick=()=>show('envelopeScreen');
document.getElementById('openLetter').onclick=()=>{show('letterScreen');};
document.getElementById('toMemories').onclick=()=>show('memoriesScreen');
const photos=[{src:'assets/photo-1.webp',month:'December',caption:'لحظة زوينة ❤️'},{src:'assets/photo-2.jpeg',month:'A special moment',caption:'ضحكتك كتنوّر الصورة'},{src:'assets/photo-3.jpeg',month:'Together',caption:'يد فـ يد 🤍'}];let current=0;
function renderPhoto(){const p=photos[current];const img=document.getElementById('memoryImage');img.src=p.src;document.getElementById('memoryMonth').textContent=p.month;document.getElementById('memoryCaption').textContent=p.caption;document.querySelectorAll('#dots span').forEach((d,i)=>d.classList.toggle('selected',i===current));}
function move(n){current=(current+n+photos.length)%photos.length;renderPhoto();}
document.getElementById('prevPhoto').onclick=()=>move(-1);document.getElementById('nextPhoto').onclick=()=>move(1);
document.getElementById('finalButton').onclick=()=>show('finalScreen');
document.getElementById('restart').onclick=()=>show('countdown');
