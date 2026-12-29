// DŹWIĘKI STRASZAKÓW — syntezowane w przeglądarce (0 zł, nic nie pobrane). Tata 10.12: „wszystko tylko odejdź??? daj coś innego”.
// Każdy: f(ctx, wyjscie, szum) — szum = bufor białego szumu. 'odejdz' gra nagranie głosu (osobno w grze).
(function(){
const N=(c,sz,t,typ,f,q,g0,dl,atak=.005)=>{const s=c.createBufferSource();s.buffer=sz;s.loop=true;const fl=c.createBiquadFilter();fl.type=typ;fl.frequency.setValueAtTime(f,t);fl.Q.value=q;const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(g0,t+atak);g.gain.exponentialRampToValueAtTime(.0001,t+dl);s.connect(fl);fl.connect(g);s.start(t);s.stop(t+dl+.05);return {s,fl,g}};
const O=(c,t,typ,f,g0,dl,atak=.005)=>{const o=c.createOscillator();o.type=typ;o.frequency.setValueAtTime(f,t);const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(g0,t+atak);g.gain.exponentialRampToValueAtTime(.0001,t+dl);o.connect(g);o.start(t);o.stop(t+dl+.05);return {o,g}};
const PRZES=(c,k)=>{const w=c.createWaveShaper();const a=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/512-1;a[i]=Math.tanh(x*k)}w.curve=a;return w};
const SFX={
 podprog:{n:'Ukłucie (krótki trzask + zgrzyt)',f(c,d,sz){const t=c.currentTime;N(c,sz,t,'highpass',2600,.7,1.4,.12).g.connect(d);N(c,sz,t,'lowpass',160,.8,1.1,.5).g.connect(d);
  [1250,1330].forEach(f=>{const x=O(c,t,'sawtooth',f,.16,.26);x.o.frequency.exponentialRampToValueAtTime(f/3,t+.22);x.g.connect(d)})}},
 wrzask_radia:{n:'Wrzask radia (sprzężenie + trzask)',f(c,d,sz){const t=c.currentTime;const z=N(c,sz,t,'bandpass',1800,.5,1.3,1.4,.01);z.g.connect(d);
  const x=O(c,t,'sine',2200,.5,1.5,.02);x.o.frequency.linearRampToValueAtTime(3900,t+.35);x.o.frequency.linearRampToValueAtTime(1500,t+1.4);
  const am=c.createOscillator();am.frequency.value=31;const ag=c.createGain();ag.gain.value=.45;am.connect(ag);ag.connect(x.g.gain);am.start(t);am.stop(t+1.5);x.g.connect(d)}},
 ryk:{n:'Ryk z gardła (nisko, chrapliwie)',f(c,d,sz){const t=c.currentTime;const w=PRZES(c,6);const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.55,t+.08);g.gain.setValueAtTime(.5,t+.9);g.gain.exponentialRampToValueAtTime(.0001,t+1.7);
  const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1400;w.connect(lp);lp.connect(g);g.connect(d);
  [62,66.5,93].forEach(f=>{const o=c.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(f*1.4,t);o.frequency.exponentialRampToValueAtTime(f,t+.5);o.frequency.linearRampToValueAtTime(f*.8,t+1.6);o.connect(w);o.start(t);o.stop(t+1.75)});
  [500,900,1300].forEach((f,i)=>{N(c,sz,t,'bandpass',f,6,.5-i*.12,1.6,.06).g.connect(w)})}},
 smyczki:{n:'Smyczki — ostre cięcie (jak w kinie)',f(c,d,sz){const t=c.currentTime;const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(7000,t);lp.frequency.exponentialRampToValueAtTime(1800,t+1.8);lp.connect(d);
  [987,1046,1108,1174,1244,523,554].forEach((f,i)=>{for(const dt of [-4,4]){const x=O(c,t,'sawtooth',f+dt,.07,2.2,.008);x.o.frequency.linearRampToValueAtTime(f+dt-20,t+2);x.g.connect(lp)}});
  N(c,sz,t,'highpass',4000,.5,.4,.25).g.connect(d)}},
 metal:{n:'Zgrzyt metalu (piszczący, nieludzki)',f(c,d,sz){const t=c.currentTime;const nos=c.createOscillator();nos.type='sine';nos.frequency.setValueAtTime(840,t);nos.frequency.linearRampToValueAtTime(1300,t+1.1);
  const mod=c.createOscillator();mod.frequency.setValueAtTime(1187,t);mod.frequency.linearRampToValueAtTime(611,t+1.1);const mg=c.createGain();mg.gain.value=900;mod.connect(mg);mg.connect(nos.frequency);
  const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.45,t+.04);g.gain.exponentialRampToValueAtTime(.0001,t+1.3);nos.connect(g);g.connect(d);nos.start(t);mod.start(t);nos.stop(t+1.35);mod.stop(t+1.35);
  N(c,sz,t,'bandpass',3200,4,.5,1.1,.03).g.connect(d)}},
 krzyk_wsteczny:{n:'Narastający krzyk — urwany',f(c,d,sz){const t=c.currentTime,T=1.3;const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.7,t+T);g.gain.setValueAtTime(.0001,t+T+.02);g.connect(d);
  const w=PRZES(c,3);w.connect(g);[420,445].forEach(f=>{const o=c.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(f*.6,t);o.frequency.exponentialRampToValueAtTime(f*1.8,t+T);o.connect(w);o.start(t);o.stop(t+T+.05)});
  const s=c.createBufferSource();s.buffer=sz;s.loop=true;const fl=c.createBiquadFilter();fl.type='bandpass';fl.Q.value=3;fl.frequency.setValueAtTime(600,t);fl.frequency.exponentialRampToValueAtTime(3000,t+T);s.connect(fl);fl.connect(g);s.start(t);s.stop(t+T+.05);
  N(c,sz,t+T,'lowpass',120,.8,1.2,.6,.002).g.connect(d)}},
 oddech_ucho:{n:'Oddech tuż przy uchu + mlaśnięcie',f(c,d,sz){const t=c.currentTime;[0,1.15].forEach((k,i)=>{const x=N(c,sz,t+k,'bandpass',i?380:520,2.5,.55,1.0,.35);x.fl.frequency.linearRampToValueAtTime(i?240:900,t+k+.9);x.g.connect(d)});
  N(c,sz,t+2.2,'bandpass',2400,8,.6,.05,.002).g.connect(d);const x=O(c,t+2.25,'sine',70,.8,.7,.01);x.g.connect(d)}},
 szept:{n:'Szepty z kilku stron',f(c,d,sz){const t=c.currentTime;for(let i=0;i<9;i++){const tt=t+i*.17+Math.random()*.1;const p=c.createStereoPanner?c.createStereoPanner():null;
  const x=N(c,sz,tt,'bandpass',1800+Math.random()*2400,9,.45,.28,.04);x.fl.frequency.linearRampToValueAtTime(900+Math.random()*1500,tt+.25);if(p){p.pan.value=Math.random()*2-1;x.g.connect(p);p.connect(d)}else x.g.connect(d)}
  N(c,sz,t+1.7,'lowpass',90,.8,1,.8,.003).g.connect(d)}},
 dzwon:{n:'Głuchy dzwon + dudnienie',f(c,d,sz){const t=c.currentTime;[[55,.6,4],[138.6,.35,3],[201,.25,2.5],[287,.18,2],[421,.12,1.4]].forEach(([f,g0,dl])=>O(c,t,'sine',f,g0,dl,.004).g.connect(d));N(c,sz,t,'lowpass',300,1,.8,.3).g.connect(d)}},
 z_oddali:{n:'Basowy ryk z oddali (głęboko, z echem)',f(c,d,sz){const t=c.currentTime;
  // pogłos: wygaszający się szum (sztuczna duża hala)
  const dl=3.6,ir=c.createBuffer(2,c.sampleRate*dl,c.sampleRate);for(let k=0;k<2;k++){const x=ir.getChannelData(k);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*Math.pow(1-i/x.length,2.6)}
  const cv=c.createConvolver();cv.buffer=ir;const mokry=c.createGain();mokry.gain.value=1.1;const suchy=c.createGain();suchy.gain.value=.35;
  const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=420;lp.connect(suchy);lp.connect(cv);cv.connect(mokry);suchy.connect(d);mokry.connect(d);
  const w=PRZES(c,4);const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.8,t+.35);g.gain.setValueAtTime(.7,t+1.3);g.gain.exponentialRampToValueAtTime(.0001,t+2.8);w.connect(g);g.connect(lp);
  [41,43.5,61.5,82].forEach(f=>{const o=c.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(f*1.25,t);o.frequency.exponentialRampToValueAtTime(f,t+.6);o.frequency.linearRampToValueAtTime(f*.82,t+2.7);o.connect(w);o.start(t);o.stop(t+2.9)});
  const h=O(c,t+.15,'sine',190,.18,2.4,.4);h.o.frequency.exponentialRampToValueAtTime(120,t+2.4);h.g.connect(lp);
  N(c,sz,t,'lowpass',110,.8,.9,2.6,.3).g.connect(lp)}},
 radio_bas:{n:'Charczenie z radia (nisko, przez zakłócenia)',f(c,d,sz){const t=c.currentTime;
  const bp=c.createBiquadFilter();bp.type='bandpass';bp.frequency.value=520;bp.Q.value=.9;const w=PRZES(c,7);const g=c.createGain();
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.7,t+.06);g.gain.setValueAtTime(.6,t+1.4);g.gain.exponentialRampToValueAtTime(.0001,t+2.1);w.connect(bp);bp.connect(g);g.connect(d);
  [55,58,110].forEach(f=>{const o=c.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(f,t);o.frequency.linearRampToValueAtTime(f*.7,t+2);o.connect(w);o.start(t);o.stop(t+2.2)});
  const am=c.createOscillator();am.frequency.value=9;const ag=c.createGain();ag.gain.value=.5;am.connect(ag);ag.connect(g.gain);am.start(t);am.stop(t+2.2);
  N(c,sz,t,'bandpass',2200,.7,.6,.25,.003).g.connect(d);N(c,sz,t+1.9,'bandpass',2200,.7,.5,.3,.003).g.connect(d);
  const x=O(c,t,'sine',38,.9,1.6,.02);x.g.connect(d)}},
 trzask_cisza:{n:'Trzask zwarcia → nagła cisza → cios',f(c,d,sz){const t=c.currentTime;for(let i=0;i<7;i++)N(c,sz,t+i*.045,'highpass',1500,.6,1.2,.04,.001).g.connect(d);
  const x=O(c,t+.9,'sine',48,1,1.2,.004);x.o.frequency.exponentialRampToValueAtTime(30,t+2);x.g.connect(d);N(c,sz,t+.9,'lowpass',200,.8,1,.4,.002).g.connect(d)}},
 hf_obcy_radio:{n:'HF ★ Charczenie obcego przez radio (nagranie)',plik:'straszaki/hf_obcy_radio.mp3'},
 hf_ryk_oddali:{n:'HF ★ Basowy ryk z oddali (nagranie)',plik:'straszaki/hf_ryk_oddali.mp3'},
 hf_szepty:{n:'HF ★ Szept „…widzę cię… otwórz” (nagranie)',plik:'straszaki/hf_szepty.mp3?v=2'},
 hf_szepty_surowy:{n:'HF ★ Szept „…widzę cię… otwórz” — surowy z HF',plik:'straszaki/hf_surowe/szepty.mp3?v=2'},
 hf_oddech_maska:{n:'HF ★ Oddech przez maskę gazową (nagranie)',plik:'straszaki/hf_oddech_maska.mp3'},
 hf_wrzask_obcego:{n:'HF ★ Nagły wrzask obcego (nagranie)',plik:'straszaki/hf_wrzask_obcego.mp3'},
 hf_jek_czaszki:{n:'HF ★ Upiorny jęk z mgły (nagranie)',plik:'straszaki/hf_jek_czaszki.mp3'},
 hf_ide_po_ciebie:{n:'Głos kierownika: „Lena… idę po ciebie” (obniżony, z szumem)',plik:'straszaki/hf_ide_po_ciebie.mp3?v=3'},
 hf_pomoz_drzwi:{n:'HF ★ NOWE: zza drzwi „TU ŚPI” — „Lena… pomóż… Otwórz, Lena”',plik:'straszaki/hf_pomoz_drzwi.mp3?v=1'},
 hf_pomoz_daleko:{n:'HF ★ NOWE: „Lena… pomóż” — cicho, z głębi sali',plik:'straszaki/hf_pomoz_daleko.mp3?v=1'},
 kuchnia_1_wdech:{n:'KUCHNIA ★ NOWE 27.12: Wdech, cisza i oddech przy uchu',plik:'straszaki/kuchnia_1_wdech.mp3?v=1'},
 kuchnia_2_szyba:{n:'KUCHNIA ★ NOWE 27.12: Stukanie i paznokcie po szybie',plik:'straszaki/kuchnia_2_szyba.mp3?v=1'},
 kuchnia_3_olbrzym:{n:'KUCHNIA ★ NOWE 27.12: Coś ogromnego, bardzo nisko',plik:'straszaki/kuchnia_3_olbrzym.mp3?v=1'},
 kuchnia_4_lod:{n:'KUCHNIA ★ NOWE 27.12: Pękający lód i szepty od tyłu',plik:'straszaki/kuchnia_4_lod.mp3?v=1'},
 hf_obcy_wdech:{n:'HF ★ Obcy: wciągany charkot, od tyłu (nagranie)',plik:'straszaki/hf_obcy_wdech.mp3'},
 hf_twarz1_a:{n:'HF ★ NOWE: Twarz „krzyk” — wdech w ciemności',plik:'straszaki/hf_twarz1_a.mp3?v=2'},
 hf_twarz1_b:{n:'HF ★ NOWE: Twarz „krzyk” — wrzask',plik:'straszaki/hf_twarz1_b.mp3?v=2'},
 hf_twarz3_a:{n:'HF ★ NOWE: Telewizor — „Le… Lena…” z głośnika',plik:'straszaki/hf_twarz3_a.mp3?v=2'},
 hf_twarz3_b:{n:'HF ★ NOWE: Telewizor — ryk',plik:'straszaki/hf_twarz3_b.mp3?v=2'},
 hf_twarz4_a:{n:'HF ★ NOWE: Szyba — oddech na szybie',plik:'straszaki/hf_twarz4_a.mp3?v=2'},
 hf_twarz4_b:{n:'HF ★ NOWE: Szyba — ryk',plik:'straszaki/hf_twarz4_b.mp3?v=2'},
 hf_twarz5_a:{n:'HF ★ NOWE: Radio — „Jesteś… zupełnie sama…”',plik:'straszaki/hf_twarz5_a.mp3?v=3'},
 hf_twarz5_b:{n:'HF ★ NOWE: Radio — pisk',plik:'straszaki/hf_twarz5_b.mp3?v=2'},
 nagle_twarz1:{n:'NAGLE: krzyk po błędzie',plik:'straszaki/nagle_twarz1.mp3?v=1'},
 nagle_twarz3:{n:'NAGLE: monitor',plik:'straszaki/nagle_twarz3.mp3?v=1'},
 nagle_twarz4:{n:'NAGLE: kuchnia',plik:'straszaki/nagle_twarz4.mp3?v=1'},
 nagle_twarz5:{n:'NAGLE: radio',plik:'straszaki/nagle_twarz5.mp3?v=1'},
 krzyk_urwany:{n:'Urwany krzyk (lustro)',plik:'straszaki/krzyk_urwany.mp3?v=1'},
 sala_oddech_maska:{n:'SALA: oddech człowieka w masce',plik:'straszaki/sala_oddech_maska.mp3?v=1'},
 sala_sapanie:{n:'SALA: sapanie obcego',plik:'straszaki/sala_sapanie.mp3?v=1'},
 sala_krzyk:{n:'SALA: krzyk kobiety z sufitu',plik:'straszaki/sala_krzyk.mp3?v=1'},
 okno_szklo:{n:'STRYCH ★ NOWE 29.12: okno — trzask framugi i pęknięte szkło',plik:'straszaki/okno_szklo.mp3?v=2'},
 okno_trzask:{n:'STRYCH ★ NOWE 29.12: okno — trzask framugi',plik:'straszaki/okno_trzask.mp3?v=1'},
 mag_krzyk_1:{n:'MAGAZYN: krótki krzyk 1',plik:'straszaki/mag_krzyk_1.mp3?v=1'},
 mag_krzyk_2:{n:'MAGAZYN: krótki krzyk 2',plik:'straszaki/mag_krzyk_2.mp3?v=1'},
 mag_oddech:{n:'MAGAZYN: oddech w masce',plik:'straszaki/mag_oddech.mp3?v=1'},
 mag_sapanie:{n:'MAGAZYN: sapanie czarnego na regale',plik:'straszaki/mag_sapanie.mp3?v=1'},
 mag_krzyk_3:{n:'MAGAZYN: krzyk zamarzniętego 2',plik:'straszaki/mag_krzyk_3.mp3?v=1'},
 hf_obcy_bulgot:{n:'HF ★ Obcy: bulgot z gardła + ryk (nagranie)',plik:'straszaki/hf_obcy_bulgot.mp3'},
};
// nagrania z HF: wczytywane raz na kontekst audio, grane jak reszta
const BUF=new WeakMap(), OD=new WeakMap();
// 27.12 (tata: straszaki zawsze NAGLE): cisza z początku nagrania jest pomijana, dźwięk rusza razem z obrazem
const odCiszy=b=>{let o=OD.get(b);if(o==null){const x=b.getChannelData(0),n=Math.min(x.length,b.sampleRate*2);let m=0,i=0;for(let k=0;k<x.length;k+=4)m=Math.max(m,Math.abs(x[k]));while(i<n&&Math.abs(x[i])<m*.12)i++;o=i>=n?0:Math.max(0,i/b.sampleRate-.008);OD.set(b,o)}return o};
for(const x of Object.values(SFX))if(x.plik)x.f=(c,d)=>{let m=BUF.get(c);if(!m){m={};BUF.set(c,m)}
 const graj=b=>{const s=c.createBufferSource();s.buffer=b;s.connect(d);s.start(0,odCiszy(b))};
 if(!d){m[x.plik]=m[x.plik]||fetch(x.plik).then(r=>r.arrayBuffer()).then(a=>c.decodeAudioData(a)).then(b=>(m[x.plik]=b));m[x.plik].catch&&m[x.plik].catch(()=>{delete m[x.plik]});return} // samo wczytanie na zapas
 if(m[x.plik]instanceof AudioBuffer)return graj(m[x.plik]);
 (m[x.plik]=m[x.plik]||fetch(x.plik).then(r=>r.arrayBuffer()).then(a=>c.decodeAudioData(a)).then(b=>(m[x.plik]=b))).then(graj).catch(()=>{})};
window.SFX_STR=SFX;
window.wczytajSFX=(nazwy,c)=>nazwy.forEach(n=>{const x=SFX[n];if(x&&x.plik)x.f(c,null)});
window.grajSFX=(nazwa,c,d,sz)=>{const x=SFX[nazwa];if(x)x.f(c,d,sz)};
})();
