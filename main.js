// Programmcode: erstellt mit Claude (Anthropic), Dezember 2026; Inhalte und Zahlen: Projektteam
const pages=[...document.querySelectorAll('.page')],links=[...document.querySelectorAll('#menu a')];
const charts={};
function show(){
  let id=location.hash.slice(1)||'start';
  if(!document.getElementById(id))return;
  const tgt=document.getElementById(id);
  const page=tgt.classList.contains('page')?tgt:tgt.closest('.page');
  pages.forEach(p=>p.classList.toggle('on',p===page));
  links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+page.id));
  document.getElementById('menu').classList.remove('open');
  if(page===tgt)window.scrollTo(0,0);else tgt.scrollIntoView();
  initCharts(page.id);
}
addEventListener('hashchange',show);
document.getElementById('burger').onclick=()=>document.getElementById('menu').classList.toggle('open');

const G='#1f5c45',L='#c8e64a',D='#0f3d2e';
const land=[['Nordrhein-Westfalen',208,786,'4,4'],['Bayern',130,427,'3,2'],['Baden-Württemberg',140,401,'3,6'],['Niedersachsen',104,283,'3,5'],['Hessen',55,176,'2,8'],['Berlin',20,109,'3,0'],['Rheinland-Pfalz',30,104,'2,5'],['Hamburg',20,95,'5,1'],['Schleswig-Holstein',28,85,'2,9'],['Sachsen',15,46,'1,1'],['Thüringen',12,32,'1,5'],['Sachsen-Anhalt',9,30,'1,4'],['Saarland',10,26,'2,6'],['Bremen',10,22,'3,1'],['Brandenburg',5,17,'0,7'],['Mecklenburg-Vorpommern',3,16,'1,0']];
const opt={responsive:true,maintainAspectRatio:false};
function initCharts(id){
  if(charts[id]||typeof Chart==='undefined')return;
  if(id==='markt'){
    charts[id]=1;
    new Chart('cTime',{type:'line',data:{labels:['Feb. 2023','Jan. 2025','Feb. 2025','Feb. 2026','Nov. 2026'],datasets:[
      {label:'Courts',data:[130,755,758,1358,2708],borderColor:G,backgroundColor:G,tension:.25},
      {label:'Standorte',data:[41,null,254,419,757],borderColor:L,backgroundColor:L,tension:.25,spanGaps:true}]},options:opt});
  }
  if(id==='bau'){
    charts[id]=1;
    new Chart('cInv',{type:'doughnut',data:{labels:['Grundstück','2 Courts','Kassenhaus, Fundament, Beleuchtung'],datasets:[{data:[245000,60000,25000],backgroundColor:[D,G,L]}]},options:{...opt,plugins:{legend:{position:'right'}}}});
    const m=[...Array(19).keys()];
    new Chart('cPay',{type:'line',data:{labels:m.map(x=>x+' Mon.'),datasets:[
      {label:'Kumuliertes Ergebnis (€)',data:m.map(x=>Math.round(21985.2*x*100)/100),borderColor:G,backgroundColor:G},
      {label:'Investition 330.000 €',data:m.map(()=>330000),borderColor:'#b5483a',borderDash:[6,4],pointRadius:0}]},options:opt});
  }
}

const Q=[
 {q:'Wo und wann wurde Padel erfunden?',o:['Madrid, 1950','Acapulco (Mexiko), 1969','Buenos Aires, 1985','Stockholm, 1999'],a:1,f:'Enrique Corcuera erfand Padel 1969 in Acapulco, weil sein Grundstück für einen Tennisplatz zu klein war.'},
 {q:'Wie viele Padel-Courts gab es laut unserer Verlaufsgrafik Anfang 2023 in Deutschland?',o:['ca. 130','ca. 800','ca. 1.500','ca. 2.700'],a:0,f:'Im Feb. 2023 waren es 130 Courts an 41 Standorten, im Nov. 2026 bereits 2.708.'},
 {q:'Welches Bundesland hat laut Padel Compass die meisten Padel-Courts?',o:['Bayern','Berlin','Nordrhein-Westfalen','Sachsen'],a:2,f:'NRW führt mit 786 Courts in 208 Anlagen, vor Bayern (427) und Baden-Württemberg (401).'},
 {q:'Welche Marktlücke haben wir entdeckt?',o:['Padel-Anlagen in der Region Berlin','Padel in den Alpen','Padel nur für Kinder','Padel-Schlägerproduktion'],a:0,f:'Die Karte „Nächster Court“ zeigt Lücken im Nordosten. Wir sehen Potenzial rund um Berlin.'},
 {q:'Wie lange dauert in unserer Rechnung die Amortisation der 330.000 €?',o:['ca. 6 Monate','ca. 1,24 Jahre (451 Tage)','ca. 5 Jahre','ca. 10 Jahre'],a:1,f:'330.000 € ÷ 732,84 € pro Tag = 451 Tage, das sind 1,24 Jahre. Weitere Betriebskosten sind dabei noch nicht eingerechnet.'}];
