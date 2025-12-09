
// Simple SPA-like navigation
document.addEventListener('DOMContentLoaded', () => {
  const pages = document.querySelectorAll('[data-page]');
  function show(pageId){
    pages.forEach(p => p.style.display = p.dataset.page === pageId ? 'block' : 'none');
    window.scrollTo(0,0);
  }

  // login logic
  const loginForm = document.getElementById('login-form');
  if(loginForm){
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const dob = document.getElementById('dob').value.trim();
      const acceptedName = 'hailine';
      const acceptedDob = '13/12/2010';
      if(!name.toLowerCase().includes(acceptedName)){
        alert('Por favor insira o nome correto (ex.: Hailine).');
        return;
      }
      if(dob !== acceptedDob){
        alert('Data de nascimento incorreta. Use DD/MM/AAAA');
        return;
      }
      localStorage.setItem('romantic_name', name);
      show('home');
      applyHeaderName();
    });
  }

  // links
  document.querySelectorAll('[data-link]').forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const page = a.datasetLink || a.getAttribute('data-link');
      show(a.dataset.link);
    });
  });

  function applyHeaderName(){
    const name = localStorage.getItem('romantic_name') || 'Hailine';
    document.querySelectorAll('.header-name').forEach(el => el.textContent = name);
    const titleEl = document.getElementById('birthday-title');
    if(titleEl) titleEl.textContent = `Feliz Aniversário, ${name}!`;
  }
  applyHeaderName();

  // hearts
  const heartsRoot = document.querySelector('.hearts-root');
  if(heartsRoot){
    setInterval(()=> {
      const heart = document.createElement('div');
      heart.className = 'heart';
      heart.textContent = '❤️';
      const size = Math.random()*24 + 18;
      heart.style.fontSize = size + 'px';
      heart.style.left = (Math.random()*100) + 'vw';
      heart.style.top = '-10vh';
      heart.style.opacity = (0.5 + Math.random()*0.5);
      heart.style.transform = `rotate(${Math.random()*360}deg)`;
      heart.style.animation = `fall ${6+Math.random()*5}s linear forwards`;
      heartsRoot.appendChild(heart);
      setTimeout(()=> heart.remove(), 12000);
    }, 500);
  }

  // gallery lightbox
  document.querySelectorAll('.figure img').forEach(img => {
    img.addEventListener('click', () => {
      const src = img.src;
      const cap = img.datasetCaption || '';
      const light = document.getElementById('lightbox');
      light.querySelector('img').src = src;
      light.querySelector('.cap').textContent = cap;
      light.style.display = 'flex';
    });
  });
  document.getElementById('lightbox').addEventListener('click', (e) => {
    if(e.target.id === 'lightbox' || e.target.classList.contains('close')) document.getElementById('lightbox').style.display = 'none';
  });

});
