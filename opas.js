'use strict';
document.documentElement.classList.add('js');
const byId=id=>document.getElementById(id);
const menu=byId('menu'), nav=byId('nav');
menu.hidden=false;
function toggle(open){
 nav.classList.toggle('show',open);
 menu.setAttribute('aria-expanded',String(open));
}
menu.onclick=()=>toggle(!nav.classList.contains('show'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('show')){toggle(false);menu.focus();}});
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))toggle(false)});
if(byId('calc')){
 const first=byId('osa1'),second=byId('osa2');
 for(const s of [first,second]){
  const label=document.createElement('span');
  label.className='selection';label.id=s.id+'-name';
  s.after(label);s.setAttribute('aria-describedby',label.id);
 }
 first.selectedIndex=0;second.selectedIndex=1;
 const money=n=>new Intl.NumberFormat('fi-FI').format(n)+' €';
 function refresh(){
  for(const [a,b] of [[first,second],[second,first]]){
   byId(a.id+'-name').textContent=a.selectedOptions[0].textContent;
   for(const option of a.options)option.disabled=parseInt(option.value)===parseInt(b.value);
  }
  if(parseInt(first.value)===parseInt(second.value)){byId('sum').textContent='Valitse kaksi eri tutkinnon osaa.';return;}
  const a=Number(first.selectedOptions[0].dataset.price), b=Number(second.selectedOptions[0].dataset.price);
  byId('sum').innerHTML='Arvio yhteensä<b>'+money(1580+a+b+60)+'</b>1 580 € + '+money(a)+' + '+money(b)+' + 60 €';
 }
 for(const s of [first,second])s.addEventListener('change',refresh);
 refresh();byId('calc').hidden=false;
 const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Helsinki',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
 const cards=[...document.querySelectorAll('[data-from]')];
 for(const c of cards){
   const {from,until}=c.dataset,status=c.querySelector('.status');
   const open=today>=from&&today<until;
   status.textContent=open?'Haku käynnissä':today<from?'Haku tulossa':today===until?'Tarkista päättymisaika tänään':'Haku päättynyt';
   status.classList.toggle('live',open);
 }
 const next=cards.slice(0,2).find(c=>c.dataset.until>=today);
 byId('range').textContent=next?'Haku '+next.querySelector('dd').textContent:'';
 if(next)byId('next').textContent=next.dataset.start;
 else {byId('next').textContent='Katso Tavastiasta';byId('next').previousElementSibling.textContent='Uudet aloitukset';}
 const input=byId('search'),clear=byId('clear'), all=[...document.querySelectorAll('#ukk details')];
 const norm=s=>s.toLocaleLowerCase('fi').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[-–]/g,' ');
 function filter(){
   const words=norm(input.value.trim()).split(/\s+/).filter(Boolean);
   let count=0;
   for(const el of all){
     let text=norm(el.textContent)+(el===all[2]?' ika ikaraja':el===all[0]?' liikenneopettajakoulutus liikenneopettajaksi autokouluopettaja autokoulun opettajaksi':'');
     el.hidden=!words.every(word=>text.includes(word));
     if(!el.hidden) count++;
   }
   byId('count').textContent=count?count+' / '+all.length+' kysymystä':'Ei osumia. Kokeile lyhyempää hakusanaa.';
   clear.hidden=!words.length;
 }
 byId('filter').hidden=false;input.addEventListener('input',filter);
 clear.onclick=()=>{input.value='';filter();input.focus()};
 filter();
 const anchors=[...nav.querySelectorAll('a')];
 function active(){for(const a of anchors){
   const rect=document.querySelector(a.hash).getBoundingClientRect();
   a.classList.toggle('active',rect.top<=145&&rect.bottom>145);
 }}
 window.addEventListener('scroll',active,{passive:true});active();
}