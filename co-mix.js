// Reading quiz and chapter highlighting on the Co-MIX page.
{
const $=i=>document.getElementById(i);
$('dots').innerHTML=Array.from({length:40},(_,i)=>`<i${i<35?'':' class="cm-n"'}></i>`).join('');
const W={eki:['駅','stacja',['walizka','stacja','plaża'],'Marta wysiadła na niej z pociągu.'],ame:['雨','deszcz',['deszcz','śnieg','kurz'],'Padał od rana, a Marta nie miała parasola.'],'shokudō':['食堂','jadłodajnia',['apteka','szkoła','jadłodajnia'],'Marta usiadła tam przy stoliku i zamówiła zupę.'],neko:['猫','kot',['kelner','kot','pies'],'Spał pod krzesłem, a potem zamruczał.']};
let queue,miss;
const btn=(t,f,c)=>{const b=document.createElement('button');b.type='button';b.textContent=t;if(c)b.className=c;b.onclick=f;$('opts').append(b)};
function ask(){const w=queue[0];$('opts').replaceChildren();
 if(!w){$('q').innerHTML='<b>Cztery nowe słowa, żadnej listy.</b>';$('msg').textContent=miss?'Pomyłki wróciły i za kolejnym razem się udało. Na tym polegał cały program.':'Wszystko za pierwszym razem. Znaczenie podpowiedziała sama historia.';btn('Jeszcze raz',start,'cm-go');return}
 $('q').innerHTML=`Co znaczy <b>${w}</b>?`;
 W[w][2].forEach(o=>btn(o,()=>{const [k,a,,h]=W[w];queue.shift();
  if(o===a){document.querySelectorAll(`ruby[data-w="${w}"] rt`).forEach(r=>r.textContent=a);$('msg').textContent=`Tak: ${w} (${k}) to ${a}.`}
  else{miss++;queue.push(w);$('msg').textContent=`Jeszcze nie. Podpowiedź do „${w}”: ${h} Zapytam o to później.`}
  ask()}))}
function start(){queue=Object.keys(W);miss=0;document.querySelectorAll('#story rt').forEach(r=>r.textContent='');$('msg').textContent='Wybierz odpowiedź. Słowo, które się nie uda, wróci później, tak jak w Co-MIX.';ask()}
start();
const ln=[...document.querySelectorAll("nav.cm-ch a")];const mark=()=>{let c=null;ln.forEach(a=>{if(document.querySelector(a.hash).getBoundingClientRect().top<190)c=a});ln.forEach(a=>a.classList.toggle("cm-on",a===c))};addEventListener("scroll",mark,{passive:true});mark();
}
