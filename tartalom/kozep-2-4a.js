/* 2.4 A honfoglalás okai és menete; kalandozások (9. évf. tankönyv, 112–114. o.; 12. évf. 152–153. o.; középszintű érettségi 2025. okt. és 2026. máj.) */
(()=>{
const OSSZ=s=>"Összefoglalás, nem szó szerinti idézet – "+s;
const EREDETI=s=>"Eredeti részlet – "+s;
const KITALALT="Gyakorlásra írt élethelyzet (nem történeti forrás)";
const kep=(f,alt,fel)=>({kep:"img/"+f+".jpg",kepAlt:alt,kepFelirat:fel});
const q=(id,szint,fajta,tipus,tudas,k,x)=>({id,szint,fajta,tipus,tudas,k,...x,...(x.forrasSzoveg&&fajta.startsWith("Forrás")?{forrasKell:true}:{})});
const TER=kep("honf-terkep","Fekete-fehér domborzati vázlat a Kárpát-medencéről és keleti előteréről, a 9. századi hatalmak neveivel. Négy sorszám: 1. az északkeleti hegyvonulat egyik hágójánál; 2. délen, egy folyó mellett, a Bolgár Birodalom szélén; 3. a Kárpátoktól keletre, folyók közti síkságon; 4. északnyugaton, a Duna mentén, a Morva Fejedelemség szélénél.","A Kárpát-medence a honfoglalás idején (középszintű érettségi, 2026. május)");
const IJ=kep("ijak","Két fegyver képe. A: rövid, mindkét végén visszahajló íj nyílvesszővel. B: fatusára szerelt, vízszintesen álló íj, nyílpuska.","Két középkori lőfegyver (középszintű érettségi, 2025. október)");
const KAL=kep("kalandozas-terkep","Térkép Európáról a 9–10. században: a Kárpát-medencéből nyilak indulnak nyugatra, délnyugatra és délre; Augsburgnál csatajel évszámmal.","Magyar kalandozások, 9–10. század (9. évf. tankönyv, 114. o.)");

MODULOK.push({id:"honfoglalas-a",tema:"2.4-honfoglalas",cim:"A honfoglalás okai és menete",forras:"9. évf. tankönyv, 112–113. o.; 12. évf. tankönyv, 152. o.; középszintű érettségi, 2026. május",kerdesek:[
q("hf01","alap","Lexika","beir","A honfoglalás hagyományos éve","Melyik évre teszi a történeti hagyomány a honfoglalást?",{
 valasz:["895"],szam:true,minta:"895",
 tamp:"A 9. század utolsó évtizede.",magy:"A hagyomány 895-höz köti, de az eseménysor biztosan nem egy év alatt és nem egy hullámban zajlott le.",fun:"A millenniumot, az ezeréves évfordulót 1896-ban ünnepelték meg."}),
q("hf02","alap","Lexika","egy","A Kárpát-medence a honfoglalás előtt","Miért kedvezett a Kárpát-medence 9. századi helyzete a honfoglalóknak?",{
 v:["nem alakult ki itt egységes, erős államhatalom","a terület ekkor teljesen lakatlan volt","az Avar Birodalom hatalma csúcsán behívta őket","a frankok és a bolgárok örök békét kötöttek"],
 tamp:"Több kisebb hatalom osztozott a területen.",magy:"Az avar állam a 9. század elejére összeomlott. A térségen keleti frank függésben lévő szláv hatalmak és a bolgárok osztoztak, erős központi hatalom nélkül.",fun:"Az avarok a 6. században két hullámban érkeztek keletről."}),
q("hf03","alap","Forrás + ismeret","egy","A besenyő támadás","Mivel magyarázza a nyugati szerző a magyarok elindulását?",{
 forrasSzoveg:"„saját szállásaikból kiűzték a vele szomszédos népek, akiket besenyőknek hívnak”",forrasJel:EREDETI("Regino apát krónikája, 908; a magyarokról"),
 v:["külső támadás kényszerítette őket","örökségüket akarták visszaszerezni","a pápa hívta őket téríteni","a kazár uralkodó küldte őket nyugatra"],
 tamp:"Ki cselekszik a mondatban, és mit tesz?",magy:"Regino szerint a besenyők űzték el a magyarokat. A besenyőket a bolgárok (vagy a bizánciak) bérelték fel, válaszul a magyarok balkáni hadjáratára.",fun:"A támadás idején a magyar sereg egy része éppen hadjáraton volt."}),
q("hf04","alap","Forrás + ismeret","egy","Források összevetése","Miben tér el ez a magyarázat attól, amely szerint a besenyők űzték el a magyarokat?",{
 forrasSzoveg:"„az a hír járta, hogy annak az Attila királynak a földje”",forrasJel:EREDETI("Anonymus magyar krónikás, 1210 körül. A hét fejedelmi személy Pannóniát választotta, amelyről a szöveg ezt írja; Álmost Attila utódjának tartja."),
 v:["tudatos, jogos örökséget visszaszerző vállalkozásnak mutatja","menekülésnek, vereség utáni kényszerű lépésnek írja le","egy bizánci császár parancsának tulajdonítja","kereskedelmi útnak, harc nélküli vándorlásnak tartja"],
 tamp:"Kinek a földjére mennek, és milyen alapon?",magy:"Anonymus dicsőséges, jogos vállalkozásnak ábrázolja a honfoglalást: Attila örökségét veszik birtokba. A hun–magyar rokonságot azonban tudományos érvek nem támasztják alá.",fun:"Anonymus mintegy három évszázaddal az események után írt."}),
q("hf05","alap","Térkép + ismeret","egy","A pozsonyi csata helye","Aventinus szerint 907-ben a bajor sereg a Duna két partján indult a magyarok ellen, és vereséget szenvedett. Melyik szám jelöli az ütközet térségét?",{
 ...TER,v:["4.","1.","2.","3."],
 tamp:"A csatát egy nyugati, Duna menti városról nevezték el.",magy:"A 907-es pozsonyi csata helyét a 4. szám jelöli. A győzelem vitathatatlanná tette a honfoglalás sikerét.",fun:"Ez a feladat a 2026. májusi középszintű érettségi térképére épül."}),
q("hf06","alap","Térkép + ismeret","egy","A Vereckei-hágó","A hagyomány és a kutatás szerint a magyar törzsek elsősorban egy északkeleti hágón át érkeztek. Melyik szám jelöli ezt?",{
 ...TER,v:["1.","2.","3.","4."],
 tamp:"Északkelet.",magy:"A törzsek a Kárpátok északkeleti hágóin, valószínűleg elsősorban a Vereckei-hágón át érkeztek (1. szám).",fun:"A Vereckei-hágó ma Ukrajna területén van."}),
q("hf07","alap","Lexika","sorrend","A honfoglalás menete","Rakd sorba a megszállás fő állomásait!",{
 elemek:["az északkeleti területek és a Tiszántúl","Erdély, majd a Duna–Tisza köze","a Dunántúl, egy itáliai hadjáratról visszatérve","a pozsonyi győzelem a bajorok felett"],
 tamp:"Keletről nyugat felé haladtak.",magy:"Előbb a keleti területek kerültek magyar kézre, a Dunántúl csak később; 907-ben Pozsonynál a magyarok megvédték új hazájukat.",fun:"A honfoglalás során a meggyengült Morva Fejedelemséget is megdöntötték."}),
q("hf08","alap","Lexika","egy","Álmos és Árpád","Hogyan kapcsolódik Álmos és Árpád neve a honfoglaláshoz a tankönyv szerint?",{
 v:["kezdetben talán Álmos, a belső harcokban Árpád vezetett","Árpád indította meg, Álmos pedig a pozsonyi csatában győzött","Álmos egyedül vezette végig, Árpád csak évtizedekkel később született","mindkettőt a kazár uralkodó jelölte ki a Dunántúl kormányzására"],
 tamp:"Apa és fia.",magy:"A honfoglalást kezdetben talán még Álmos vezethette, a Kárpát-medencén belüli harcok már Árpádhoz kötődnek.",fun:"Árpádról kapta nevét az Árpád-ház, amely 1301-ig uralkodott."}),
q("hf09","plusz","Lexika","tobb","A magyarok mint segédcsapatok","Kiknek a szövetségeseként és ki ellen harcoltak a magyarok a 890-es években? A helyes párosításokat jelöld! Több jó válasz is van!",{
 jo:["a keleti frankokkal a morvák ellen","a morvákkal a frankok ellen","Bizánccal a bolgárok ellen"],
 rossz:["a bolgárokkal Bizánc ellen","a besenyőkkel a kazárok ellen"],
 tamp:"Három jó válasz van. Melyik háború váltotta ki a bosszút?",magy:"A térség uralkodói többször felbérelték a magyarokat. A bizánci szövetségben vívott bolgárellenes hadjáratra válaszul jött a besenyő támadás.",fun:"A magyarok már a 860-as években jártak a Kárpát-medencében: jól ismerték a terepet."}),
q("hf10","plusz","Lexika","egy","Törzsnevek a helységnevekben","Mire utalhat, hogy sok mai településnév őrzi a Nyék, Megyer, Tarján, Jenő, Kér vagy Keszi nevet?",{
 v:["a honfoglalók törzsek szerinti megtelepedésére","a későbbi vármegyék ispánjainak nevére","az első magyar püspökségek székhelyeire","a kalandozások során elfoglalt idegen városokra"],
 tamp:"Honnan ismerősek ezek a nevek?",magy:"Ezek törzsnevek. A megtelepedés törzsi (nemzetségi) keretekben történhetett.",fun:"A hetedik ilyen törzsnév a Kürtgyarmat."}),
q("hf11","plusz","Lexika","egy","Kettős honfoglalás elmélete","Mit állít László Gyula kettős honfoglalás elmélete?",{
 v:["a magyarok a 7. és a 9. század végén, két hullámban érkeztek","a magyarok egyszerre két irányból, északról és délről támadtak","a honfoglalást először Árpád, majd István király hajtotta végre","a honfoglalók előbb elhagyták, majd visszafoglalták Etelközt"],
 tamp:"Két érkezés, évszázados különbséggel.",magy:"Az elmélet szerint a korábban érkezettek alkották a köznépet, a kis létszámú 9. századi honfoglalók a vezetőket. Máig nem nyert igazolást.",fun:"László Gyula régész volt, és a honfoglalás korának népszerű kutatója."}),
q("hf12","plusz","Forrás + ismeret","sorrend","Források időrendje","Három forrás három eseményről szól. Rakd őket időrendbe a tartalmuk szerint!",{
 forrasSzoveg:["A) A bajorok hadat indítanak a magyarok ellen, ám a magyarok éjjel átkelnek a Dunán, és megsemmisítő csapást mérnek rájuk.","B) A hét vezér a népével a Havas-erdőn (a Kárpátokon) át a magyar földre érkezik, és először Munkácsot foglalja el.","C) A besenyőkkel vívott háborúban vereséget szenvedett magyarok egy része Levédiából nyugatra költözik."],
 forrasJel:[OSSZ("Aventinus bajor történetíró, 16. század"),OSSZ("Anonymus, 13. század"),OSSZ("Bíborbanszületett Konstantin bizánci császár, 10. század")],
 elemek:["C) elköltözés Levédiából","B) átkelés a Kárpátokon","A) a bajorok veresége"],
 tamp:"A szerzők kora nem számít: a leírt eseményeket rendezd!",magy:"A helyes sorrend C, B, A: előbb a költözés Levédiából (Etelközbe), aztán az átkelés a Kárpátokon, végül a 907-es csata.",fun:"Ez a 2026. májusi középszintű érettségi egyik feladata volt. A legkésőbb élt szerző írta le a legkésőbbi eseményt, de ez nem törvényszerű."}),
q("hf13","nehez","Forrás + ismeret","egy","A fehér ló mondája","Miért igyekszik a monda egy ajándék elfogadásával magyarázni a föld birtokbavételét?",{
 forrasSzoveg:"A magyarok díszesen felszerszámozott fehér lovat küldenek a morva fejedelemnek, cserébe földet, füvet és vizet kérnek. A fejedelem ezt megadja. Árpád ezután azt üzeni: a föld, a fű és a víz az övék, tehát minden az övék.",forrasJel:OSSZ("Képes krónika, 14. század"),
 v:["a hódítást jogszerű megszerzésként akarja bemutatni","azt bizonyítja, hogy a magyarok harc nélkül, pénzért vásárolták meg Erdélyt","a magyarok és a morvák tartós, egyenrangú szövetségét akarja ünnepelni","azt hangsúlyozza, hogy Árpád hűbéresként szolgálta a morva fejedelmet"],
 tamp:"Mit „igazol” a történet?",magy:"A monda jogalapot teremt: a másik fél maga „adta át” a földet. A régi jogszokásokban a föld, a víz, a fű átadása a birtokbaadás jelképe lehetett. A monda nem hiteles eseménytörténet, hanem a későbbi kor magyarázata.",fun:"A Képes krónika évszázadokkal a honfoglalás után készült."}),
q("hf14","nehez","Gondolkodtató","egy","Menekülés vagy tervszerű költözés?","Melyik értékelés veszi leginkább figyelembe az összes ismert tényt a Kárpát-medencébe költözésről?",{
 v:["a terület ismert volt, a döntést pedig a besenyő támadás siettethette","teljesen váratlan menekülés volt egy addig soha nem látott, ismeretlen vidékre","évtizedekkel korábban pontosan rögzített terv volt, amelyre a támadás nem hatott","a magyarok sosem akartak maradni, csak egy bajor megbízás miatt érkeztek"],
 tamp:"Gondolj a 862 óta ismert hadjáratokra és a 890-es évek eseményeire!",magy:"A magyarok a korábbi hadjáratokból jól ismerték a Kárpát-medencét. A besenyő támadás közrejátszhatott abban, hogy a hazatérő sereg a beköltözés mellett döntött: a kényszer és az előkészítettség nem zárja ki egymást.",fun:"Az első feljegyzett magyar hadjárat a Kárpát-medencében 862-ben volt."}),
q("hf15","nehez","Gondolkodtató","egy","A pozsonyi csata jelentősége","Miért tekinthető a 907-es pozsonyi csata a honfoglalás lezárásának?",{
 v:["a magyarok megvédték új hazájukat a visszahódítási kísérlettel szemben","ekkor foglalták el először a Vereckei-hágót és a Tiszántúl egész vidékét","a győzelem után a magyar törzsek végleg felhagytak minden külföldi hadjárattal","a csatát követően a bajorok elismerték Árpádot német-római császárnak"],
 tamp:"Ki támadott, és mit akart?",magy:"A keleti frank uralkodó és az egyház által támogatott bajor seregek a Dunántúlt akarták visszaszerezni. A magyar győzelem vitathatatlanná tette a honfoglalást. A kalandozások ezután is folytatódtak.",fun:"A csata ismert részletes leírásainak egyike, Aventinusé, évszázadokkal későbbi."})
]});

MODULOK.push({id:"kalandozas",tema:"2.4-honfoglalas",cim:"Kalandozások és lovasíjász harcmód",forras:"9. évf. tankönyv, 113–115. o.; 12. évf. tankönyv, 153. o.; középszintű érettségi, 2025. október",kerdesek:[
q("kz01","alap","Kép + ismeret","egy","A reflexíj","A két kép közül melyik mutatja a 10. századi magyarok legjellemzőbb fegyverét?",{
 ...IJ,v:["az A, a visszacsapó (reflex-) íj","a B, a nyílpuska","mindkettő egyformán jellemző volt","egyik sem: a magyarok nem íjjal harcoltak"],
 tamp:"Melyikkel lehet vágtató lóról gyorsan lőni?",magy:"A rövid, rugalmas reflexíj lóhátról is gyorsan használható volt. A nyílpuska lassan tölthető fegyver.",fun:"Ez a feladat a 2025. őszi középszintű érettségiben is szerepelt."}),
q("kz02","alap","Forrás + ismeret","egy","A lovasíjász taktika","Melyik harci fogást nevezi meg a bizánci császár leírása?",{
 forrasSzoveg:"„a színlelt meghátrálásban és visszafordulásban”",forrasJel:EREDETI("Bölcs Leó bizánci császár: Taktika. A szerző szerint a magyarok többek között ebben „lelik kedvüket”."),
 v:["tettetett menekülés, majd ellentámadás","zárt sorokban, gyalogosan vívott közelharc","a várak hosszas, ostromgépes körülzárása","tengeri átkarolás hadihajókkal"],
 tamp:"Mi történik a „meghátrálás” után?",magy:"A megfutamodást színlelő lovasok az üldöző ellenfelet megbontották, majd visszafordultak és lecsaptak rá.",fun:"Leó azt is írja, hogy a harcosok többsége kétféle fegyvert viselt: kopját és íjat."}),
q("kz03","alap","Térkép + ismeret","tobb","A hadjáratok irányai","Mely területekre vezettek a térkép nyilai szerint a hadjáratok? Több jó válasz is van!",{
 ...KAL,jo:["a Keleti Frank Királyság területére","az Itáliai Királyságba","a Bizánci Birodalom irányába"],
 rossz:["a Kijevi Rusz északi vidékeire","Skandinávia belsejébe"],
 tamp:"Kövesd a nyilak hegyét! Három jó válasz van.",magy:"A hadjáratok főleg nyugat, délnyugat (Itália) és dél (Bizánc) felé irányultak.",fun:"Egyes csapatok a mai Spanyolország területéig is eljutottak."}),
q("kz04","alap","Térkép + ismeret","egy","A leggyakoribb célpont","Melyik területet támadták meg a magyarok a leggyakrabban?",{
 ...KAL,v:["a német területeket","a Bizánci Birodalmat","a későbbi Franciaország területét","a Kordovai Kalifátust"],
 tamp:"A térkép a fő irányokat mutatja: hová indul a legtöbb, és ki a szomszéd?",magy:"A javítási útmutató szerint a német területeket érte a legtöbb támadás. Ezek a legközelebbi nyugati szomszédok voltak.",fun:"A kérdés a 2025. őszi középszintű érettségi feladatából származik, ott részletesebb térkép segített."}),
q("kz05","alap","Lexika","tobb","A hadjáratok céljai","Mi lehetett a kalandozó hadjáratok célja? Több jó válasz is van!",{
 jo:["zsákmány és adó szerzése","külföldi uralkodók szövetségeseként harcolni","a lehetséges támadások megelőzése, felderítés"],
 rossz:["a megtámadott népek megtérítése","a megtámadott országokba való átköltözés"],
 tamp:"Három jó válasz van.",magy:"A magyarokat gyakran a nyugati belháborúk résztvevői bérelték fel; a hadjáratok zsákmányt és adót hoztak, és a védekezést, felderítést is szolgálhatták.",fun:"Honfoglalás kori sírokból itáliai pénzérmék is előkerültek."}),
q("kz06","alap","Lexika","egy","Kik indították a hadjáratokat?","Kinek az akciói voltak általában a kalandozások a 12.-es összefoglaló szerint?",{
 v:["a határ menti törzs- és nemzetségfőké","mindig a teljes törzsszövetség egységes seregéé","a magyar király által toborzott zsoldosoké","a bizánci császár magyar tisztjeié"],
 tamp:"Mennyire volt ekkor erős a központi hatalom?",magy:"A hadjáratok általában a határ menti törzs- és nemzetségfők önálló vállalkozásai voltak.",fun:"A törzsfők a maguk szállásterületén nagy önállósággal uralkodtak."}),
q("kz07","alap","Lexika","egy","A kalandozások vége","Melyik fordulat után értek fokozatosan véget a nyugati kalandozások?",{
 e:true,v:["a 955-ös augsburgi vereség után","a 907-es pozsonyi győzelem után","a tatárjárás (1241–1242) után","az Aranybulla (1222) kiadása után"],
 tamp:"Az egységesülő német állam győzelme.",magy:"Az egységesülő német állam, majd Bizánc is visszaverte a támadásokat; a 955-ös augsburgi vereség után a kalandozások fokozatosan abbamaradtak.",fun:"A békülékeny politikát Géza fejedelem folytatta, aki 973-ban követeket küldött I. Ottóhoz."}),
q("kz08","alap","Lexika","egy","Miért sikerültek sokáig?","Mi magyarázza legjobban a hadjáratok kezdeti sikereit?",{
 v:["a gyors lovas mozgás, az íj és a váratlan harci fogások","a nehézpáncélos lovagság és a kőből épített várrendszer","a hatalmas hadiflotta és a kikötők hosszú ostroma","a magyar sereg jóval nagyobb létszáma Európa összes hadánál"],
 tamp:"Gondolj a nomád lovas harcmódra!",magy:"A gyorsaság, a reflexíj és a színlelt meghátrálás a korabeli nyugati seregek számára szokatlan volt. Ehhez a széttagolt, belháborúkkal küzdő ellenfelek is hozzájárultak.",fun:"Több környékbeli állam adófizetésre kényszerült."}),
q("kz09","plusz","Lexika","egy","Az augsburgi csata","Mikor volt az augsburgi csata?",{
 e:true,v:["955-ben","907-ben","973-ban","997-ben"],
 tamp:"A 10. század közepén.",magy:"955-ben a magyarok súlyos vereséget szenvedtek Augsburg mellett.",fun:"A győztes I. Ottót 962-ben császárrá koronázták."}),
q("kz10","plusz","Forrás + ismeret","egy","Az elnevezés vitája","Mi a nyelvész fő kifogása a „kalandozás” szó ellen?",{
 forrasSzoveg:"A szó jelentése lekicsinylő (bolyongás, csavargás), ezért méltatlan az új hazát építő nép sorsdöntő hadi vállalkozásaira; helyette a „hadakozás” kifejezést javasolja.",forrasJel:OSSZ("Király Péter nyelvész, 2000"),
 v:["a szó jelentése negatív, komolytalan hangulatú","a szó szerinte csak a tengeri utakra alkalmazható","a hadjáratok a valóságban soha nem történtek meg","a szót a középkori ellenfelek találták ki gúnyból"],
 tamp:"Mit mond a szó hangulatáról?",magy:"A vita a megnevezés értékítéletéről szól. Ezért használják a „támadó hadjáratok” kifejezést is; az érettségin mindkettő előfordul.",fun:"A 2025. őszi érettségi feladata a két megnevezést együtt használta."}),
q("kz11","plusz","Forrás + ismeret","par","Történészi magyarázatok","Párosítsd a magyarázatot azzal, amit a hadjáratok fő mozgatójának tart!",{
 forrasSzoveg:["1. A pásztorkodás nem tudta eltartani a felduzzadt katonai kíséreteket, ezért a törzsfők emberrabló hadjáratokkal szereztek munkaerőt.","2. Egy szűk főnöki réteg a hadjáratokban a további meggazdagodás fő forrását látta, és körülötte katonai kíséret formálódott."],
 forrasJel:[OSSZ("Molnár Erik történész, 1949"),OSSZ("Kristó Gyula történész, 1986")],
 parok:[["1. magyarázat","a kíséret eltartásához szükséges munkaerő hiánya"],["2. magyarázat","az elit vagyonának és hatalmának gyarapítása"]],
 tamp:"Az egyik a megélhetésből, a másik a hatalmi törekvésből indul ki.",magy:"A történészek ugyanazt a jelenséget eltérő társadalmi okokkal magyarázzák. Az elméleteket a kutatás vitatja és felülvizsgálja.",fun:"Györffy György szerint a kalandozó harcosok zömmel a középrétegből kerültek ki."}),
q("kz12","plusz","Lexika","egy","Magyar Nagyfejedelemség","Hogyan nevezzük a magyar államalakulatot a honfoglalástól a királyság megalapításáig tartó időben, a fejedelmek korában?",{
 e:true,v:["Magyar Nagyfejedelemség","Magyar Királyság","Kazár Kaganátus","Morva Fejedelemség"],
 tamp:"Az uralkodó címe segít.",magy:"A 10. században az Árpád-házi fejedelmek nem tudták hatalmukat az egész Magyar Nagyfejedelemség felett érvényesíteni; ez Géza idején változott.",fun:"A királyság 1000-ben (vagy 1001 elején), István koronázásával jött létre."}),
q("kz13","nehez","Forrás + ismeret","egy","Értékelés a kor mércéjével","Melyik állítás fejezi ki leginkább a régész álláspontját?",{
 forrasSzoveg:"A hadjáratok katonai teljesítménye kiemelkedő, de a civilek lemészárlására és a templomok felégetésére nem lehet büszkének lenni. A tetteket a korszellem alapján kell megítélni: a magyar sereg nem volt civilizálatlanabb a korabeli arab, viking vagy frank harcosoknál.",forrasJel:OSSZ("Gáll Erwin régész, 2019"),
 v:["elismeri a katonai sikert, de elutasítja a pusztítás dicsőítését","szerinte a pusztítás is a nemzeti büszkeség jogos forrása","szerinte a magyarok a kor legkegyetlenebb harcosai voltak","szerinte a hadjáratokról a források hiányában nem lehet ítélni"],
 tamp:"Két dolgot választ szét. Melyeket?",magy:"A régész elválasztja a katonai teljesítmény elismerését az erkölcsi dicsőítéstől, és a korabeli viszonyokhoz mér.",fun:"A történeti értékelés egyik alapelve, hogy a kor viszonyait is figyelembe vesszük, de ez nem teszi láthatatlanná az áldozatokat."}),
q("kz14","nehez","Gondolkodtató","egy","Források nézőpontja","A kalandozásokról sok korabeli adat nyugati kolostorok írástudóitól származik. Milyen következtetés a leginkább megalapozott?",{
 v:["az áldozatok nézőpontja erős, ezért más forrásokkal is össze kell vetni","a nyugati leírások mind koholmányok, ezért egyetlen adatuk sem használható","a szerzetesek semlegesek voltak, így leírásaikat ellenőrizni sem szükséges","a régészeti leletek feleslegesek, mert az írott források mindent elmondanak"],
 tamp:"Ki írt, és mit élt át?",magy:"A kolostorok gyakran maguk is célpontok voltak. Leírásaik értékes, de elfogult nézőpontot is hordozhatnak; a forráskritika és a régészet együtt ad teljesebb képet.",fun:"Egy honfoglalás kori sírban talált itáliai érme például a másik oldalról „mesél” a hadjáratokról."}),
q("kz15","nehez","Gondolkodtató","egy","A változó környezet","Miért vált a 10. század második felére veszélyessé a hadjáratok folytatása?",{
 v:["megerősödött a német állam és Bizánc, 962-ben császárság jött létre","a környező országok ekkorra mind magyar uralom alá kerültek","a magyarok elveszítették minden lovukat egy nagy járványban","a pápa a magyar törzsfőket nevezte ki a nyugati határok őrévé"],
 tamp:"Hogyan változtak a szomszédok?",magy:"Az augsburgi vereség, a 962-ben létrejövő Német-római Birodalom és a megerősödő Bizánc új helyzetet teremtett. Ezt Géza fejedelem ismerte fel, és békülékeny politikába kezdett.",fun:"Géza 973-ban követeket küldött a quedlinburgi birodalmi gyűlésre."})
]});
})();
