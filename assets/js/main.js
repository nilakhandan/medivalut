// Active link highlight based on current URL
(function(){
  const links = document.querySelectorAll('.nav-links a');
  const path = location.pathname.split('/').pop() || 'index.html';
  links.forEach(a=>{
    if(a.getAttribute('data-page') === path){ a.classList.add('active'); }
  });
  // footer year
  const y = document.getElementById('year');
  if(y) y.textContent = new Date().getFullYear();
  // mobile burger
  const burger = document.getElementById('burger');
  const nav = document.getElementById('navLinks');
  if(burger && nav){
    const toggle = ()=> nav.classList.toggle('open');
    burger.addEventListener('click', toggle);
    burger.addEventListener('keypress', (e)=>{ if(e.key==='Enter') toggle(); });
  }
  // account/profile pop
  const account = document.getElementById('accountBtn');
  const pop = document.getElementById('profilePop');
  const close = (e)=>{
    if(pop && !pop.contains(e.target) && e.target !== account){ pop.classList.remove('open'); document.removeEventListener('click', close); }
  }
  if(account && pop){
    account.addEventListener('click', (e)=>{
      e.stopPropagation();
      pop.classList.toggle('open');
      if(pop.classList.contains('open')){
        setTimeout(()=>document.addEventListener('click', close), 0);
      }
    });
  }
})();
