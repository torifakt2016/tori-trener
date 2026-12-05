"use strict";
const $=s=>document.querySelector(s), app=$("#app");
const A=()=>Mentes.A;
function el(t,a={},...c){const e=document.createElement(t);for(const[k,v]of Object.entries(a)){if(k==="on")e.onclick=v;else if(k in e&&k!=="list")e[k]=v;else e.setAttribute(k,v)}for(const x of c.flat(3))if(x!=null&&x!==false&&x!=="")e.append(x);return e}
const gomb=(t,f,cls="",a={})=>el("button",{type:"button",className:cls,on:f,...a},t);
const E=()=>el("span",{className:"E",title:"Emelt szintű"},"E");
function kever(a){const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[b[i],b[j]]=[b[j],b[i]]}return b}
const SZINT={alap:"Alapkör",plusz:"Plusz kérdések",nehez:"Nehéz kérdések"};
const lathato=q=>!q.e||A().emelt||A().eIs;
const szamit=q=>!q.e||A().emelt;
const kor=(m,s)=>m.kerdesek.filter(q=>q.szint===s&&lathato(q));
const temaSorrend=KORSZAKOK.flatMap(k=>k.csoportok.flatMap(c=>c.temak.map(t=>t.id)));
const rendezett=()=>[...MODULOK].sort((a,b)=>temaSorrend.indexOf(a.tema)-temaSorrend.indexOf(b.tema));
let nezet="", korszak=null, billentyu=null;
function mutat(nev,...c){nezet=nev;billentyu=null;app.replaceChildren(...c.flat().filter(Boolean));scrollTo(0,0);fejlec()}

/* ---------- összesítések ---------- */
function valaszok(modulok=MODULOK){return modulok.flatMap(m=>m.kerdesek.map(q=>({q,m,a:A().k[q.id]}))).filter(x=>x.a&&lathato(x.q))}
const ismetlendo=(l=valaszok())=>l.filter(x=>!x.a.ok||x.a.segitseg);
function allas(lista){const sz=lista.filter(szamit);return{ossz:sz.length,kesz:sz.filter(q=>A().k[q.id]).length,jo:sz.filter(q=>A().k[q.id]?.ok).length}}
function osszegzes(){
 const v=valaszok().filter(x=>szamit(x.q));
 return{megvalaszolt:v.length,helyes:v.filter(x=>x.a.ok).length,segitseggel:v.filter(x=>x.a.ok&&x.a.segitseg).length,
  modulok:rendezett().map(m=>{const s=allas(kor(m,"alap"));return s.kesz?`${m.cim}: ${s.kesz}/${s.ossz}, helyes ${s.jo}`:null}).filter(Boolean),
  hianyok:[...new Set(v.filter(x=>!x.a.ok||x.a.segitseg).map(x=>x.q.tudas+(x.a.ok?" (csak segítséggel)":"")))]};
}

/* ---------- fejléc ---------- */
const ALLAPOT={mentve:"✓ Mentve",mentes:"Mentés…",hiba:"⚠ Nincs kapcsolat"};
function fejlec(){
 const belepve=!Mentes.online||!!Mentes.kod;
 $("#gaps").hidden=!belepve;
 if(belepve){const n=ismetlendo().length;$("#gaps").replaceChildren("Mi nem ment?",n?el("span",{className:"jelveny"},String(n)):"")}
 const s=$("#sync");s.hidden=!Mentes.online||!Mentes.kod;s.textContent=ALLAPOT[Mentes.allapot]||"";s.className="allapot "+Mentes.allapot;
 s.title=Mentes.allapot==="hiba"?"A válaszaid ezen az eszközön megmaradnak, és kapcsolat esetén elmentődnek. Koppints az újrapróbáláshoz.":"";
}
const MERET=["","nagy","nagyobb"];
function betumeret(leptet){let i=0;try{i=+localStorage.getItem("tori2:meret")||0}catch(e){}if(leptet)i=(i+1)%3;document.documentElement.dataset.meret=MERET[i];try{localStorage.setItem("tori2:meret",i)}catch(e){}}

