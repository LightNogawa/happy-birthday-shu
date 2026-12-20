const archive = [
  {n:'02',alt:'The democracy debate',group:'THE CHAOS ARCHIVE'},
  {n:'03',alt:'The rebellion continues',group:'THE CHAOS ARCHIVE'},
  {n:'04',alt:'Friendship cannot be measured',group:'THE CHAOS ARCHIVE'},
  {n:'06',alt:'Pikachu and the command struggle',group:'THE CHAOS ARCHIVE'},
  {n:'07',alt:'The moodswings conversation',group:'THE CHAOS ARCHIVE'},
  {n:'08',alt:'The ban incident',group:'THE CHAOS ARCHIVE'},
  {n:'09',alt:'The truth or dare mishap',group:'THE CHAOS ARCHIVE'},
  {n:'10',alt:'The duality of humans',group:'THE CHAOS ARCHIVE'},
  {n:'11',alt:'A watermelon appeared',group:'THE CHAOS ARCHIVE'},
  {n:'13',alt:'The very fake moderation notice',group:'THE CHAOS ARCHIVE'}
];
const grid = document.getElementById('memoryGrid');
archive.forEach((item,i)=>{
  const b=document.createElement('button'); b.className='polaroid archive-card'; b.dataset.image=item.n;
  b.style.setProperty('--rotation', `${[-2,1.5,-1,2,-1.5,1,-2.2,1.8,-.8,1.2][i]}deg`);
  b.innerHTML=`<span class="photo"><img loading="lazy" src="assets/page-${item.n}.jpg" alt="${item.alt}"></span><span class="archive-index">${String(i+1).padStart(2,'0')} / 10</span>`;
  grid.appendChild(b);
});
const lightbox=document.getElementById('lightbox'), lightboxImage=document.getElementById('lightboxImage');
document.querySelectorAll('[data-image]').forEach(el=>el.addEventListener('click',()=>{const n=el.dataset.image;lightboxImage.src=`assets/page-${n}.jpg`;lightbox.classList.add('show');lightbox.setAttribute('aria-hidden','false');document.body.classList.add('locked')}));
function closeBox(){lightbox.classList.remove('show');lightbox.setAttribute('aria-hidden','true');document.body.classList.remove('locked')}
document.getElementById('closeLightbox').addEventListener('click',closeBox);lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeBox()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeBox()});
const toast=document.getElementById('toast');
const audio=document.getElementById('soundtrack'), musicToggle=document.getElementById('musicToggle');let playing=false;
musicToggle.addEventListener('click',async()=>{if(!audio.querySelector('source').getAttribute('src'))return;if(!playing){try{await audio.play();playing=true;musicToggle.classList.add('playing');musicToggle.querySelector('span').textContent='Pause'}catch(e){toast.textContent='Add your piano track as assets/soundtrack.mp3 first.';toast.classList.add('visible');setTimeout(()=>toast.classList.remove('visible'),3000)}}else{audio.pause();playing=false;musicToggle.classList.remove('playing');musicToggle.querySelector('span').textContent='Music'}});
