const gallery = document.getElementById('gallery');
const searchInput = document.getElementById('search');
const lightbox = document.getElementById('lightbox');
const lbImage = document.getElementById('lb-image');
const lbCaption = document.getElementById('caption');
const btnClose = document.getElementById('close');
const btnPrev = document.getElementById('prev');
const btnNext = document.getElementById('next');

let images = [];
let filtered = [];
let currentIndex = 0;

async function loadImages(){
  try{
    const res = await fetch('images.json');
    images = await res.json();
    filtered = images.slice();
    renderGallery(filtered);
  }catch(err){
    gallery.innerHTML = '<p style="color:#f88">Could not load images.json — make sure the file exists.</p>';
    console.error(err);
  }
}

function renderGallery(list){
  gallery.innerHTML = '';
  if(list.length === 0){
    gallery.innerHTML = '<p style="color:var(--muted)">No images match your search.</p>';
    return;
  }
  list.forEach((src, i) => {
    const card = document.createElement('div');
    card.className = 'card';
    const img = document.createElement('img');
    img.loading = 'lazy';
    img.alt = src.split('/').pop();
    img.src = src;
    const label = document.createElement('div');
    label.className = 'label';
    label.textContent = img.alt;
    card.appendChild(img);
    card.appendChild(label);
    card.addEventListener('click', ()=> openLightbox(i));
    gallery.appendChild(card);
  });
}

function openLightbox(index){
  currentIndex = index;
  showImage(currentIndex);
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeLightbox(){
  lightbox.hidden = true;
  document.body.style.overflow = '';
}

function showImage(index){
  const src = filtered[index];
  if(!src) return;
  lbImage.src = src;
  lbImage.alt = src.split('/').pop();
  lbCaption.textContent = lbImage.alt + ` (${index+1} / ${filtered.length})`;
}

function prev(){
  currentIndex = (currentIndex - 1 + filtered.length) % filtered.length;
  showImage(currentIndex);
}
function next(){
  currentIndex = (currentIndex + 1) % filtered.length;
  showImage(currentIndex);
}

btnClose.addEventListener('click', closeLightbox);
btnPrev.addEventListener('click', prev);
btnNext.addEventListener('click', next);

document.addEventListener('keydown', (e)=>{
  if(lightbox.hidden) return;
  if(e.key === 'ArrowLeft') prev();
  if(e.key === 'ArrowRight') next();
  if(e.key === 'Escape') closeLightbox();
});

// click outside image to close
lightbox.addEventListener('click', (e)=>{ if(e.target === lightbox) closeLightbox(); });

searchInput.addEventListener('input', (e)=>{
  const q = e.target.value.trim().toLowerCase();
  if(!q){
    filtered = images.slice();
  }else{
    filtered = images.filter(p => p.toLowerCase().includes(q));
  }
  renderGallery(filtered);
});

// Initialize
loadImages();
