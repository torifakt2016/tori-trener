(()=>{
const OSSZ=s=>"Összefoglalás, nem szó szerinti idézet – "+s;
const EREDETI=s=>"Eredeti részlet – "+s;
const kep=(f,alt,fel)=>({kep:"img/"+f+".jpg",kepAlt:alt,kepFelirat:fel});
const q=(id,szint,fajta,tipus,tudas,k,x)=>({id,szint,fajta,tipus,tudas,k,...x,...(x.forrasSzoveg&&fajta.startsWith("Forrás")?{forrasKell:true}:{})});
const TERKEP=kep("lajos-kulpolitika","Térkép I. Lajos külpolitikájáról: nápolyi hadjáratok (1347–48, 1350–52), perszonálunió Lengyelországgal (1370–1382), hűbéri függés alá vett területek a Balkánon és keleten","I. (Nagy) Lajos külpolitikája – 9. évfolyamos tankönyv");

MODULOK.push({id:"lajos",tema:"2.6-lajos",cim:"I. (Nagy) Lajos: hadjáratok és az 1351. évi törvények",forras:"9. évf. tankönyv, 140–142. o.; 12. évf. tankönyv; 2025. májusi emelt szintű feladatsor",kerdesek:[
q("nl01","alap","Forrás + ismeret","egy","a nápolyi hadjáratok oka","Mire adott okot a forrásban leírt gondolat?",{forrasSzoveg:"bánatában bosszúra gondolt",forrasJel:EREDETI("Thuróczy János krónikája Lajosról, öccse, András meggyilkolása után (2025. májusi emelt szintű feladatsor)"),
v:["A Nápolyi Királyság elleni hadjáratokra","A Velence elleni dalmáciai háború lezárására","Az 1351. évi országgyűlés feloszlatására","A lengyel trón azonnali elfoglalására"],
tamp:"András hol élt és hol halt meg?",
magy:"Andrást a nápolyi trónért folyó küzdelemben meggyilkolták; a gyanú feleségére, Johannára terelődött. Lajos bosszúhadjáratot indított Nápoly ellen.",
fun:"Lajos a kor lovagi királyeszményét testesítette meg: harcias és mélyen vallásos volt."}),
q("nl02","alap","Térkép + ismeret","egy","a nápolyi hadjáratok eredménye",
"A térkép két hadjáratot jelöl Nápoly felé. Mi lett a végeredmény?",{...TERKEP,
v:["Lajos bevette Nápolyt, de tartósan nem tudta megtartani","Nápoly végleg a Magyar Királyság tartománya lett","Lajos el sem jutott Itáliáig, a hadsereg visszafordult","Nápolyt a törökök foglalták el, mielőtt Lajos odaért"],
tamp:"Egy távoli országot nehéz és drága megtartani.",
magy:"Lajos formálisan birtokba vette Nápolyt, de a többéves háborúskodás és az óriási költségek ellenére nem tudta megtartani.",
fun:"Az 1348-as nagy pestisjárvány is sújtotta a hadjárat idején Itáliát."}),
q("nl03","alap","Térkép + ismeret","tobb","a hűbéri függés alá vont területek",
"Mely területeket jelöl a térkép hűbéri függés alá vettként? (Három helyes!)",{e:true,...TERKEP,
jo:["Boszniát","Havasalföldet","Moldvát"],rossz:["Podóliát","a Német-római Birodalmat","a Litván Fejedelemséget"],
tamp:"Nézd meg a jelmagyarázat zöld színét!",
magy:"A zölddel jelölt területek: Bosznia, Havasalföld és Moldva (valamint Szerbia északi része és a vidini térség harcai). A függés sokszor csak névleges volt.",
fun:"Moldvából Lajos a tatárokat űzte ki, és egy időre befolyása alá vonta."}),
q("nl04","alap","Lexika","egy","a dalmáciai siker","Melyik hatalomtól hódította vissza I. Lajos Dalmáciát?",{
v:["Velencétől","Nápolytól","az Oszmán Birodalomtól","a Német-római Császárságtól"],
tamp:"Tengeri köztársaság, amellyel már Kálmán és I. Károly is küzdött.",
magy:"I. Lajos hosszas háborúban visszaszerezte Dalmáciát Velencétől.",
fun:"Dalmácia visszaszerzését az 1358-as zárai béke rögzítette."}),
q("nl05","alap","Lexika","egy","a lengyel–magyar perszonálunió","Hogyan lett I. Lajos lengyel király is?",{
v:["Egy korábbi egyezmény alapján örökölte gyermektelen nagybátyja, III. Kázmér trónját","Hadjárattal elfoglalta Krakkót, és a lengyel királyt fogságba ejtette Visegrádon","A lengyel rendek az 1351-es magyar országgyűlésen választották királyukká","Feleségül vette Kázmér lányát, aki a lengyel trón egyedüli örököse volt"],
tamp:"Az egyezményt még az apja kötötte.",
magy:"I. Károly megállapodása szerint a gyermektelen III. Kázmér után Lajos örökölte a lengyel koronát. A két országot a közös uralkodó kapcsolta össze.",
fun:"Lajos a lengyel ügyek intézésére anyját, Erzsébetet küldte, aki nem tudta elfogadtatni magát."}),
q("nl06","alap","Forrás + ismeret","egy","az ősiség törvénye","Mit mond ki a törvény a gyermektelenül meghaló nemes birtokáról?",{forrasSzoveg:"legközelebbi atyafiaikra és nemzetségeikre háromoljanak",forrasJel:EREDETI("1351. évi törvény, a birtokok öröklésének szabálya"),
v:["A rokonságra száll, a nemes nem adhatja el és nem hagyhatja másra","Azonnal a legközelebbi kolostorra száll, a rokonok nem kapnak belőle","A nemes tetszése szerint bárkire, akár idegenre is hagyhatja végrendeletben","Mindig a királyi kincstárba kerül, akkor is, ha vannak élő rokonai"],
tamp:"Az „atyafi” rokont jelent. Mit jelent, hogy valami „rájuk háramlik”?",
magy:"A törvény eltörölte az Aranybullában adott szabad végrendelkezést: a birtok a nemzetségen belül marad. Ha a nemzetség kihal, a királyra száll vissza.",
fun:"Ez a szabály egészen 1848-ig érvényben volt."}),
q("nl07","alap","Lexika","egy","a kilenced","Mi volt a kilenced?",{
v:["A jobbágy terményadója a földesúrnak, amelynek szedését a törvény kötelezővé tette","Az egyháznak fizetett pénzadó, amelyet minden nemes saját jövedelméből adott","A király által a külföldi kereskedőkre kivetett vám a határon","A városok éves ajándéka a királynak a vásártartás jogáért cserébe"],
tamp:"A neve arányt jelöl, és a tized után szedték.",
magy:"A kilenced a jobbágy terményadója volt a földesúrnak. Kötelező szedése a köznemeseket védte: a nagyurak nem csábíthatták el jobbágyaikat az adó elengedésével.",
fun:"A tizedet a püspökség, a kilencedet a földesúr kapta."}),
q("nl08","alap","Forrás + ismeret","egy","az egy és ugyanazon szabadság elve","Mit mond ki a törvény a nemesekről?",{forrasSzoveg:"egyetemlegesen egy és ugyanazon szabadsággal éljenek",forrasJel:EREDETI("1351. évi törvény az ország határai közt, a hercegi tartományokban élő nemesekről is"),
v:["Az ország minden valódi nemesét azonos nemesi jogok illetik meg","Minden lakost, a jobbágyokat is egyenlő jogok illetik meg","A bárókat a köznemeseknél több szavazati jog illeti meg","A nemesek szabadsága csak egyetlen vármegyében érvényes"],
tamp:"Kikről szól a mondat, és mi a közös bennük?",
magy:"Az „egy és ugyanazon szabadság” elve a nemesség jogi egységét erősítette; eredetileg a szlavóniai birtokosokra is kiterjesztette a nemesi kiváltságokat. A jobbágyokra nem vonatkozott.",
fun:"A jogi egység ellenére a bárók és a köznemesek vagyoni helyzete nagyon különböző maradt."}),
q("nl09","plusz","Lexika","par","I. Lajos korának emelt szintű adatai","Párosítsd!",{e:true,
parok:[["1342–1382","I. Lajos uralkodása"],["1370","a lengyel–magyar perszonálunió kezdete"],["ősiség","a nemesi birtok nemzetségen belül tartásának szabálya"],["Krakkó","a lengyel királyi udvar városa"]],
tamp:"Az uralkodási évek kezdete egybeesik I. Károly halálával.",
magy:"I. Lajos 1342-től 1382-ig uralkodott, 1370-től lengyel király is volt.",
fun:"Lajos halála után kisebbik lánya, Hedvig a lengyel trónra került."}),
q("nl10","plusz","Forrás + ismeret","sorrend","a Thuróczy-részletek időrendje","Állítsd időrendbe a krónika három részletét a bennük leírt események szerint!",{e:true,forrasSzoveg:["A) Lajos seregével visszatért Itália tartományain át; uralkodása idején az országban pestis is pusztított.","B) Lajos király öccse halála miatt gyászolt, és elhatározta, hogy a gaztett nem maradhat büntetlenül.","C) A lengyel király Visegrádra jött Károly királyhoz, és Lengyelországot Lajosra hagyta."],forrasJel:[OSSZ("Thuróczy János krónikája (2025. májusi emelt szintű feladatsor)"),OSSZ("ugyanonnan"),OSSZ("ugyanonnan")],
elemek:["C","B","A"],
tamp:"Figyeld meg, melyik részletben él még Károly király!",
magy:"A C) még Károly életében történt, a B) András meggyilkolása (1345) után, az A) a nápolyi hadjáratról való visszatéréskor. Helyes sorrend: C, B, A.",
fun:"A lengyel trónra vonatkozó megállapodás évtizedekkel később, 1370-ben valósult meg."}),
q("nl11","plusz","Lexika","egy","a törvények kiadásának háttere","Milyen körülmények között adta ki I. Lajos az 1351-es törvényeket?",{
v:["A nápolyi háborúk sikertelensége és a pestis miatti elégedetlenség idején","A tatárjárás utáni újjáépítés idején, a várépítések ösztönzésére","A várnai vereség után, a törökök elleni nemesi felkelés meghirdetésekor","A lengyel trón elfoglalása után, a lengyel nemesség követelésére"],
tamp:"Mi történt Magyarországon és Európában a 14. század közepén?",
magy:"A sikertelen nápolyi hadjáratok és a pestisjárvány hatására a király a nemesség kedvében járt: megerősítette az Aranybullát, bevezette az ősiséget és a kötelező kilencedet.",
fun:"A 2025. májusi emelt szintű feladat is erre a kapcsolatra kérdezett rá."}),
q("nl12","plusz","Lexika","egy","a Szent Korona-tan","Mit mondott ki a 16. század elején Werbőczy István által megfogalmazott Szent Korona-tan?",{
v:["A király hatalma a koronázásból fakad, és az államhatalomban a nemességnek is része van","A király hatalma korlátlan, a nemesség semmiféle beleszólást nem kaphat az ügyekbe","Az ország minden lakója, a jobbágyok is a Korona egyenjogú tagjai és választói","A korona a pápa tulajdona, a király csak a pápa hűbéreseként viselheti azt"],
tamp:"Ki a Korona „tagja” e felfogás szerint?",
magy:"A tan szerint a király nem saját jogán, hanem a koronázás révén uralkodik, és az államhatalom gyakorlásában a nemesség is részt vesz.",
fun:"A tant a Hármaskönyv (Tripartitum) rögzítette."}),
q("nl13","nehez","Forrás + ismeret","egy","az Aranybulla és az 1351-es törvények viszonya","Az 1351-es törvény az Aranybulla egyik cikkelyét kihagyta a megerősítésből. Hogyan változott a nemes joga?",{forrasSzoveg:"Az Aranybulla szerint a fiú nélkül meghaló serviens birtoka egy részéről szabadon rendelkezhetett; 1351-ben viszont a király kivette a megerősítésből azt a cikkelyt, amely a szabad eladományozást engedte.",forrasJel:OSSZ("az Aranybulla (1222) és az 1351. évi törvény alapján"),
v:["Szűkült: a szabad rendelkezés helyett a rokonság öröklési joga érvényesült","Bővült: ezentúl a nemes bárkire, külföldiekre is szabadon hagyhatta a birtokot","Nem változott: mindkét törvény ugyanazt a szabad végrendelkezést írta elő","Megszűnt a nemesi birtok: minden föld azonnal a jobbágyoké lett"],
tamp:"Hasonlítsd össze, ki dönt a birtok sorsáról 1222-ben és 1351-ben!",
magy:"1222-ben a birtokos (bizonyos korlátokkal) rendelkezhetett, 1351-ben az ősiség a nemzetségen belül tartotta a birtokot. Ez a családi birtok védelmét szolgálta, de gátolta a föld szabad forgalmát.",
fun:"A 19. századi reformkorban az ősiség a polgári átalakulás egyik fő akadályának számított."}),
q("nl14","nehez","Gondolkodtató","egy","a „három tenger mosta” állítás kritikája","Gyakran hallani, hogy Nagy Lajos Magyarországát három tenger mosta. Miért vitatható ez?",{
v:["Lengyelország csak személyében kapcsolódott, a balkáni és keleti hűbéri függés pedig gyakran névleges volt","Teljesen igaz: Lajos egész Európát egyetlen, központilag igazgatott magyar vármegyerendszerbe szervezte","Azért hamis, mert Lajos idején Magyarország még Dalmáciát sem birtokolta soha, egyetlen évig sem","Azért hamis, mert a perszonálunió azt jelenti, hogy Lengyelország megszűnt, és magyar megyékre oszlott"],
tamp:"Különböztesd meg a saját területet, a perszonáluniót és a hűbéri függést!",
magy:"A Balti-tenger a perszonálunióban lévő Lengyelországgal, a Fekete-tenger a (sokszor névleges) hűbéri függéssel kapcsolható össze. Ezek nem a Magyar Királyság területei voltak.",
fun:"A tankönyv is feladatként kéri a „közkeletű vélekedés” megvizsgálását."}),
q("nl15","nehez","Gondolkodtató","egy","a köznemesség érdeke","Miért szolgálta a köznemesség érdekét a kilenced kötelező beszedése?",{
v:["A nagybirtokosok nem csábíthatták el a jobbágyokat a kilenced elengedésével","A köznemesek ezáltal maguk is mentesültek a katonai szolgálat alól","A kilencedet minden nagybirtokos a szomszédos köznemesnek volt köteles átadni","A köznemesek jobbágyai nem fizettek, a bárók jobbágyai viszont igen"],
tamp:"Gondolj a jobbágyok költözési jogára. Hova mennének szívesebben?",
magy:"Ha mindenki köteles beszedni a kilencedet, a gazdag nagybirtokos nem ígérhet kedvezőbb terheket. Így a munkaerőért folyó versenyben a köznemes nem marad hátrányban.",
fun:"A törvény azt is kimondta: aki nem szedi be, attól a király szedi be a saját javára."})
]});
})();
