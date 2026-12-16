(function(){
  var WA=window.TX_WA||'919465241129';
  // Paste your Google Apps Script Web App URL here (see Code.gs setup steps). Empty = WhatsApp only.
  var SHEET_URL='https://script.google.com/macros/s/AKfycbzweBHltkK0Z7mxQ0cjAdSlzkTsdFlPNebwrBs9eH08LLZDcXKJjD7CUyWBB2n4MeXOsw/exec';

  // mobile menu
  var burger=document.getElementById('burger'), menu=document.getElementById('menu');
  burger.addEventListener('click',function(){
    var o=menu.classList.toggle('open'); burger.setAttribute('aria-expanded',o);
  });
  menu.querySelectorAll('a').forEach(function(a){ a.addEventListener('click',function(){ menu.classList.remove('open'); }); });

  // library filters
  var cards=[].slice.call(document.querySelectorAll('.pj'));
  var chips=[].slice.call(document.querySelectorAll('.chip'));
  var q=document.getElementById('q'), lvl=document.getElementById('lvl');
  var count=document.getElementById('count'), none=document.getElementById('none');
  var dept='all';

  function apply(){
    var term=q.value.trim().toLowerCase(), L=lvl.value, n=0;
    cards.forEach(function(c){
      var ok=(dept==='all'||c.dataset.dept===dept)&&(L==='all'||c.dataset.level===L)&&(!term||c.dataset.search.indexOf(term)>-1);
      c.hidden=!ok; if(ok) n++;
    });
    count.textContent=n+(n===1?' project':' projects');
    none.hidden=n>0;
  }
  function setDept(d){
    dept=d;
    chips.forEach(function(c){ c.classList.toggle('on',c.dataset.f===d); });
    apply();
  }
  chips.forEach(function(c){ c.addEventListener('click',function(){ setDept(c.dataset.f); }); });
  q.addEventListener('input',apply);
  lvl.addEventListener('change',apply);
  document.querySelectorAll('[data-dept-go]').forEach(function(a){
    a.addEventListener('click',function(){ q.value=''; lvl.value='all'; setDept(a.dataset.deptGo); });
  });
  document.querySelectorAll('[data-q]').forEach(function(a){
    a.addEventListener('click',function(){ dept='all'; chips.forEach(function(c){ c.classList.toggle('on',c.dataset.f==='all'); }); q.value=a.dataset.q; apply(); });
  });
  var hs=document.getElementById('heroSearch');
  hs.addEventListener('submit',function(e){
    e.preventDefault();
    dept='all'; chips.forEach(function(c){ c.classList.toggle('on',c.dataset.f==='all'); });
    q.value=document.getElementById('hq').value; apply();
    document.getElementById('library').scrollIntoView({behavior:'smooth'});
  });
  // footer deep links open the guide
  document.querySelectorAll('[data-jump]').forEach(function(a){
    a.addEventListener('click',function(){
      var el=document.getElementById(a.dataset.jump); if(!el) return;
      setDept('all'); q.value=''; lvl.value='all'; apply();
      var d=el.querySelector('details'); if(d) d.open=true;
    });
  });
  if(location.hash){
    var t=document.getElementById(location.hash.slice(1));
    if(t && t.classList.contains('pj')){ var d=t.querySelector('details'); if(d) d.open=true; }
  }

  // request this project -> prefill form
  var title=document.getElementById('f-title'), form=document.getElementById('enquiry');
  document.querySelectorAll('[data-pick]').forEach(function(a){
    a.addEventListener('click',function(){
      title.value=a.dataset.pick;
      var ds=form.elements.dept, m=a.dataset.deptName;
      var map={'CSE / IT':'CSE','AI / ML':'AI & ML','ECE':'ECE','EEE':'EEE','Mechanical':'Mechanical','Civil':'Civil'};
      if(map[m] && !ds.value){ ds.value=map[m]; }
    });
  });

  // consultation popup
  var cm=document.getElementById('cmodal'), lastF=null;
  function openC(e){
    if(e) e.preventDefault();
    lastF=document.activeElement;
    cm.classList.add('open'); cm.setAttribute('aria-hidden','false');
    document.body.style.overflow='hidden';
    var f=form.elements.name; if(f) setTimeout(function(){ f.focus(); },50);
  }
  function closeC(){
    cm.classList.remove('open'); cm.setAttribute('aria-hidden','true');
    document.body.style.overflow='';
    if(lastF) lastF.focus();
  }
  document.querySelectorAll('a[href="#enquiry"]').forEach(function(a){ a.addEventListener('click',openC); });
  document.getElementById('c-close').addEventListener('click',closeC);
  cm.addEventListener('click',function(e){ if(e.target===cm) closeC(); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape' && cm.classList.contains('open')) closeC(); });
  if(location.hash==='#enquiry') openC();

  // "Other (type)" reveal
  form.querySelectorAll('select[data-other]').forEach(function(s){
    var o=form.elements[s.name+'_o'];
    function sync(){ var on=/\(type\)$/.test(s.value); o.hidden=!on; o.required=on; if(!on) o.value=''; }
    s.addEventListener('change',sync); sync();
  });

  // submit -> WhatsApp (this page only)
  var err=document.getElementById('err');
  function val(n){ var el=form.elements[n]; return el?String(el.value).trim():''; }
  function pick(n){ return /\(type\)$/.test(val(n))?(val(n+'_o')||'Other'):val(n); }
  function fail(msg,el){ err.textContent=msg; err.hidden=false; if(el) el.focus(); }

  form.addEventListener('submit',function(e){
    e.preventDefault(); err.hidden=true;
    var req=['name','phone','email','college','year','dept','degree','ptype','domain','abstract'];
    for(var i=0;i<req.length;i++){
      if(!val(req[i])) return fail('Please fill in all fields marked *.',form.elements[req[i]]);
    }
    if(/\(type\)$/.test(val('dept'))&&!val('dept_o')) return fail('Please type your department.',form.elements.dept_o);
    if(/\(type\)$/.test(val('degree'))&&!val('degree_o')) return fail('Please type your degree.',form.elements.degree_o);
    if(/\(type\)$/.test(val('domain'))&&!val('domain_o')) return fail('Please type your project domain.',form.elements.domain_o);
    var phone=val('phone').replace(/[\s\-]/g,'').replace(/^(\+91|91|0)(?=\d{10}$)/,'');
    if(!/^[6-9]\d{9}$/.test(phone)) return fail('Please enter a valid 10-digit Indian mobile number.',form.elements.phone);
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(val('email'))) return fail('Please enter a valid email address.',form.elements.email);
    if(!form.elements.consent.checked) return fail('Please tick the consent box to continue.',form.elements.consent);

    var lines=[
      '*New Project Enquiry – Thiranex Projects*','',
      '*Name:* '+val('name'),
      '*Phone:* '+phone,
      '*Email:* '+val('email'),
      '*College:* '+val('college'),
      '*Year:* '+val('year'),
      '*Department:* '+pick('dept'),
      '*Degree:* '+pick('degree'),
      '*Project Type:* '+val('ptype'),
      '*Domain:* '+pick('domain'),
      '*Project Title:* '+(val('title')||'Not decided'),
      '*Abstract / Requirements:* '+val('abstract'),
      '*Expected Completion:* '+(val('date')||'Not specified'),'',
      'Consent to be contacted: Yes',
      'Source: thiranex.org/final-year-projects.html'
    ];
    var url='https://wa.me/'+WA+'?text='+encodeURIComponent(lines.join('\n'));
    var go=function(){ window.location.href=url; };
    if(!SHEET_URL){ go(); return; }
    var data=new URLSearchParams({
      name:val('name'),phone:phone,email:val('email'),college:val('college'),year:val('year'),
      department:pick('dept'),degree:pick('degree'),projectType:val('ptype'),domain:pick('domain'),
      title:val('title'),abstract:val('abstract'),date:val('date'),consent:'Yes',
      page:location.href
    });
    var btn=form.querySelector('button[type=submit]'); btn.disabled=true;
    var done=false; function once(){ if(!done){ done=true; go(); } }
    setTimeout(once,2500); // never block the WhatsApp redirect
    try{ fetch(SHEET_URL,{method:'POST',mode:'no-cors',body:data,keepalive:true}).then(once,once); }catch(x){ once(); }
  });

  // reveal helpers not needed; keep page static for crawlers
})();
