document.addEventListener('DOMContentLoaded',()=>{
  const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];

  // Hero slider
  const slides=$$('.slide'),dotsBox=$('#dots');let cur=0,timer;
  slides.forEach((_,i)=>{const b=document.createElement('button');b.setAttribute('aria-label','Slide '+(i+1));b.onclick=()=>{go(i);auto()};dotsBox.appendChild(b)});
  const dots=$$('button',dotsBox);
  function go(n){slides[cur].classList.remove('active');dots[cur].classList.remove('on');cur=(n+slides.length)%slides.length;slides[cur].classList.add('active');dots[cur].classList.add('on')}
  function auto(){clearInterval(timer);timer=setInterval(()=>go(cur+1),6000)}
  $('#next').onclick=()=>{go(cur+1);auto()};$('#prev').onclick=()=>{go(cur-1);auto()};
  go(0);auto();

  // Mobile menu & sticky header
  const menu=$('#menu'),burger=$('#burger');
  burger.onclick=()=>menu.classList.toggle('open');
  $$('a',menu).forEach(a=>a.onclick=()=>menu.classList.remove('open'));
  addEventListener('scroll',()=>$('#header').classList.toggle('scrolled',scrollY>40));

  // Course tabs
  $$('.tab').forEach(t=>t.onclick=()=>{
    $$('.tab').forEach(x=>x.classList.remove('active'));$$('.panel').forEach(p=>p.classList.remove('active'));
    t.classList.add('active');$('#'+t.dataset.tab).classList.add('active')});

  // Reveal + counters
  function count(el){
    const end=+el.dataset.count,suf=el.dataset.suffix||(el.dataset.plus?'+':'');let n=0;const step=Math.max(1,end/60);
    const t=setInterval(()=>{n+=step;if(n>=end){n=end;clearInterval(t)}el.textContent=Math.round(n)+suf},25)}
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){
    e.target.classList.add('show');
    $$('[data-count]',e.target).forEach(count);if(e.target.dataset.count)count(e.target);io.unobserve(e.target)}}),{threshold:.2});
  $$('.reveal,.strip,.stats').forEach(el=>io.observe(el));

  // Gallery lightbox
  const lb=$('#lightbox'),lbImg=$('img',lb);
  $$('.g').forEach(g=>g.onclick=()=>{const im=$('img',g);if(im){lbImg.src=im.src;lb.classList.add('open')}});
  lb.onclick=()=>lb.classList.remove('open');

  // Enquiry form (AJAX to PHP)
  const form=$('#enquiryForm'),st=$('#formStatus');
  form.addEventListener('submit',async e=>{
    e.preventDefault();st.className='status';
    const phone=form.phone.value.trim();
    if(!form.name.value.trim()||!/^[0-9+\- ]{10,15}$/.test(phone)||!form.class.value){st.textContent='Please fill name, a valid phone number and class.';st.classList.add('err');return}
    const btn=$('button[type=submit]',form);btn.disabled=true;btn.textContent='Sending...';
    try{
      const r=await fetch(form.action,{method:'POST',body:new FormData(form)});
      const d=await r.json();
      st.textContent=d.message;st.classList.add(d.success?'ok':'err');
      if(d.success)form.reset();
    }catch(err){st.textContent='Network error. Please call 6374168950.';st.classList.add('err')}
    btn.disabled=false;btn.textContent='Submit Enquiry';
  });

  $('#year').textContent=new Date().getFullYear();
});
