// Reading quiz and chapter highlighting on the Co-MIX page.
{
const $=i=>document.getElementById(i);
$('dots').innerHTML=Array.from({length:40},(_,i)=>`<i${i<35?'':' class="cm-n"'}></i>`).join('');
const L={
pl:{W:{eki:['駅','stacja',['walizka','stacja','plaża'],'Marta wysiadła na niej z pociągu.'],ame:['雨','deszcz',['deszcz','śnieg','kurz'],'Padał od rana, a Marta nie miała parasola.'],'shokudō':['食堂','jadłodajnia',['apteka','szkoła','jadłodajnia'],'Marta usiadła tam przy stoliku i zamówiła zupę.'],neko:['猫','kot',['kelner','kot','pies'],'Spał pod krzesłem, a potem zamruczał.']},
 done:'Cztery nowe słowa, żadnej listy.',missed:'Pomyłki wróciły i za kolejnym razem się udało. Na tym polegał cały program.',clean:'Wszystko za pierwszym razem. Znaczenie podpowiedziała sama historia.',again:'Jeszcze raz',
 ask:w=>`Co znaczy <b>${w}</b>?`,yes:(w,k,a)=>`Tak: ${w} (${k}) to ${a}.`,no:(w,h)=>`Jeszcze nie. Podpowiedź do „${w}”: ${h} Zapytam o to później.`,start:'Wybierz odpowiedź. Słowo, które się nie uda, wróci później, tak jak w Co-MIX.'},
en:{W:{eki:['駅','station',['bag','station','beach'],'Marta got off the train there.'],ame:['雨','rain',['rain','snow','dust'],'It had been falling since morning, and Marta had no umbrella.'],'shokudō':['食堂','restaurant',['pharmacy','school','restaurant'],'Marta sat down at a table there and ordered soup.'],neko:['猫','cat',['waiter','cat','dog'],'It slept under a chair and later purred.']},
 done:'Four new words, and no word list.',missed:'The words you missed came back, and the next time you got them. That was the whole program.',clean:'All correct at the first try. The story itself told you the meaning.',again:'Once more',
 ask:w=>`What does <b>${w}</b> mean?`,yes:(w,k,a)=>`Yes: ${w} (${k}) means ${a}.`,no:(w,h)=>`Not yet. A hint for “${w}”: ${h} I will ask again later.`,start:'Choose an answer. A word you miss will come back later, as it did in Co-MIX.'},
ja:{W:{dworzec:['','駅',['スーツケース','駅','海辺'],'マルタはそこで電車を降りました。'],deszcz:['','雨',['雨','雪','ほこり'],'朝から降っていて、マルタは傘を持っていませんでした。'],'stołówka':['','食堂',['薬局','学校','食堂'],'マルタはそこでテーブルにつき、スープを注文しました。'],kot:['','猫',['ウェイター','猫','犬'],'椅子の下で眠っていて、あとでのどを鳴らしました。']},
 done:'新しい単語が四つ。単語リストは使っていません。',missed:'間違えた単語はもう一度出てきて、次は正解できました。これがCo-MIXの仕組みのすべてです。',clean:'全部1回で正解です。意味は物語そのものが教えてくれました。',again:'もう一度',
 ask:w=>`<b>${w}</b> はどういう意味でしょう？`,yes:(w,k,a)=>`正解です。${w} は「${a}」です。`,no:(w,h)=>`まだです。「${w}」のヒント：${h} あとでもう一度たずねます。`,start:'答えを選んでください。間違えた単語は、Co-MIXと同じように、あとでもう一度出てきます。'}
}[document.documentElement.lang]||{};
const W=L.W;
let queue,miss;
const btn=(t,f,c)=>{const b=document.createElement('button');b.type='button';b.textContent=t;if(c)b.className=c;b.onclick=f;$('opts').append(b)};
function ask(){const w=queue[0];$('opts').replaceChildren();
 if(!w){$('q').innerHTML=`<b>${L.done}</b>`;$('msg').textContent=miss?L.missed:L.clean;btn(L.again,start,'cm-go');return}
 $('q').innerHTML=L.ask(w);
 W[w][2].forEach(o=>btn(o,()=>{const [k,a,,h]=W[w];queue.shift();
  if(o===a){document.querySelectorAll(`ruby[data-w="${w}"] rt`).forEach(r=>r.textContent=a);$('msg').textContent=L.yes(w,k,a)}
  else{miss++;queue.push(w);$('msg').textContent=L.no(w,h)}
  ask()}))}
function start(){queue=Object.keys(W);miss=0;document.querySelectorAll('#story rt').forEach(r=>r.textContent='');$('msg').textContent=L.start;ask()}
start();
const ln=[...document.querySelectorAll("nav.cm-ch a")];const mark=()=>{let c=null;ln.forEach(a=>{if(document.querySelector(a.hash).getBoundingClientRect().top<190)c=a});ln.forEach(a=>a.classList.toggle("cm-on",a===c))};addEventListener("scroll",mark,{passive:true});mark();
}
// Story cards: swipe, drag, arrows and the train that marks progress.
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
addEventListener('keydown',e=>{const r=row.getBoundingClientRect();if(r.bottom<120||r.top>innerHeight-120||e.target.closest('input,textarea,select,dialog,[role=dialog]'))return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(now+(e.key==='ArrowRight'?1:-1))}});
// Mouse: grab the card and pull it, as with a finger.
let from=null;
row.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0&&!e.target.closest('button,a'))from={x:e.clientX,s:row.scrollLeft,i:now}});
addEventListener('pointermove',e=>{if(!from)return;const d=e.clientX-from.x;if(Math.abs(d)>4)row.classList.add('drag');if(row.classList.contains('drag'))row.scrollLeft=from.s-d});
addEventListener('pointerup',e=>{if(!from)return;const d=e.clientX-from.x,i=from.i;from=null;if(!row.classList.contains('drag'))return;
  const n=Math.abs(d)>60?i-Math.sign(d):i;go(n);setTimeout(()=>row.classList.remove('drag'),calm?0:450)});
document.querySelectorAll('.cs-quiz').forEach(q=>{const b=[...q.querySelectorAll('button')];b.forEach((x,i)=>x.onclick=()=>{const ok=i==q.dataset.ok;x.className=ok?'yes':'no';q.querySelector('.cs-ans').textContent=ok?q.dataset.yes:q.dataset.no})});
draw();
}