/* ---------- belépés ---------- */
function belepes(uzenet=""){
 const inp=el("input",{type:"text",id:"kod",autocomplete:"off",autocapitalize:"characters",spellcheck:false,placeholder:"ABCD-2345",maxLength:12});
 const hiba=el("p",{className:"hibaszoveg",role:"alert"},uzenet);
 const b=el("button",{type:"submit",className:"fo szeles"},"Belépés");
 mutat("belepes",el("form",{className:"card belep",onsubmit:async ev=>{ev.preventDefault();b.disabled=true;hiba.textContent="";b.textContent="Betöltöm a haladásodat…";
   const h=await Mentes.belep(inp.value);if(h){hiba.textContent=h;b.disabled=false;b.textContent="Belépés"}else fooldal()}},
  el("h1",{},"Belépés"),el("label",{htmlFor:"kod"},"Írd be a tanárodtól kapott kódot:"),inp,b,hiba,
  el("p",{className:"mut"},"Ugyanazzal a kóddal bármelyik eszközön ott folytathatod, ahol abbahagytad. A kódodat ne add tovább!")));
 inp.focus();
}

/* ---------- kezdőlap ---------- */
function kovetkezo(){
 const r=rendezett(),nyitott=m=>{const s=allas(kor(m,"alap"));return s.kesz<s.ossz?{m,s}:null};
 /* ott folytatjuk, ahol a diák utoljára dolgozott: a legutóbb megválaszolt kérdés moduljától előre, utána körbe */
 let utolso=-1,ido=0;
 r.forEach((m,i)=>m.kerdesek.forEach(q=>{const a=A().k[q.id];if(a&&lathato(q)&&(a.ido||0)>=ido&&a.ido){ido=a.ido;utolso=i}}));
 const sor=utolso<0?r:[...r.slice(utolso),...r.slice(0,utolso)];
 for(const m of sor){const n=nyitott(m);if(n)return n}return null;
}
function fooldal(){
 const k=kovetkezo(),v=valaszok().filter(x=>szamit(x.q)),ism=ismetlendo().length;
 korszak=korszak||(k?KORSZAKOK.find(x=>x.csoportok.some(c=>c.temak.some(t=>t.id===k.m.tema))).id:KORSZAKOK[0].id);
 const hos=el("div",{className:"card hos"},
  k?[el("div",{className:"felirat"},v.length?"Folytasd itt":"Kezdd itt"),el("h1",{},k.m.cim),el("p",{className:"mut"},`Alapkör · ${k.s.kesz}/${k.s.ossz} kész · kb. 5 perc`),gomb(k.s.kesz?"Folytatom":"Indulhat",()=>indit(k.m,"alap"),"fo szeles")]
   :[el("h1",{},"Minden elkészült alapkört végigcsináltál 🎉"),el("p",{className:"mut"},"Próbáld ki a nehéz kérdéseket, vagy ismételd át, ami nem ment.")],
  el("div",{className:"szamok"},[[v.length,"megválaszolt"],[v.length?Math.round(100*v.filter(x=>x.a.ok).length/v.length)+"%":"–","helyes"],[ism,"ismétlendő"]].map(([n,t])=>el("div",{},el("strong",{},String(n)),el("span",{},t)))));
 const ful=el("div",{className:"fulek",role:"group","aria-label":"Korszak"},KORSZAKOK.map(ko=>gomb(ko.nev,()=>{korszak=ko.id;const y=scrollY;fooldal();scrollTo(0,y)},ko.id===korszak?"aktiv":"",{"aria-pressed":String(ko.id===korszak)})));
 const ko=KORSZAKOK.find(x=>x.id===korszak);
 const temak=ko.csoportok.map(cs=>el("section",{},el("h3",{},cs.nev),cs.temak.map(t=>{
  const ms=MODULOK.filter(m=>m.tema===t.id);
  if(!ms.length)return el("div",{className:"tema var"},el("span",{},t.e&&E(),t.nev),el("small",{},"hamarosan"));
  return el("div",{className:"card tema-kesz"},el("h2",{},t.e&&E(),t.nev),ms.map(modulSor))})));
 const pipa=(kulcs,szoveg)=>el("label",{className:"opt"},el("input",{type:"checkbox",checked:A()[kulcs],onchange:ev=>{A()[kulcs]=ev.target.checked;Mentes.beallitas();fooldal()}}),el("span",{},szoveg));
 const beall=el("details",{className:"card",open:false},el("summary",{},"Beállítások"),
  !Mentes.online&&pipa("emelt","Emelt szintre készülök (az E jelű kérdések beleszámítanak)"),
  !A().emelt&&pipa("eIs","Az E jelű kérdéseket is kipróbálom (nem számítanak bele)"),
  Mentes.online?el("div",{},el("p",{className:"mut"},`Belépve: ${Mentes.kod}${A().emelt?" · emelt szint":""}`),kilepGomb()):el("p",{className:"mut"},"Próbamód: a haladás csak ezen az eszközön mentődik."));
 mutat("fo",hos,ful,temak,beall);
}
function kilepGomb(){
 let biztos=false;const g=gomb("Kilépés (pl. közös gépen)",async()=>{
  if(A().piszkos&&!biztos){await Mentes.kuldMost();await new Promise(r=>setTimeout(r,400));if(A().piszkos){biztos=true;g.textContent="Van el nem mentett válasz! Kilépés így is";return}}
  Mentes.kilep();korszak=null;belepes()},"sec");return g;
}
function modulSor(m){
 if(!m.kerdesek.some(lathato))return el("div",{className:"modul-zart"},el("strong",{},E(),m.cim),el("small",{},"Csak emelt szintű kérdések. Ha kíváncsi vagy rá, a lap alján, a Beállításokban kapcsold be."));
 const l=kor(m,"alap"),s=allas(l);
 const extra=sz=>{const x=kor(m,sz),d=x.filter(q=>A().k[q.id]).length;return gomb([SZINT[sz],el("small",{},` ${d}/${x.length}`)],()=>indit(m,sz),"sec")};
 return el("div",{className:"modul"},el("div",{className:"modulfej"},el("strong",{},m.cim),el("small",{},!s.ossz?"nem számít bele":s.kesz===s.ossz?`✓ ${s.jo}/${s.ossz} helyes`:`${s.kesz}/${s.ossz}`)),
  el("div",{className:"bar",role:"img","aria-label":`${s.kesz} / ${s.ossz} kész`},el("i",{style:`width:${100*s.kesz/(s.ossz||1)}%`})),
  el("div",{className:"gombok"},gomb(s.kesz===0?"Alapkör":s.kesz<s.ossz?"Folytatás":"Alapkör újra",()=>indit(m,"alap"),"fo"),extra("plusz"),extra("nehez")));
}

