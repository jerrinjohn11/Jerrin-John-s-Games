/* ============================
   SCROLL REVEAL ANIMATIONS
============================ */
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('reveal-visible');
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));


/* ============================
   BUTTON NEON PULSE
============================ */
document.querySelectorAll('.btn.primary').forEach(btn=>{
  btn.addEventListener('mouseenter', ()=>{
    btn.classList.add('pulse');
  });
  btn.addEventListener('mouseleave', ()=>{
    btn.classList.remove('pulse');
  });
});


/* ============================
   FLOATING HERO IMAGE
============================ */
const heroArt = document.querySelector('.hero-art');
let floatY = 0;
let direction = 1;

setInterval(()=>{
  floatY += direction * 0.4;
  if(floatY > 8 || floatY < -8) direction *= -1;
  if(heroArt){
    heroArt.style.transform = `translateY(${floatY}px)`;
  }
}, 40);


/* ============================
   PARALLAX BACKGROUND
============================ */
document.addEventListener('mousemove', (e)=>{
  const x = (e.clientX / window.innerWidth - 0.5) * 10;
  const y = (e.clientY / window.innerHeight - 0.5) * 10;
  document.body.style.backgroundPosition = `${x}px ${y}px`;
});


/* ============================
   SMOOTH SCROLL
============================ */
function smoothScroll(id){
  const el = document.getElementById(id);
  if(el){
    window.scrollTo({
      top: el.offsetTop - 20,
      behavior: 'smooth'
    });
  }
}


/* ============================
   DARK MODE TOGGLE
============================ */
const toggle = document.getElementById('toggleDark');
let dark = JSON.parse(localStorage.getItem('jjg-dark')) ?? false;

function setDark(on){
  document.body.classList.toggle('dark-mode', on);
  toggle.setAttribute('aria-pressed', on ? 'true' : 'false');
  toggle.innerHTML = on ? '<i class="fa-solid fa-sun"></i> Light Mode' : '<i class="fa-solid fa-moon"></i> Dark Mode';
}

setDark(dark);

toggle.addEventListener('click', ()=>{
  dark = !dark;
  setDark(dark);
  localStorage.setItem('jjg-dark', JSON.stringify(dark));
});


/* ============================
   CONTACT FORM (DEMO)
============================ */
function submitContact(e){
  e.preventDefault();
  const form = e.target;
  const data = new FormData(form);

  if(!data.get('name') || !data.get('email') || !data.get('message')){
    alert('Please fill required fields.');
    return;
  }

  form.querySelector('button[type="submit"]').disabled = true;
  setTimeout(()=>{
    alert('Message sent — thank you! (demo)');
    form.reset();
    form.querySelector('button[type="submit"]').disabled = false;
  }, 700);
}


/* ============================
   MICRO‑INTERACTIONS
============================ */
document.querySelectorAll('.btn').forEach(b=>{
  b.addEventListener('mouseenter', ()=> b.style.transform = 'translateY(-3px)');
  b.addEventListener('mouseleave', ()=> b.style.transform = '');
});


/* ============================
   GLITCH TITLE FLICKER
============================ */
const title = document.querySelector('.glitch-title');
if(title){
  setInterval(()=> {
    title.style.opacity = (Math.random() > 0.98) ? 0.92 : 1;
  }, 400);
}