let i=0,s=0;const box=document.getElementById('quizbox');
function ask(){
  if(i>=Q.length){const t=['Noch Luft nach oben: Schau dir die Seiten noch einmal an.','Solide Grundlage, ein paar Details fehlen noch.','Sehr gut! Du kennst das Projekt fast vollständig.','Ausgezeichnet! Du bist Padel-Experte.'];
    box.innerHTML=`<h3>Ergebnis: ${s} von ${Q.length} Punkten</h3><p>${t[s<=1?0:s<=3?1:s==4?2:3]}</p><button class="next" id="rs">Quiz neu starten</button>`;
    document.getElementById('rs').onclick=()=>{i=0;s=0;ask()};return;}
  const c=Q[i];
  box.innerHTML=`<div class="bar"><i style="width:${i/Q.length*100}%"></i></div><p class="note">Frage ${i+1} von ${Q.length}</p><h3>${c.q}</h3>`+c.o.map((x,k)=>`<button class="opt" data-k="${k}">${x}</button>`).join('')+'<div class="fb" id="fb"></div>';
  box.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{
    const k=+b.dataset.k;box.querySelectorAll('.opt').forEach(x=>x.disabled=true);
    box.querySelectorAll('.opt')[c.a].classList.add('ok');if(k===c.a)s++;else b.classList.add('no');
    document.getElementById('fb').innerHTML=(k===c.a?'Richtig! ':'Leider falsch. ')+c.f+'<br><br><button class="next" id="nx">'+(i===Q.length-1?'Ergebnis anzeigen':'Weiter')+'</button>';
    document.getElementById('nx').onclick=()=>{i++;ask()};});
}
ask();show();

document.querySelectorAll('.kpis,.tiles').forEach(box=>{
  const panel=box.nextElementSibling;if(!panel||!panel.classList.contains('panel'))return;
  const tiles=[...box.querySelectorAll('.tile')];
  const pick=t=>{const was=t.classList.contains('on');tiles.forEach(x=>x.classList.remove('on'));
    if(was){panel.classList.remove('full');panel.textContent='Kachel anklicken für mehr Infos.';return;}
    t.classList.add('on');panel.classList.add('full');
    panel.innerHTML='<b>'+t.querySelector('b').textContent+'</b> – '+t.querySelector('.info').innerHTML;};
  tiles.forEach(t=>{t.onclick=()=>pick(t);t.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(t);}};});
});

(function(){const r=document.getElementById('reveal');if(!r)return;
 const inp=r.querySelector('input'),cv=r.querySelector('.cover'),kn=r.querySelector('.knob');
 const set=()=>{const v=+inp.value;cv.style.clipPath='inset(0 0 0 '+v+'%)';kn.style.left=v+'%';kn.style.transform='translateX(-'+v+'%)';};
 inp.addEventListener('input',set);set();})();

