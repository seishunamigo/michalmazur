// Understanding Video Games page: story cards, the stage map and the pitch exercise.
// The story cards work as on the PhD page (co-mix.js); here a gamepad marks progress.
{
const $=i=>document.getElementById(i),row=$('cs-row'),cards=[...row.children],stops=[...document.querySelectorAll('.cs-stops button')];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const at=i=>cards[i].offsetLeft-(row.clientWidth-cards[i].offsetWidth)/2;
let now=-1;
const go=i=>{i=Math.max(0,Math.min(cards.length-1,i));row.scrollTo({left:at(i),behavior:calm?'auto':'smooth'})};
function draw(){
  const span=at(cards.length-1)-at(0),t=span?Math.max(0,Math.min(1,(row.scrollLeft-at(0))/span)):0;
  $('cs-train').style.left=t*100+'%';
  const i=Math.round(t*(cards.length-1));
  if(i===now)return;
  now=i;cards[i].classList.add('on');
  stops.forEach((s,n)=>{s.classList.toggle('past',n<i);n===i?s.setAttribute('aria-current','step'):s.removeAttribute('aria-current')});
  $('cs-prev').disabled=i===0;$('cs-next').disabled=i===cards.length-1;
  if(i)$('cs-hint').classList.add('off');
}
row.addEventListener('scroll',()=>requestAnimationFrame(draw),{passive:true});
addEventListener('resize',()=>{const i=now;row.scrollLeft=at(i);draw()});
stops.forEach((s,i)=>s.onclick=()=>go(i));
$('cs-prev').onclick=()=>go(now-1);$('cs-next').onclick=()=>go(now+1);
addEventListener('keydown',e=>{const r=row.getBoundingClientRect();if(r.bottom<120||r.top>innerHeight-120||e.target.closest('input,textarea,select,dialog,[role=dialog],[role=tablist]'))return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(now+(e.key==='ArrowRight'?1:-1))}});
// Mouse: grab the card and pull it, as with a finger.
let from=null;
row.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0&&!e.target.closest('button,a'))from={x:e.clientX,s:row.scrollLeft,i:now}});
addEventListener('pointermove',e=>{if(!from)return;const d=e.clientX-from.x;if(Math.abs(d)>4)row.classList.add('drag');if(row.classList.contains('drag'))row.scrollLeft=from.s-d});
addEventListener('pointerup',e=>{if(!from)return;const d=e.clientX-from.x,i=from.i;from=null;if(!row.classList.contains('drag'))return;
  const n=Math.abs(d)>60?i-Math.sign(d):i;go(n);setTimeout(()=>row.classList.remove('drag'),calm?0:450)});
// A quiz has one right answer (data-ok). Without it, every answer has its own comment (data-say).
document.querySelectorAll('.cs-quiz').forEach(q=>{const b=[...q.querySelectorAll('button')],out=q.querySelector('.cs-ans');b.forEach((x,i)=>x.onclick=()=>{
  if(q.dataset.ok===undefined){b.forEach(y=>y.className='');x.className='yes';out.textContent=x.dataset.say;return}
  const ok=i==q.dataset.ok;x.className=ok?'yes':'no';out.textContent=ok?q.dataset.yes:q.dataset.no})});
draw();
}
// Stage map: one stage at a time.
{
const map=document.querySelector('.vg-map'),tabs=[...map.querySelectorAll('[role=tab]')],panes=tabs.map(t=>document.getElementById(t.getAttribute('aria-controls')));
const show=i=>tabs.forEach((t,n)=>{t.setAttribute('aria-selected',n===i);t.tabIndex=n===i?0:-1;panes[n].hidden=n!==i});
tabs.forEach((t,i)=>{t.onclick=()=>show(i);t.onkeydown=e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d)return;e.preventDefault();const n=(i+d+tabs.length)%tabs.length;show(n);tabs[n].focus()}});
map.classList.add('js');show(0);
}
// Pitch exercise: four choices fill the card.
{
const box=document.querySelector('.vg-pitch'),rows=[...box.querySelectorAll('.vg-row')],cells=[...box.querySelectorAll('.vg-out dd')],msg=box.querySelector('.vg-msg'),pick=[];
const draw=()=>{cells.forEach((d,i)=>d.textContent=pick[i]||'…');msg.textContent=rows.every((r,i)=>pick[i])?box.dataset.done:box.dataset.empty};
rows.forEach((r,i)=>{const b=[...r.querySelectorAll('button')];b.forEach(x=>x.onclick=()=>{b.forEach(y=>y.setAttribute('aria-pressed',y===x));pick[i]=x.textContent;draw()})});
box.querySelector('.vg-reset').onclick=()=>{pick.length=0;box.querySelectorAll('.vg-row button').forEach(x=>x.setAttribute('aria-pressed','false'));draw()};
draw();
}
// Chapter bar: mark the section in view.
{
const ln=[...document.querySelectorAll('nav.cm-ch a')];const mark=()=>{let c=null;ln.forEach(a=>{if(document.querySelector(a.hash).getBoundingClientRect().top<190)c=a});ln.forEach(a=>a.classList.toggle('cm-on',a===c))};addEventListener('scroll',mark,{passive:true});mark();
}