/* ---------- gyakorlás ---------- */
function indit(m,s){
 const mind=kor(m,s),maradt=mind.filter(q=>!A().k[q.id]);
 futtat(maradt.length&&maradt.length<mind.length?maradt:mind,`${m.cim} · ${SZINT[s]}`,m);
}
function futtat(lista,cim,m){
 let i=0;const eredm=[];
 const lep=()=>i<lista.length?kerdes(lista[i],cim,i,lista.length,eredm,r=>eredm.push([lista[i],r]),()=>{i++;lep()}):veg();
 const veg=()=>{
  const sz=eredm.filter(([q])=>szamit(q)),jo=sz.filter(([,r])=>r).length,pct=sz.length?Math.round(100*jo/sz.length):null;
  mutat("veg",el("div",{className:"card kozep"},el("h1",{},"Kör vége"),
    pct!==null&&el("div",{className:"gyuru",style:`--p:${pct}`},el("span",{},`${jo}/${sz.length}`)),
    el("p",{},pct===null?"Kipróbáltad az emelt szintű kérdéseket.":pct>=85?"Nagyon erős kör!":pct>=60?"Jó úton jársz – nézd át, ami kimaradt.":"Most gyűjtötted össze, mit kell még átnézni."),
    el("ul",{className:"eredm"},eredm.map(([q,r])=>el("li",{className:r?"jo":"rossz"},el("b",{},r?"✓":"✗"),el("span",{},q.e&&E(),q.tudas))))),
   el("div",{className:"gombok"},eredm.some(([,r])=>!r)&&gomb("A hibásakat újra",()=>futtat(kever(eredm.filter(([,r])=>!r).map(([q])=>q)),"Ismétlés",m),"fo"),
    m&&gomb("Plusz kérdések",()=>indit(m,"plusz"),"sec"),m&&gomb("Nehéz kérdések",()=>indit(m,"nehez"),"sec"),gomb("Mi nem ment?",()=>hianyok(m),"sec"),gomb("Vissza a témákhoz",fooldal,"sec")));
 };
 lep();
}
function nagyit(src,alt){
 const img=el("img",{src,alt});const d=el("dialog",{className:"nagyito","aria-label":"Kép nagyítása"});
 const z=gomb("Nagyítás",()=>{const n=d.classList.toggle("zoom");z.textContent=n?"Kicsinyítés":"Nagyítás"},"sec");
 d.append(el("div",{className:"sav"},z,gomb("Bezárás ✕",()=>d.close(),"fo")),el("div",{className:"keptar"},img));
 d.onclose=()=>d.remove();document.body.append(d);d.showModal();
}
function kerdes(q,cim,i,n,eredm,rogzit,tovabb){
 const box=el("article",{className:"card"}),terulet=el("div"),vissza=el("div");let segitett=false,ellenoriz,kesz,lezarva=false,valasztok=null;
 const csik=el("div",{className:"csik",role:"img","aria-label":`${i+1}. kérdés a ${n}-ből`},Array.from({length:n},(_,j)=>el("i",{className:j<eredm.length?(eredm[j][1]?"jo":"rossz"):j===i?"most":""})));
 const teteje=el("div",{className:"kviz-fej"},gomb("✕",fooldal,"sec kicsi",{"aria-label":"Vissza a témákhoz"}),el("div",{},el("div",{className:"mut"},cim),csik),el("span",{className:"mut"},`${i+1}/${n}`));
 box.append(el("div",{className:"cimkek"},el("span",{className:"cimke"},q.fajta),q.szint==="nehez"&&el("span",{className:"cimke nehez"},"Nehéz")));
 if(q.forrasSzoveg)box.append(...[].concat(q.forrasSzoveg).map((t,j)=>{const jel=[].concat(q.forrasJel)[j]||"";return el("blockquote",{className:jel.startsWith("Eredeti")?"eredeti":""},el("p",{},t),el("footer",{},jel))}));
 if(q.tabla)box.append(el("table",{},q.tabla.map((s,j)=>el("tr",{},s.map(c=>el(j?"td":"th",{},c))))));
 if(q.kep)box.append(el("figure",{},el("button",{type:"button",className:"kepgomb",on:()=>nagyit(q.kep,q.kepAlt),"aria-label":"Kép nagyítása"},el("img",{src:q.kep,alt:q.kepAlt})),el("figcaption",{},q.kepFelirat+" · koppints a nagyításhoz")));
 box.append(el("h2",{},q.e&&E(),q.k),terulet);
 const figy=el("div",{className:"figy",role:"status"});
 const ell=gomb("Ellenőrzöm",()=>{const r=ellenoriz();if(r===null){figy.textContent="Előbb adj teljes választ!";return}lezar(r)},"fo nagy");
 if(q.tipus==="egy"||q.tipus==="tobb"){
  const tobb=q.tipus==="tobb",helyes=tobb?q.jo:[q.v[0]];
  const sorok=kever(tobb?[...q.jo,...q.rossz]:q.v).map(t=>{const inp=el("input",{type:tobb?"checkbox":"radio",name:"v",onchange:()=>figy.textContent=""});return{t,inp,l:el("label",{className:"opt"},inp,el("span",{},t))}});
  if(tobb)terulet.append(el("p",{className:"mut"},"Több válasz is helyes lehet."));
  terulet.append(...sorok.map(s=>s.l));valasztok=sorok;
  ellenoriz=()=>{const v=sorok.filter(s=>s.inp.checked);return v.length?v.length===helyes.length&&v.every(s=>helyes.includes(s.t)):null};
  kesz=()=>sorok.forEach(s=>{s.inp.disabled=true;if(helyes.includes(s.t)){s.l.classList.add("jo");s.l.append(el("b",{},"✓"))}else if(s.inp.checked){s.l.classList.add("rossz");s.l.append(el("b",{},"✗"))}});
 }else if(q.tipus==="beir"){
  const inp=el("input",{type:"text",autocomplete:"off","aria-label":"Válasz",placeholder:"Ide írd a választ",inputMode:q.szam?"numeric":"text"});terulet.append(inp);
  const norm=s=>s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/kr\.?\s*e\.?/,"").replace(/[^a-z0-9]/g,"");
  ellenoriz=()=>norm(inp.value)?q.valasz.some(x=>norm(x)===norm(inp.value)):null;
  kesz=r=>{inp.disabled=true;inp.classList.add(r?"jo":"rossz")};
 }else if(q.tipus==="csoport"){
  const sorok=kever(q.elemek).map(([szov,j],x)=>{const inps=q.csoportok.map(o=>el("input",{type:"radio",name:"cs"+x,value:o,onchange:()=>figy.textContent=""}));
   return{inps,helyes:q.csoportok[j],d:el("fieldset",{className:"cs"},el("legend",{},szov),el("div",{className:"chipek"},q.csoportok.map((o,y)=>el("label",{className:"chip"},inps[y],el("span",{},o)))))}});
  terulet.append(...sorok.map(x=>x.d));const v=x=>x.inps.find(p=>p.checked)?.value;
  ellenoriz=()=>sorok.some(x=>!v(x))?null:sorok.every(x=>v(x)===x.helyes);
  kesz=()=>sorok.forEach(x=>{const ok=v(x)===x.helyes;x.d.classList.add(ok?"jo":"rossz");x.inps.forEach(p=>p.disabled=true);if(!ok)x.d.append(el("em",{},"Helyesen: "+x.helyes))});
 }else if(q.tipus==="par"){
  const opciok=kever(q.parok.map(x=>x[1]));
  const sorok=kever(q.parok).map(([bal,helyes])=>{const s=el("select",{"aria-label":bal,onchange:()=>figy.textContent=""},el("option",{value:""},"– válassz –"),opciok.map(o=>el("option",{value:o},o)));return{s,helyes,d:el("div",{className:"pr"},el("span",{},bal),s)}});
  terulet.append(...sorok.map(x=>x.d));
  ellenoriz=()=>sorok.some(x=>!x.s.value)?null:sorok.every(x=>x.s.value===x.helyes);
  kesz=()=>sorok.forEach(x=>{x.s.disabled=true;const ok=x.s.value===x.helyes;x.d.classList.add(ok?"jo":"rossz");if(!ok)x.d.append(el("em",{},"Helyesen: "+x.helyes))});
 }else if(q.tipus==="sorrend"){
  let s=kever(q.elemek);while(s.every((x,j)=>x===q.elemek[j]))s=kever(q.elemek);let zart=false;
  const rajz=()=>terulet.replaceChildren(...s.map((t,j)=>{const mozg=d=>()=>{[s[j],s[j+d]]=[s[j+d],s[j]];rajz()};
   return el("div",{className:"sor"+(zart?(t===q.elemek[j]?" jo":" rossz"):"")},el("span",{},`${j+1}. ${t}`),!zart&&gomb("↑",mozg(-1),"sec nyil",{disabled:j===0,"aria-label":"Feljebb: "+t}),!zart&&gomb("↓",mozg(1),"sec nyil",{disabled:j===s.length-1,"aria-label":"Lejjebb: "+t}))}));
  rajz();ellenoriz=()=>s.every((t,j)=>t===q.elemek[j]);kesz=()=>{zart=true;rajz()};
 }
 const tampBox=el("div",{role:"status"});
 const tamp=gomb("💡 Segítség",()=>{segitett=true;tampBox.append(el("p",{className:"tamp"},q.tamp));tamp.disabled=true;tampBox.scrollIntoView({block:"nearest"})},"sec nagy");
 const sav=el("div",{className:"akcio"},figy,el("div",{},tamp,ell));
 let kov;
 function lezar(r){
  lezarva=true;kesz(r);tamp.remove();ell.remove();figy.textContent="";
  const regi=A().k[q.id]||{};A().k[q.id]={ok:r,segitseg:segitett,hibak:(regi.hibak||0)+(r?0:1),ido:Math.max(Date.now(),(regi.ido||0)+1)};rogzit(r);Mentes.valtozott();fejlec();
  csik.children[i].className=r?"jo":"rossz";
  const helyes=q.tipus==="beir"?q.minta:q.tipus==="sorrend"?q.elemek.join(" → "):null;
  const itelet=el("div",{className:"itelet "+(r?"jo":"rossz"),role:"status"},el("strong",{},r?"✓ Helyes!":"✗ Most nem sikerült."),helyes&&el("div",{},"Helyes megoldás: "+helyes));
  vissza.append(itelet,el("div",{className:"magy"},el("h4",{},"Magyarázat"),el("p",{},q.magy)),el("div",{className:"fun"},el("h4",{},"🏺 Tudtad?"),el("p",{},q.fun)));
  kov=gomb(i+1<n?"Tovább →":"Eredmény →",tovabb,"fo nagy");sav.lastChild.append(kov);
  kov.focus({preventScroll:true});itelet.scrollIntoView({block:"start",behavior:"smooth"});
 }
 box.append(tampBox,vissza);
 mutat("kviz",teteje,box,sav);
 billentyu=ev=>{
  if(document.querySelector("dialog[open]"))return;
  if(ev.key==="Enter"&&!ev.target.closest?.("button,summary,select")){ev.preventDefault();(lezarva?kov:ell).click()}
  else if(valasztok&&!lezarva&&/^[1-9]$/.test(ev.key)){valasztok[+ev.key-1]?.inp.click()}
 };
}