(function(){
 const box=document.getElementById('bars');if(!box)return;
 const f36={'Nordrhein-Westfalen':4316,'Bayern':3170,'Baden-Württemberg':2691,'Niedersachsen':1915,'Hessen':1503,'Berlin':882,'Rheinland-Pfalz':988,'Hamburg':446,'Schleswig-Holstein':708,'Sachsen':967,'Thüringen':503,'Sachsen-Anhalt':511,'Saarland':242,'Bremen':169,'Brandenburg':612,'Mecklenburg-Vorpommern':377};
 const data=land.map(r=>({n:r[0],a:r[1],c:r[2],d:parseFloat(r[3].replace(',','.')),ds:r[3],f:f36[r[0]]}));
 let mode='c',sel=null;const info=document.getElementById('barinfo');
 function draw(){
  const k=mode,max=Math.max(...data.map(x=>x[k]));
  box.innerHTML=[...data].sort((p,q)=>q[k]-p[k]).map(x=>{
   const v=mode==='c'?x.c.toLocaleString('de-DE')+' Courts':mode==='f'?x.f.toLocaleString('de-DE')+' Courts':x.ds+' je 100 Tsd.';
   return `<div class="row${sel===x.n?' on':''}" data-n="${x.n}" tabindex="0"><span class="nm">${x.n}</span><span class="tr">${mode==='f'?`<span class="fl2" style="width:${x.f/max*100}%"></span><span class="fl" style="width:${x.c/max*100}%"></span>`:`<span class="fl${x.d<3.2?' lo':''}" style="display:block;width:${x[k]/max*100}%"></span>`}</span><span class="vl">${v}</span></div>`;}).join('');
  box.querySelectorAll('.row').forEach(r=>{const go=()=>{sel=r.dataset.n;const x=data.find(y=>y.n===sel);
    info.classList.add('full');info.innerHTML=`<b>${x.n}</b>: ${x.c} Courts in ${x.a} Anlagen, ${x.ds} Courts je 100.000 Einwohner, im Schnitt ${(x.c/x.a).toFixed(1).replace('.',',')} Courts je Anlage. Szenario 2036: ${x.f.toLocaleString('de-DE')} Courts.`;draw();};
    r.onclick=go;r.onkeydown=e=>{if(e.key==='Enter')go();};});
 }
 document.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.seg button').forEach(x=>x.classList.remove('on'));b.classList.add('on');mode=b.dataset.m;draw();});
 draw();
})();
(function(){
 const s=document.getElementById('scratch');if(!s)return;
 const cv=s.querySelector('canvas'),ctx=cv.getContext('2d'),rk=s.querySelector('.racket');let n=0,t=null;
 function paint(){const r=s.getBoundingClientRect();if(!r.width)return;cv.width=r.width;cv.height=r.height;
  ctx.globalCompositeOperation='source-over';ctx.fillStyle='#0f3d2e';ctx.fillRect(0,0,cv.width,cv.height);
  ctx.strokeStyle='#ffffff22';ctx.lineWidth=2;ctx.strokeRect(14,14,cv.width-28,cv.height-28);ctx.beginPath();ctx.moveTo(cv.width/2,14);ctx.lineTo(cv.width/2,cv.height-14);ctx.stroke();
  ctx.fillStyle='#c8e64a';ctx.font='600 20px "Source Sans 3",sans-serif';ctx.textAlign='center';ctx.fillText('Mit dem Schläger freirubbeln',cv.width/2,cv.height/2+7);}
 function check(){const d=ctx.getImageData(0,0,cv.width,cv.height).data;let c=0,tot=0;for(let i=3;i<d.length;i+=64){tot++;if(d[i]<20)c++;}if(c/tot>.55)s.classList.add('done');}
 function move(e){const r=s.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  rk.style.transform=`translate(${x-35}px,${y-48}px)`;
  if(e.pointerType==='mouse'&&e.buttons===0&&false)return;
  ctx.globalCompositeOperation='destination-out';ctx.beginPath();ctx.arc(x,y,34,0,7);ctx.fill();
  if(++n%6===0){clearTimeout(t);t=setTimeout(check,150);}}
 s.addEventListener('pointerenter',()=>s.classList.add('hov'));
 s.addEventListener('pointerleave',()=>s.classList.remove('hov'));
 s.addEventListener('pointermove',move);
 s.addEventListener('pointerdown',e=>{s.classList.add('hov');move(e);});
 s.querySelector('.skip').onclick=()=>s.classList.add('done');
 addEventListener('resize',()=>{if(!s.classList.contains('done'))paint();});
 new MutationObserver(paint).observe(document.getElementById('liga'),{attributes:true,attributeFilter:['class']});
 paint();
})();

(function(){
 const r=document.getElementById('fRange');if(!r)return;
 const dots=document.getElementById('fDots');dots.innerHTML='<i></i>'.repeat(200);const di=[...dots.children];
 const A=2655,B=20000,fmt=n=>n.toLocaleString('de-DE');
 function upd(){const y=+r.value,t=(y-2026)/10;let c=Math.round(A*Math.pow(B/A,t));
  if(y===2026)c=A;else if(y===2036)c=B;else c=Math.round(c/10)*10;
  document.getElementById('fYear').textContent=y===2026?'2026 (heute)':y;
  document.getElementById('fCourts').textContent=fmt(c);
  document.getElementById('fFoot').textContent=fmt(Math.round(c*200/7140));
  document.getElementById('fPer').textContent=fmt(Math.round(83.6e6/c/100)*100);
  const on=Math.round(c/100);di.forEach((d,i)=>d.classList.toggle('on',i<on));}
 r.addEventListener('input',upd);upd();
})();
