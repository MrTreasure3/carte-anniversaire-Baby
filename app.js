const layouts=['square','square','portrait','landscape','square','square','square','portrait','square','square','square','landscape','portrait','square','square','square','landscape','square','square','square'];

// Particles
const pc=document.getElementById('particles');
const pColors=['#b06ae0','#f4a0c6','#d4aaff','#f0c97a','#e0669b'];
for(let i=0;i<35;i++){
  const p=document.createElement('div');p.className='particle';
  const s=Math.random()*5+2;
  p.style.cssText=`width:${s}px;height:${s}px;left:${Math.random()*100}%;background:${pColors[Math.floor(Math.random()*pColors.length)]};animation-duration:${Math.random()*12+8}s;animation-delay:${Math.random()*10}s;`;
  pc.appendChild(p);
}

function buildGrid(){
  const grid=document.getElementById('photoGrid');
  PHOTOS.forEach((src,i)=>{
    const item=document.createElement('div');
    item.className='grid-item '+(layouts[i]||'square');
    const img=document.createElement('img');
    img.src=src;img.alt='Souvenir '+(i+1);img.loading='lazy';
    item.appendChild(img);
    item.onclick=()=>openLightbox(i);
    grid.appendChild(item);
  });
}

let lbIndex=0;
function openLightbox(i){
  lbIndex=i;
  document.getElementById('lb-img').src=PHOTOS[i];
  document.getElementById('lb-counter').textContent=(i+1)+' / '+PHOTOS.length;
  document.getElementById('lightbox').classList.add('open');
}
function closeLightbox(){document.getElementById('lightbox').classList.remove('open');}
function lbNav(d){
  lbIndex=((lbIndex+d+PHOTOS.length)%PHOTOS.length);
  document.getElementById('lb-img').src=PHOTOS[lbIndex];
  document.getElementById('lb-counter').textContent=(lbIndex+1)+' / '+PHOTOS.length;
}
document.getElementById('lightbox').addEventListener('click',e=>{
  if(e.target===document.getElementById('lightbox')||e.target===document.querySelector('.lb-inner'))closeLightbox();
});
document.addEventListener('keydown',e=>{
  if(!document.getElementById('lightbox').classList.contains('open'))return;
  if(e.key==='ArrowLeft')lbNav(-1);
  if(e.key==='ArrowRight')lbNav(1);
  if(e.key==='Escape')closeLightbox();
});

function createPetals(){
  const emojis=['🌸','✨','💜','🌷','⭐','🦋'];
  for(let i=0;i<18;i++){
    const el=document.createElement('div');el.className='petal';
    el.textContent=emojis[Math.floor(Math.random()*emojis.length)];
    el.style.cssText=`left:${Math.random()*100}%;animation-duration:${Math.random()*10+8}s;animation-delay:${Math.random()*8}s;font-size:${Math.random()*.8+.7}rem;`;
    document.body.appendChild(el);
  }
}

function openCard(){
  document.getElementById('envelope-screen').classList.add('hidden');
  const card=document.getElementById('card-screen');
  setTimeout(()=>card.classList.add('visible'),100);
  createPetals();
  buildGrid();
}
