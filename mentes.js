"use strict";
/* Haladás tárolása: helyi gyorsítótár + (ha be van állítva) online mentés kóddal. */
const Mentes=(()=>{
 const API=(window.BEALLITAS&&window.BEALLITAS.API_URL||"").trim();
 const ALAP=()=>({emelt:false,eIs:false,k:{},piszkos:false});
 const olvas=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
 const ir=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
 let kod=null,A=ALAP(),verzio=0,fut=false,idozito=null,allapot="",figyelo=()=>{},osszegzo=()=>({}),frissult=()=>{};
 const kulcs=()=>API?"tori2:"+kod:"tori2:proba";
 const jelez=a=>{allapot=a;figyelo(a)};
 const helyben=()=>ir(kulcs(),A);
 const csomag=k=>Object.fromEntries(Object.entries(k).map(([id,a])=>[id,[+!!a.ok,+!!a.segitseg,a.hibak||0,a.ido||0]]));
 function befesul(tavoli){let valt=false;for(const[id,[ok,s,h,ido]]of Object.entries(tavoli||{})){const a=A.k[id];if(!a||ido>a.ido){A.k[id]={ok:!!ok,segitseg:!!s,hibak:Math.max(h,a?.hibak||0),ido};valt=true}}return valt}
 const ujabbHelyben=t=>Object.entries(A.k).some(([id,a])=>!t?.[id]||a.ido>t[id][3]);
 async function hiv(torzs){
  const c=new AbortController(),t=setTimeout(()=>c.abort(),25000);
  try{/* text/plain: így a böngésző nem küld előzetes kérést, amelyet az Apps Script nem kezel */
   const r=await fetch(API,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(torzs),signal:c.signal});
   if(!r.ok)throw new Error(r.status);return await r.json()}finally{clearTimeout(t)}
 }
 function utemez(ms=1200){clearTimeout(idozito);idozito=setTimeout(kuld,ms)}
 async function kuld(){
  if(!API||!kod||fut||!A.piszkos)return;
  fut=true;jelez("mentes");const indulo=verzio,enKodom=kod;
  try{
   const v=await hiv({muvelet:"ment",kod:enKodom,k:csomag(A.k),osszegzes:osszegzo()});
   if(kod!==enKodom)return;
   if(!v.ok)throw new Error(v.hiba);
   const emeltValt=A.emelt!==v.emelt;A.emelt=v.emelt;
   const mas=befesul(v.k);
   /* ha más eszközről új válasz jött, az összesítőt is újra el kell küldeni */
   A.piszkos=verzio!==indulo||mas;helyben();
   if(mas||emeltValt)frissult();
   if(A.piszkos)utemez();else jelez("mentve");
  }catch(e){if(kod===enKodom){jelez("hiba");utemez(15000)}}
  finally{fut=false;if(kod&&A.piszkos&&allapot!=="hiba")utemez()}
 }
 async function belep(be){
  const k=be.trim().toUpperCase().replace(/[^A-Z0-9]/g,"").replace(/^(.{4})(.{4})$/,"$1-$2");
  if(!/^[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(k))return"A kód 8 karakterből áll, például: ABCD-2345.";
  const gyorsitott=olvas("tori2:"+k);let v=null;
  try{v=await hiv({muvelet:"betolt",kod:k})}catch(e){}
  if(v&&v.hiba==="ismeretlen_kod"){ir("tori2:utolso",null);return"Ezt a kódot nem ismerem. Ellenőrizd, vagy kérdezd meg a tanárodat."}
  if(!v||!v.ok){if(!gyorsitott)return"Most nem érem el a mentést. Ellenőrizd az internetet, és próbáld újra."}
  kod=k;A={...ALAP(),...gyorsitott};ir("tori2:utolso",k);
  if(v&&v.ok){A.emelt=v.emelt;befesul(v.k);A.piszkos=ujabbHelyben(v.k)||A.piszkos;helyben();jelez("mentve");if(A.piszkos)utemez()}
  else{jelez("hiba");utemez(15000)}
  return null;
 }
 async function frissit(){
  if(!API||!kod||fut)return;
  if(A.piszkos)return kuld();
  const enKodom=kod;
  try{const v=await hiv({muvelet:"betolt",kod:enKodom});if(kod!==enKodom||!v.ok)return;
   const e=A.emelt!==v.emelt;A.emelt=v.emelt;const m=befesul(v.k);helyben();jelez("mentve");if(m){A.piszkos=true;utemez()}if(m||e)frissult()}catch(e){}
 }
 if(API){addEventListener("online",()=>kuld());document.addEventListener("visibilitychange",()=>document.hidden?kuld():frissit())}
 else A={...ALAP(),...olvas("tori2:proba")};
 return{online:!!API,get A(){return A},get kod(){return kod},get allapot(){return allapot},
  utolsoKod:()=>olvas("tori2:utolso"),belep,
  valtozott(){verzio++;A.piszkos=!!API;helyben();if(API){if(allapot!=="hiba")jelez("mentes");utemez()}},
  beallitas(){helyben()},
  kuldMost:kuld,
  kilep(){ir(kulcs(),null);ir("tori2:utolso",null);kod=null;A=ALAP();clearTimeout(idozito);jelez("")},
  figyel(f,o,u){figyelo=f;osszegzo=o;frissult=u}};
})();
