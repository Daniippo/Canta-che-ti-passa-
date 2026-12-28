'use strict';
const AV=[['🦁','Leone Stonato'],['🦄','Unicorno Urlante'],['🐸','Rana Rock'],['🐼','Panda Pop'],['🐙','Polpo DJ'],['🦊','Volpe Vocalist'],['🐧','Pinguino Lirico'],['🐵','Scimmia Rap'],['🦖','T-Rex Trap'],['🐷','Porcellino Soul'],['🦉','Gufo Melodico'],['🐝','Ape Acuta']];
const KEY='cantaparola',app=document.getElementById('app');
let S={screen:'count',players:[],used:[],word:null,round:0};
try {
  const d=JSON.parse(localStorage.getItem(KEY));
  if(d && ['count','names','word','score','end'].includes(d.screen)
    && Array.isArray(d.players) && d.players.length<=10
    && d.players.every(p=>p && typeof p.name==='string' && Number.isInteger(p.av) && p.av>=0 && p.av<AV.length && Number.isInteger(p.pts) && p.pts>=0)
    && Array.isArray(d.used) && d.used.every(i=>Number.isInteger(i)&&i>=0&&i<WORDS.length)
    && (d.screen==='count'||d.players.length>0)
    && (!['word','score','end'].includes(d.screen)||(Number.isInteger(d.word)&&d.word>=0&&d.word<WORDS.length))) {
    S={...S,...d,used:[...new Set(d.used)],round:Number.isInteger(d.round)?d.round:Math.max(1,d.used.length)};
  }
} catch(e){}
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const btn=(a,t,c='big primary',extra='')=>`<button type="button" class="${c}" data-a="${a}" ${extra}>${t}</button>`;
const who=p=>`<span class="who">${esc(p.name)}<small>${AV[p.av][1]}</small></span>`;
const rules=`<details class="rules"><summary>Come si gioca?</summary><ul>
<li>Estrai una parola in italiano e inglese.</li>
<li>Prendi il microfono e canta un passaggio che contiene esattamente una delle due parole.</li>
<li><strong>+1</strong> se la parola è esatta. <strong>−1</strong> se prendi il microfono ma sbagli o non ti viene in mente una canzone.</li>
<li>Se non prendi il microfono, i tuoi punti restano invariati. Il totale non scende sotto zero.</li>
<li>Se sbagli, gli altri possono provare con la stessa parola. Il gruppo decide se la risposta è valida.</li>
<li>Vince chi ha più punti quando si conclude la partita. Non importa se sei stonato!</li></ul></details>`;
function draw(){
 const s=S.screen;let h='';
 if(s==='count')h=`<div class="brand"><img src="./microfono.svg" alt="Microfono verde all’uncinetto"><h1>Canta <span>che ti passa!</span></h1><p class="tagline">Una parola, mille canzoni!</p></div><div class="meta"><span>1–10 giocatori</span><span>3–100 anni</span><span>${WORDS.length} parole bilingui</span></div><h2>Quanti giocatori?</h2><div class="grid">${Array.from({length:10},(_,i)=>btn('n'+(i+1),i+1,'')).join('')}</div>${rules}<p class="footer">Gioca insieme sullo stesso telefono.</p>`;
 if(s==='names')h=`<p class="step">Preparazione della partita</p><h2>Chi gioca?</h2><p>Tocca un avatar per cambiarlo.</p>${S.players.map((p,i)=>`<div class="row">${btn('a'+i,AV[p.av][0],'av','aria-label="Cambia avatar del giocatore '+(i+1)+'"')}<div class="who"><input aria-label="Nome giocatore ${i+1}" data-i="${i}" maxlength="18" placeholder="Giocatore ${i+1}" value="${esc(p.name)}"><small>${AV[p.av][1]}</small></div></div>`).join('')}${btn('go','Inizia a giocare')}${btn('new','Indietro','big secondary')}`;
 if(s==='word'){
   const w=WORDS[S.word];
   h=`<div class="playhead"><strong>Canta che ti passa!</strong><span>Parola ${S.round}</span></div><div class="stage" aria-live="polite" style="--n:${Math.max(5,w[0].length,w[1].length)}"><div class="lang">ITALIANO</div><div class="word">${esc(w[0].toUpperCase())}</div><div class="divider"></div><div class="lang">ENGLISH</div><div class="word en" lang="en">${esc(w[1].toUpperCase())}</div></div><div class="mini">${btn('next','Cambia parola','')}${btn('score','Assegna i punti','primary')}</div>`;
 }
 if(s==='score'||s==='end'){
   const end=s==='end',list=S.players.map((p,i)=>({...p,i}));
   if(end)list.sort((a,b)=>b.pts-a.pts);
   const top=Math.max(...list.map(p=>p.pts));
   const w=WORDS[S.word];
   h=`<h2>${end?'Classifica finale':'Chi ha cantato?'}</h2>${end?'':`<div class="score-word">${esc(w[0].toUpperCase())} / ${esc(w[1].toUpperCase())}</div><p class="score-hint">+1 risposta esatta · −1 tentativo fallito<br>Nessun pulsante per chi non canta.</p>`}
   ${list.map(p=>`<div class="row ${end&&p.pts===top?'winner':''}"><span class="av">${end&&p.pts===top?'🏆':AV[p.av][0]}</span>${who(p)}${end?'':btn('m'+p.i,'−1','minus','aria-label="Togli un punto a '+esc(p.name)+'" '+(p.pts===0?'disabled':''))}<span class="pts" aria-label="${p.pts} punti">${p.pts}</span>${end?'':btn('p'+p.i,'+1','plus','aria-label="Aggiungi un punto a '+esc(p.name)+'"')}</div>`).join('')}`;
   h+=end?btn('again','Rivincita')+btn('new','Nuovi giocatori','big secondary'):btn('word','Riprova con la stessa parola','big')+btn('next','Prossima parola')+btn('end','Termina la partita','big secondary');
 }
 app.className=s==='word'?'play':'';
 app.innerHTML=h;
}
function next(){
 if(S.used.length>=WORDS.length)S.used=[];
 const free=WORDS.map((_,i)=>i).filter(i=>!S.used.includes(i));
 S.word=free[Math.floor(Math.random()*free.length)];S.used.push(S.word);S.screen='word';S.round++;
}
app.addEventListener('input',e=>{
 const i=e.target.dataset.i;if(i===undefined||!S.players[i])return;
 S.players[i].name=e.target.value;save();
});
app.addEventListener('click',e=>{
 const b=e.target.closest('button[data-a]');if(!b||b.disabled)return;
 const a=b.dataset.a,n=+a.slice(1);
 if(/^n\d+$/.test(a)&&n>=1&&n<=10){S.players=Array.from({length:n},(_,i)=>({name:'',av:i,pts:0}));S.screen='names';S.round=0}
 else if(/^a\d+$/.test(a)){const p=S.players[n];const taken=S.players.map(x=>x.av);do p.av=(p.av+1)%AV.length;while(taken.includes(p.av))}
 else if(/^p\d+$/.test(a))S.players[n].pts++;
 else if(/^m\d+$/.test(a))S.players[n].pts=Math.max(0,S.players[n].pts-1);
 else if(a==='go'){S.players.forEach((p,i)=>p.name=p.name.trim()||'Giocatore '+(i+1));next()}
 else if(a==='next')next();
 else if(['score','end','word'].includes(a))S.screen=a;
 else if(a==='again'){S.players.forEach(p=>p.pts=0);S.round=0;next()}
 else if(a==='new'){S={screen:'count',players:[],used:S.used,word:null,round:0}}
 else return;
 save();draw();
 if(!/^[pma]\d+$/.test(a))window.scrollTo(0,0);
 else if(!/^a\d+$/.test(a)){const newButton=app.querySelector(`button[data-a="${a}"]`);if(newButton&&!newButton.disabled)newButton.focus({preventScroll:true});}
});
draw();
