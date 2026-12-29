// ŁAMIGŁÓWKI Z KABLAMI w skrzynce przy maszcie (28.12, tata: „4 przykłady, ja wybiorę”).
// Kable.start('A'|'B'|'C'|'D', element, {ok, zle, klik}) → zwraca {zalicz}
(()=>{
const NS='http://www.w3.org/2000/svg', los=(a,b)=>a+Math.floor(Math.random()*(b-a+1)), mies=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=los(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const W=1376,H=768, LY=[216,325,440,554], RY=[218,329,442,550], LX=190, RX=1187;
const KOL=[['#8f2a1c','#d9694f'],['#a07a1a','#e8c25a'],['#1d4f78','#5fa3d6'],['#2f5a2b','#7fb56f'],['#4b4b4b','#9a9a9a'],['#6b3f7a','#b184c4'],['#7a4a22','#c98d55'],['#1c1c1e','#66666c']];
if(!document.getElementById('kableCss')){const s=document.createElement('style');s.id='kableCss';s.textContent=`
.kab{position:relative;width:100%;aspect-ratio:1376/768;background:#07090c;overflow:hidden;border-radius:10px;font-family:Consolas,"Courier New",monospace;user-select:none;touch-action:manipulation}
.kab svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.kab .kl{cursor:pointer}.kab .kl:hover .ob{stroke:#ffd27a;stroke-opacity:.9}
.kab .tab{fill:#14130f;stroke:#6d5a35;stroke-width:2}.kab text{fill:#f0c878;font-weight:700;text-anchor:middle;dominant-baseline:central;pointer-events:none}
.kab .m{fill:#cfc6b2;font-weight:400}.kab .zlyTx{fill:#ff8a6a}.kab .dobTx{fill:#9be08a}
.kab.iskra{animation:kabI .12s 4}@keyframes kabI{0%{filter:none}40%{filter:brightness(2.6) contrast(1.4)}70%{filter:brightness(.3);transform:translate(4px,-3px)}100%{filter:none}}`;document.head.append(s)}
function start(war,host,o={}){
 if(war==='CB'){ let g; const krok2=()=>{g=start('B',host,{...o,krok:'2 z 2 · '})}; g=start('C',host,{...o,ok:krok2,krok:'1 z 2 · '}); return {zalicz:()=>g.zalicz()} } // najpierw napięcie, potem ampery
 if(host.offsetHeight)host.style.minHeight=host.offsetHeight+'px';host.innerHTML='';const d=document.createElement('div');d.className='kab';host.append(d);
 const svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox',`0 0 ${W} ${H}`);d.append(svg);
 const el=(t,a={},r=svg)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);r.append(e);return e};
 const tx=(x,y,t,size=30,cl='',r=svg)=>{const e=el('text',{x,y,'font-size':size,class:cl},r);e.textContent=t;return e};
 el('image',{href:(o.baza||'')+'kadry/skrzynka_zblizenie.jpg',width:W,height:H});
 const defs=el('defs');defs.innerHTML='<filter id="cienK" filterUnits="userSpaceOnUse" x="0" y="0" width="1376" height="768"><feDropShadow dx="6" dy="12" stdDeviation="7" flood-color="#000" flood-opacity=".8"/></filter>';
 const gK=el('g'),gT=el('g'); let koniec=false;
 const klik=()=>o.klik&&o.klik();
 // kabel: czarna guma z kolorem i połyskiem, zwisa pod własnym ciężarem
 function kabel(x1,y1,x2,y2,k,gr=17,r=gK){const g=el('g',{filter:'url(#cienK)'},r),zw=40+Math.abs(x2-x1)*.13,p=`M${x1} ${y1} C${x1+(x2-x1)*.3} ${y1+zw},${x1+(x2-x1)*.7} ${y2+zw},${x2} ${y2}`;
  el('path',{d:p,fill:'none',stroke:'#0a0a0b','stroke-width':gr+5,'stroke-linecap':'round'},g);el('path',{d:p,fill:'none',stroke:KOL[k][0],'stroke-width':gr,'stroke-linecap':'round'},g);
  el('path',{d:p,fill:'none',stroke:KOL[k][1],'stroke-width':gr*.22,'stroke-linecap':'round',transform:`translate(0,${-gr*.24})`,opacity:.65},g);
  for(const[x,y]of[[x1,y1],[x2,y2]]){el('circle',{cx:x,cy:y,r:gr*.95,fill:'#3a2f1c',stroke:'#c79a4a','stroke-width':4},g);el('circle',{cx:x,cy:y,r:gr*.35,fill:'#0b0906'},g)} return g}
 const tabl=(x,y,w,t,size=30,r=gT)=>{const g=el('g',{},r);el('rect',{x:x-w/2,y:y-27,width:w,height:54,rx:5,class:'tab ob'},g);for(const s of[-1,1])el('circle',{cx:x+s*(w/2-9),cy:y,r:3.4,fill:'#7a6a48'},g);const e=tx(x,y,t,size,'',g);return{g,e}};
 const naglowek=t=>{t=(o.krok||'')+t;const g=el('g'),sz=Math.max(940,t.length*15+60);el('rect',{x:W/2-sz/2,y:22,width:sz,height:62,rx:6,class:'tab'},g);tx(W/2,54,t,27,'',g);return g};
 const dol=tx(W/2,H-42,'',27,'m'); const mow=(t,c='m')=>{dol.setAttribute('class',c);dol.textContent=t};
 const iskra=()=>{d.classList.remove('iskra');void d.offsetWidth;d.classList.add('iskra')};
 const dobrze=()=>{if(koniec)return;koniec=true;mow(war==='C'?'NAPIĘCIE SIĘ ZGADZA: 24 V':'PRĄD PŁYNIE DO ANTENY','dobTx');const l=el('circle',{cx:war==='B'?W/2+215:W/2,cy:war==='B'?H-112:H-84,r:17,fill:'#59ff6a'});l.style.filter='drop-shadow(0 0 18px #59ff6a)';setTimeout(()=>o.ok&&o.ok(),o.szybko?50:pokazane?3200:1500)}; let pokazane=false;
 const zle=t=>{iskra();mow(t,'zlyTx');o.zle&&o.zle()};
 const guzik=(x,y,w,t,f)=>{const g=el('g',{class:'kl'});el('rect',{x:x-w/2,y:y-32,width:w,height:64,rx:8,fill:'#4a2413',stroke:'#e8b960','stroke-width':3,class:'ob'},g);tx(x,y,t,28,'',g);g.addEventListener('click',e=>{e.stopPropagation();if(!koniec)f()});return g};
 let zalicz=()=>dobrze();

 if(war==='A'){ // te same wyniki
  naglowek('POŁĄCZ KABLEM ŚRUBY Z TYM SAMYM WYNIKIEM');
  const wy=mies([...Array(60).keys()].map(i=>i+12)).slice(0,4), dz=n=>{const r=los(0,3); if(r===0){const b=los(3,9);return `${n+b} − ${b}`} if(r===1){for(const k of mies([2,3,4,5,6]))if(n%k===0)return `${k} · ${n/k}`} if(r===2){const k=los(2,5);return `${n*k} : ${k}`} const b=los(5,n-4);return `${b} + ${n-b}`},
   dz2=n=>{const r=los(0,2),a=los(2,5),b=los(2,6); if(r===0)return `${a} · ${b} + ${n-a*b>=0?n-a*b:'('+(n-a*b)+')'}`; if(r===1)return `${n*2} · 50%`; return `(${n+b} − ${b}) · 1`};
  const le=wy.map(n=>({n,t:dz(n)})), pr=mies(wy).map(n=>{let t;do t=dz2(n);while(/· 1$/.test(t)&&Math.random()<.9);return{n,t}});
  let wL=-1;const pol=[null,null,null,null],kab=[null,null,null,null];const ring=el('circle',{r:43,fill:'none',stroke:'#ffd27a','stroke-width':5,opacity:0});
  const lacz=(i,j)=>{pol.forEach((q,k)=>{if(q===j||k===i){pol[k]=null;if(kab[k]){kab[k].remove();kab[k]=null}}});pol[i]=j;kab[i]=kabel(LX,LY[i],RX,RY[j],i);klik();
   if(pol.every(q=>q!==null)){const b=pol.filter((j,i)=>le[i].n!==pr[j].n).length; if(!b)dobrze(); else setTimeout(()=>{if(koniec)return;pol.forEach((q,k)=>{if(q!==null&&le[k].n!==pr[q].n){kab[k].remove();kab[k]=null;pol[k]=null}});zle('ISKRA! Złe kable odpadły. Policz jeszcze raz.')},500)} else mow('')};
  le.forEach((a,i)=>{const g=el('g',{class:'kl'});el('circle',{cx:LX,cy:LY[i],r:44,fill:'transparent',class:'ob','stroke-width':4,stroke:'transparent'},g);tabl(LX+165,LY[i],215,a.t,30,g);g.addEventListener('click',e=>{e.stopPropagation();if(koniec)return;wL=i;ring.setAttribute('cx',LX);ring.setAttribute('cy',LY[i]);ring.setAttribute('opacity',1);klik();mow('Teraz kliknij śrubę po prawej.')})});
  pr.forEach((a,j)=>{const g=el('g',{class:'kl'});el('circle',{cx:RX,cy:RY[j],r:44,fill:'transparent',class:'ob','stroke-width':4,stroke:'transparent'},g);tabl(RX-175,RY[j],235,a.t,30,g);g.addEventListener('click',e=>{e.stopPropagation();if(koniec)return;if(wL<0){mow('Najpierw kliknij śrubę po lewej.');return}ring.setAttribute('opacity',0);lacz(wL,j);wL=-1})});
  mow('Kliknij śrubę po lewej, potem po prawej.');
  zalicz=()=>{if(koniec)return;le.forEach((a,i)=>{const j=pr.findIndex(b=>b.n===a.n);if(kab[i])kab[i].remove();kab[i]=kabel(LX,LY[i],RX,RY[j],i)});dobrze()};
 }
 if(war==='B'){ // suma prądu
  const w=mies([3,4,5,6,7,8,9,11,12,13,14,16,17]).slice(0,8), roz=mies([...w.keys()]).slice(0,los(3,4)), cel=roz.reduce((s,i)=>s+w[i],0), na=Array(8).fill(false);
  naglowek(`ANTENA POTRZEBUJE DOKŁADNIE ${cel} A. WŁĄCZ DOBRE BEZPIECZNIKI`);
  kabel(LX,LY[1],350,250,0,17);kabel(1026,250,RX,RY[1],0,17);
  const rys=[];w.forEach((n,i)=>{const x=430+(i%4)*172,y=225+Math.floor(i/4)*210,g=el('g',{class:'kl'});el('rect',{x:x-66,y:y-80,width:132,height:178,rx:10,fill:'#191713',stroke:'#6d5a35','stroke-width':3,class:'ob'},g);
   el('rect',{x:x-13,y:y-62,width:26,height:88,rx:6,fill:'#050505'},g);const dz=el('g',{},g);el('rect',{x:x-28,y:-17,width:56,height:34,rx:6,fill:'#8c3a1f',stroke:'#e08a5a','stroke-width':2},dz);const l=el('circle',{cx:x+46,cy:y-60,r:8,fill:'#2b0c08'},g);tx(x,y+66,n+' A',30,'',g);
   const u=()=>{dz.setAttribute('transform',`translate(0,${na[i]?y-46:y+12})`);l.setAttribute('fill',na[i]?'#ff9a3c':'#2b0c08')};u();rys.push(u);g.addEventListener('click',e=>{e.stopPropagation();if(koniec)return;na[i]=!na[i];u();klik();mow('Włączonych: '+na.filter(Boolean).length+'. Policz sumę, potem WŁĄCZ PRĄD.')})});
  guzik(W/2,H-112,300,'WŁĄCZ PRĄD',()=>{const s=w.reduce((a,n,i)=>a+(na[i]?n:0),0);if(s===cel)dobrze();else zle(s>cel?'ZA DUŻO! Bezpieczniki strzelają.':'ZA MAŁO. Antena ani drgnie.')});
  mow('Klikaj bezpieczniki. Suma musi się zgadzać co do ampera.');
  zalicz=()=>{if(koniec)return;roz.forEach(i=>na[i]=1);na.forEach((_,i)=>{na[i]=roz.includes(i);rys[i]()});dobrze()};
 }
 if(war==='C'){ // obracanie kabli + napięcie: +, −, ·, : po drodze
  const K=7,R=5,DX=104,DY=104,X0=350,Y0=152,WE=[0,1,3,4]; let droga;
  const rob=()=>{let r=WE[los(0,3)],q=[];let we='L';for(let c=0;c<K;c++){const cel=los(0,4);if(cel===r||c===0&&Math.random()<.35)q.push({r,c,a:we,b:'P'});else{const kier=cel>r?'D':'G',kr=cel>r?1:-1;q.push({r,c,a:'L',b:kier});r+=kr;while(r!==cel){q.push({r,c,a:kier==='D'?'G':'D',b:kier});r+=kr}q.push({r,c,a:kier==='D'?'G':'D',b:'P'})}}return q};
  do droga=rob();while(droga.length<15||droga.length>21);
  const wier0=droga[0].r, wyj=droga[droga.length-1].r, pol=[...Array(R)].map(()=>[...Array(K)].map(()=>({t:los(0,2)?'L':'I',o:los(0,3),op:null})));
  droga.forEach(q=>{const p=pol[q.r][q.c],s=q.a+q.b;p.t=/^(LP|PL|GD|DG)$/.test(s)?'I':'L';p.dr=s});
  const OP={'·':k=>({t:'· '+k,f:x=>x*k}),':':k=>({t:': '+k,f:x=>x/k}),'+':k=>({t:'+ '+k,f:x=>x+k}),'−':k=>({t:'− '+k,f:x=>x-k})}, losOp=z=>OP[z](z==='·'||z===':'?los(2,4):los(2,15));
  let v,ops;for(;;){v=los(3,14);ops=mies(['·','·','+','+','−',':']).map(losOp);let x=v,ok=true;for(const q of ops){x=q.f(x);if(x<2||x>99||x%1){ok=false;break}}if(ok&&x===24)break}
  mies(droga.map((_,i)=>i)).slice(0,ops.length).sort((a,b)=>a-b).forEach((i,n)=>{pol[droga[i].r][droga[i].c].op=ops[n]});
  mies(pol.flat().filter(p=>!p.dr)).slice(0,9).forEach((p,i)=>{p.op=losOp('·+−:'[i%4])}); // 28.12 (tata): 9 działań na zmyłkę obok 6 prawdziwych
  const we=[...Array(R)].map((_,i)=>i===wier0?v:0);we.forEach((x,i)=>{if(!x&&WE.includes(i)){let n;do n=v+los(-6,8);while(n<2||we.includes(n));we[i]=n}});
  naglowek('OBRACAJ KABLE. DO ANTENY MUSI DOJŚĆ RÓWNO 24 V');
  const BOK={I:[['L','P'],['G','D'],['L','P'],['G','D']],L:[['L','G'],['G','P'],['P','D'],['D','L']]}, PRZE={L:'P',P:'L',G:'D',D:'G'}, KR={L:[0,-1],P:[0,1],G:[-1,0],D:[1,0]};
  const krec=p=>{const r=p.dr?BOK[p.t].findIndex(b=>b.includes(p.dr[0])&&b.includes(p.dr[1])):0;return r};
  const gn=[];for(let r=0;r<R;r++)for(let c=0;c<K;c++){const p=pol[r][c],x=X0+c*DX+DX/2,y=Y0+r*DY;const g=el('g',{class:'kl'});el('rect',{x:x-50,y:y-50,width:100,height:100,rx:8,fill:'#0f1114',stroke:'#464339','stroke-width':2,class:'ob'},g);const k=el('g',{},g);k.style.transition='transform .18s';k.style.transformOrigin=`${x}px ${y}px`;
   const dd=p.t==='I'?`M${x-51} ${y}L${x+51} ${y}`:`M${x-51} ${y}Q${x} ${y} ${x} ${y-51}`;for(const[s,w]of[['#050505',26],['#5b3a17',20],['#b98b4a',5]])el('path',{d:dd,fill:'none',stroke:s,'stroke-width':w,class:w===20?'zyl':''},k);
   if(p.op){el('rect',{x:x-33,y:y-20,width:66,height:40,rx:5,fill:'#1b150a',stroke:'#e8b960','stroke-width':2},g);tx(x,y,p.op.t,24,'',g)}
   p.kat=p.o;const u=()=>k.style.transform=`rotate(${p.kat*90}deg)`;u();p.u=u;p.zyl=k.querySelector('.zyl');gn.push(p);
   g.addEventListener('click',e=>{e.stopPropagation();if(koniec)return;p.kat++;p.o=p.kat%4;u();klik();spr()})}
  we.forEach((n,i)=>{if(!n)return;const yy=Y0+i*DY,ti=WE.indexOf(i);tabl(LX+97,yy,112,n+' V',30);el('path',{d:`M${LX} ${LY[ti]}L${LX+40} ${yy}`,stroke:'#5b3a17','stroke-width':14,fill:'none'},gK)});
  {const yy=Y0+wyj*DY;el('path',{d:`M${X0+K*DX+0} ${yy} C1120 ${yy},1120 ${RY[Math.min(3,wyj)]},${RX} ${RY[Math.min(3,wyj)]}`,stroke:'#8f2a1c','stroke-width':17,fill:'none',filter:'url(#cienK)'},gK);tabl(RX+20,RY[Math.min(3,wyj)]-62,140,'ANTENA',26)}
  const lb=x=>String(+(+x).toFixed(1)).replace('-','−').replace('.',',');
  function spr(){gn.forEach(p=>p.zyl.setAttribute('stroke','#5b3a17'));let r=wyj,c=K-1,z='P',l=[],s=0;while(s++<80){if(c<0){const n=we[r];if(!n)break;let x=n;const kr=[n];l.reverse().forEach(p=>{if(p.op){x=p.op.f(x);kr.push(lb(x))}});l.forEach(p=>p.zyl.setAttribute('stroke','#d0832c'));if(x===24)dobrze();else zle(`Doszło ${lb(x)} V, a potrzeba 24 V.  Po drodze: ${kr.slice(-7).join(' → ')}`);return}
    if(r<0||r>=R||c>=K)break;const p=pol[r][c],b=BOK[p.t][p.o];if(!b.includes(z))break;l.push(p);const n=b.find(q=>q!==z);r+=KR[n][0];c+=KR[n][1];z=PRZE[n]} l.forEach(p=>p.zyl.setAttribute('stroke','#8a5a22'));mow('Droga prądu od anteny świeci. Doprowadź ją do dobrego wejścia.')}
  // nie zaczynaj od rozwiązanej
  mow('Kliknij kawałek kabla, żeby go obrócić. Licz po kolei od wejścia do anteny.');
  zalicz=()=>{if(koniec)return;droga.forEach(q=>{const p=pol[q.r][q.c];p.o=p.kat=krec(p);p.u()});gn.forEach(p=>0);spr()};
 }
 if(war==='D'){ // równe obciążenie
  const cel=los(15,24),gr=[0,1,2].map(()=>{const a=los(3,Math.floor(cel/2)-1);return[a,cel-a]});gr[los(0,2)]=(()=>{const a=los(2,5),b=los(3,6);return[a,b,cel-a-b]})();
  const p=mies(gr.flatMap((g,i)=>g.map(n=>({n,ro:i})))),gdzie=p.map(()=>-1);
  naglowek('ROZDZIEL KABLE. KAŻDA ŚRUBA MA NIEŚĆ TYLE SAMO');
  const wx=i=>330+i*(716/(p.length-1)),wy=600,RRY=[RY[0]+20,RY[1]+45,RY[2]+70];let wyb=-1;const kab=p.map(()=>null),lam=[];
  const ring=el('circle',{r:37,fill:'none',stroke:'#ffd27a','stroke-width':5,opacity:0});
  const rys=()=>{p.forEach((q,i)=>{if(kab[i]){kab[i].remove();kab[i]=null}if(gdzie[i]>=0){const k=gdzie[i];kab[i]=kabel(wx(i),wy-62,420+k*268,232,i%8,14)}})};
  [0,1,2].forEach(k=>{const x=420+k*268,g=el('g',{class:'kl'});el('rect',{x:x-92,y:120,width:184,height:104,rx:10,fill:'#191713',stroke:'#6d5a35','stroke-width':3,class:'ob'},g);for(const s of[-52,0,52])el('circle',{cx:x+s,cy:196,r:15,fill:'#3a2f1c',stroke:'#c79a4a','stroke-width':3},g);tx(x-8,150,'ŚRUBA '+(k+1),26,'',g);const l=el('circle',{cx:x+76,cy:150,r:9,fill:'#2b0c08'},g);lam.push(l);
   g.addEventListener('click',e=>{e.stopPropagation();if(koniec)return;if(wyb<0){mow('Najpierw kliknij kabel na dole.');return}gdzie[wyb]=k;wyb=-1;ring.setAttribute('opacity',0);lam.forEach(q=>q.setAttribute('fill','#2b0c08'));rys();klik();
    if(gdzie.every(q=>q>=0)){const s=[0,1,2].map(k=>p.reduce((a,q,i)=>a+(gdzie[i]===k?q.n:0),0));lam.forEach((q,i)=>q.setAttribute('fill',s[i]===cel?'#59ff6a':'#ff4a2a'));if(s.every(q=>q===cel))dobrze();else zle('Nierówno: '+s.join(' A, ')+' A. Przełóż kable.')}else mow('Zostało kabli: '+gdzie.filter(q=>q<0).length)})});
  p.forEach((q,i)=>{const g=el('g',{class:'kl'});el('circle',{cx:wx(i),cy:wy-62,r:26,fill:KOL[i%8][0],stroke:'#c79a4a','stroke-width':4,class:'ob'},g);el('circle',{cx:wx(i),cy:wy-62,r:9,fill:'#0b0906'},g);tabl(wx(i),wy,92,q.n+' A',28,g);g.addEventListener('click',e=>{e.stopPropagation();if(koniec)return;wyb=i;ring.setAttribute('cx',wx(i));ring.setAttribute('cy',wy-62);ring.setAttribute('opacity',1);klik();mow('Teraz kliknij śrubę u góry.')})});
  mow('Kliknij kabel na dole, potem śrubę. Dodaj wszystko i podziel przez 3.');
  zalicz=()=>{if(koniec)return;p.forEach((q,i)=>gdzie[i]=q.ro);rys();lam.forEach(q=>q.setAttribute('fill','#59ff6a'));dobrze()};
 }
 return {zalicz:()=>{pokazane=true;zalicz()}};
}
window.Kable={start,OPISY:{A:['TE SAME WYNIKI','Lena łączy kablem śruby, przy których wychodzi ten sam wynik.'],B:['SUMA PRĄDU','Lena włącza bezpieczniki tak, żeby razem dały dokładnie tyle prądu, ile potrzebuje antena.'],CB:['NAPIĘCIE, A POTEM AMPERY','Najpierw Lena obraca kable i liczy napięcie: po drodze jest dodawanie, odejmowanie, mnożenie i dzielenie, a część kawałków to zmyłki. Zaraz potem włącza bezpieczniki, żeby ampery się zgadzały.'],C:['OBRACANIE KABLI','Lena obraca kawałki kabla i układa drogę. Po drodze napięcie się zmienia, a na końcu ma być 24 V.'],D:['RÓWNE OBCIĄŻENIE','Lena rozdziela kable na trzy śruby tak, żeby każda niosła tyle samo.']}};
})();