/* ---------- Mi nem ment? ---------- */
function hianyok(m){
 const ossz=valaszok(m?[m]:rendezett()),nem=ossz.filter(x=>!x.a.ok),seg=ossz.filter(x=>x.a.ok&&x.a.segitseg),van=nem.length||seg.length;
 const blokk=(cim,l)=>l.length?el("div",{className:"card"},el("h2",{},`${cim} (${l.length})`),el("ul",{},l.map(x=>el("li",{},x.q.e&&E(),el("strong",{},x.q.tudas),el("div",{className:"mut"},`${x.m.cim} · ${SZINT[x.q.szint]} · ${x.m.forras}`))))):null;
 const szoveg=["Nem ment:",...nem.map(x=>"- "+x.q.tudas),"Csak segítséggel ment:",...seg.map(x=>"- "+x.q.tudas)].join("\n");
 const info=el("span",{className:"mut",role:"status"});
 mutat("hiany",el("h1",{},m?"Mi nem ment? – "+m.cim:"Mi nem ment?"),
  !ossz.length?el("p",{},"Még nincs megválaszolt kérdés."):!van?el("p",{},"Az eddig megválaszolt kérdésekben most nincs hiányosság. 🎉"):null,
  van?gomb("Gyakorlom újra ezeket",()=>futtat(kever([...nem,...seg].map(x=>x.q)),"Ismétlés",m),"fo szeles"):null,
  blokk("Ezt még tanuld meg",nem),blokk("Csak segítséggel ment",seg),
  el("div",{className:"gombok"},van?gomb("Lista másolása",()=>navigator.clipboard.writeText(szoveg).then(()=>info.textContent="Kimásolva.",()=>info.textContent="A másolás itt nem engedélyezett; jelöld ki a szöveget."),"sec"):null,gomb("Vissza a témákhoz",fooldal,"sec"),info));
}

/* ---------- indulás ---------- */
const bent=()=>!Mentes.online||!!Mentes.kod;
$("#home").onclick=()=>bent()?fooldal():belepes();
$("#gaps").onclick=()=>hianyok();
$("#meret").onclick=()=>betumeret(true);
$("#sync").onclick=()=>Mentes.kuldMost();
document.addEventListener("keydown",ev=>billentyu&&billentyu(ev));
Mentes.figyel(()=>fejlec(),osszegzes,()=>{fejlec();if(nezet==="fo"){const y=scrollY;fooldal();scrollTo(0,y)}});
betumeret(false);
if(!Mentes.online)fooldal();
else{const k=Mentes.utolsoKod();if(k){mutat("betolt",el("p",{},"Betöltöm a haladásodat…"));Mentes.belep(k).then(h=>h?belepes(h):fooldal())}else belepes()}
