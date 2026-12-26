const nav=document.querySelector('nav'),L=[...nav.children],S=[...document.querySelectorAll('section')];let t,cur='about';
function mark(){let id='about';S.forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.4)id=s.id});
if(innerHeight+scrollY>=document.body.scrollHeight-4)id='contact';cur=id;paint()}
function paint(){const idle=nav.classList.contains('idle');L.forEach(a=>{const x=a.dataset.s==='experience';if(x)a.hidden=!(idle&&cur==='experience');
a.classList.toggle('on',a.dataset.s===(cur==='experience'&&!idle?'about':cur))})}
function wake(){nav.classList.remove('idle');paint();clearTimeout(t);t=setTimeout(()=>{if(nav.matches(':hover')||nav.querySelector(':focus-visible'))return wake();nav.classList.add('idle');paint()},2500)}
['mousemove','touchstart','keydown','focusin'].forEach(e=>addEventListener(e,wake,{passive:true}));
addEventListener('scroll',()=>{mark();wake()},{passive:true});mark();wake();
const d=document.querySelector('dialog');document.querySelectorAll('.card').forEach(b=>b.onclick=()=>{d.querySelector('img').src=b.querySelector('img').src;d.querySelector('h3').textContent=b.dataset.t;d.showModal()});
document.querySelector('form.box').onsubmit=e=>{e.preventDefault();const v=i=>document.getElementById(i).value;
location.href='mailto:kykaikylo11@gmail.com?subject='+encodeURIComponent('Project idea from '+v('n'))+'&body='+encodeURIComponent(v('m')+'\n\n'+v('n')+' ('+v('g')+')');
document.getElementById('st').textContent='Opening your email app. If nothing opens, email kykaikylo11@gmail.com.'};
