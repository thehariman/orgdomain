(function(){
  var URL_REG="https://www.thiranex.in/register.html", DELAY=4000;
  var modal=document.getElementById('modal'), bar=document.getElementById('m-bar'), timer=null, lastFocus=null;

  function open(e){
    if(e) e.preventDefault();
    lastFocus=document.activeElement;
    modal.classList.add('open'); modal.setAttribute('aria-hidden','false');
    bar.style.transition='none'; bar.style.width='0';
    void bar.offsetWidth;
    bar.style.transition='width '+DELAY+'ms linear'; bar.style.width='100%';
    clearTimeout(timer);
    timer=setTimeout(function(){ window.location.href=URL_REG; },DELAY);
    document.getElementById('m-go').focus();
  }
  function close(){
    clearTimeout(timer);
    modal.classList.remove('open'); modal.setAttribute('aria-hidden','true');
    if(lastFocus) lastFocus.focus();
  }
  document.querySelectorAll('[data-register]').forEach(function(el){ el.addEventListener('click',open); });
  document.getElementById('m-close').addEventListener('click',close);
  document.getElementById('m-cancel').addEventListener('click',close);
  modal.addEventListener('click',function(e){ if(e.target===modal) close(); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape' && modal.classList.contains('open')) close(); });

  // mobile menu
  var burger=document.getElementById('burger'), menu=document.getElementById('menu');
  burger.addEventListener('click',function(){
    var o=menu.classList.toggle('open'); burger.setAttribute('aria-expanded',o);
  });
  menu.querySelectorAll('a').forEach(function(a){ a.addEventListener('click',function(){ menu.classList.remove('open'); }); });

  // reveal on scroll
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(en){
      en.forEach(function(x){ if(x.isIntersecting){ x.target.classList.add('in'); io.unobserve(x.target); } });
    },{threshold:.12});
    els.forEach(function(el){ io.observe(el); });
  } else { els.forEach(function(el){ el.classList.add('in'); }); }

  // count-up (text stays in HTML for crawlers)
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!reduce && 'IntersectionObserver' in window){
    var co=new IntersectionObserver(function(en){
      en.forEach(function(x){
        if(!x.isIntersecting) return;
        var el=x.target, end=+el.dataset.count, suf=el.dataset.suffix||'', t0=null, d=1600;
        function tick(t){ if(!t0) t0=t; var p=Math.min((t-t0)/d,1), v=Math.floor(end*(1-Math.pow(1-p,3)));
          el.textContent=v.toLocaleString('en-US')+(p===1?suf:''); if(p<1) requestAnimationFrame(tick); }
        requestAnimationFrame(tick); co.unobserve(el);
      });
    },{threshold:.4});
    document.querySelectorAll('[data-count]').forEach(function(el){ co.observe(el); });
  }
})();
