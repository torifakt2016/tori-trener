(()=>{
const OSSZ=s=>"Összefoglalás, nem szó szerinti idézet – "+s;
const EREDETI=s=>"Eredeti részlet – "+s;
const q=(id,szint,fajta,tipus,tudas,k,x)=>({id,szint,fajta,tipus,tudas,k,...x,...(x.forrasSzoveg&&fajta.startsWith("Forrás")?{forrasKell:true}:{})});

MODULOK.push({id:"szu-a",tema:"5.4-szu",cim:"A Szovjetunió létrejötte és a pártállam",forras:"11. évf. tankönyv, 94–97. o.",kerdesek:[
q("sa01","alap","Lexika","par","a diktatúra fogalmai","Párosítsd a fogalmakat a jelentésükkel!",{
parok:[["egypártrendszer","egyetlen párt gyakorolja a hatalmat, más párt nem működhet"],["személyi kultusz","a vezető mesterségesen felnagyított, mindenhol jelen lévő tisztelete"],["koncepciós per","előre megírt forgatókönyvű, hamis vádakra épülő bírósági eljárás"],["totális állam","a társadalom minden területét ellenőrző, korlátlan diktatúra"]],
tamp:"A „koncepció” itt előre kitalált tervet jelent.",
magy:"Ezek a kerettanterv kulcsfogalmai a sztálini diktatúra és a totális államok tárgyalásához.",
fun:"A „koncepciós per” szó a magyar köznyelvbe is beépült: hamis vádra épülő eljárást jelent."}),
q("sa02","alap","Lexika","beir","a Szovjetunió megalakulása","Melyik évben alakult meg a Szovjetunió?",{
valasz:["1922"],minta:"1922",szam:true,
tamp:"A polgárháború bolsevik győzelmének éve.",
magy:"A Szovjetuniót 1922-ben kiáltották ki: eredetileg négy tagköztársaság alkotta, számuk később tucatnyira nőtt.",
fun:"A főváros újra Moszkva lett, Pétervár helyett."}),
q("sa03","alap","Lexika","egy","az utódlási harc","Ki került ki győztesen Lenin 1924-es halála után az utódlási harcból?",{
v:["Joszif Sztálin","Lev Trockij","Alekszandr Kerenszkij","Nyikita Hruscsov"],
tamp:"A párt főtitkára volt, még Lenin életében.",
magy:"Sztálin a párt főtitkáraként legyőzte Trockijt, és a Szovjetunió egyeduralkodója lett.",
fun:"Sztálin valódi neve Joszif Visszarionovics Dzsugasvili volt, grúz származású."}),
q("sa04","alap","Lexika","egy","az új gazdaságpolitika","Mi volt Lenin új gazdaságpolitikájának (NEP) lényege?",{
v:["Újra engedélyezték a termények piaci eladását és a kisipari magántulajdont", "Megszüntették a földosztást, és minden földet kolhozokba vontak a parasztoktól", "Teljes mértékben államosították a kisipart és a kiskereskedelmet is, piac nélkül", "Külföldi tőkések kaptak engedélyt a szovjet nehézipar átvételére és irányítására"],
tamp:"A hadikommunizmus után enyhítettek a szigoron.",
magy:"Lenin a hadikommunizmus éhínsége és parasztlázadásai után engedélyezte a piaci értékesítést és a kisipari-kiskereskedelmi magántulajdont.",
fun:"Sztálin hatalma megerősítése után felhagyott az új gazdaságpolitikával."}),
q("sa05","alap","Lexika","egy","a „szocializmus egy országban”","Mit ígért Sztálin a világforradalom elmaradása után?",{
v:["Hogy a kommunizmust egyetlen országban is fel lehet építeni","Hogy a Vörös Hadsereg elindítja a világforradalmat Nyugat-Európában","Hogy a Szovjetunió visszatér a piacgazdasághoz a gazdasági növekedésért","Hogy a hatalmat a pártfőtitkártól visszaadja a szovjeteknek"],
tamp:"A cél a modernizáció volt, nem a forradalom exportálása.",
magy:"Sztálin a gazdaság modernizációjával akarta felépíteni a kommunizmust az egy országban, vagyis a Szovjetunióban.",
fun:"Trockij ezzel szemben a világforradalom folytatását tartotta szükségesnek."}),
q("sa06","alap","Lexika","csoport","a hatalmi szervek","Melyik hatalmi ághoz vagy területhez tartozik az intézmény vagy tisztség?",{csoportok:["Törvényhozás","Végrehajtás (kormány)","Pártvezetés"],
elemek:[["szovjetkongresszus",0],["népbiztosok tanácsa",1],["miniszterelnök",1],["Politikai Bizottság",2],["főtitkár",2]],
tamp:"A főtitkár a párt, nem az állam tisztsége volt.",
magy:"Az állami szervek mellett működött a pártvezetés (Politikai Bizottság, Központi Bizottság, főtitkár), és a valódi döntések itt születtek.",
fun:"Sztálin a főtitkári poszton keresztül, a pártot irányítva szerezte meg a valódi hatalmat."}),
q("sa07","alap","Forrás + ismeret","egy","a nemzetiségi politika","Lenin 1919-ben a nemzetiségi kérdésről is beszélt. Mit fejez ki a mondat az orosz népek egymáshoz való viszonyáról?",{forrasSzoveg:"ki akarjuk iktatni annak az átkozott múltnak az emlékét is",forrasJel:EREDETI("Lenin, 1919"),
v:["A cári nagyorosz elnyomás elutasítását, a népek egyenjogúságát", "A nemzetiségi területek visszafoglalását a régi cári határokon belül", "A nemzetiségek beolvasztását a nagyorosz nyelvű kultúrába a birodalomban", "A nemzetiségi vezetők kiszorítását az új állami szervekből és a pártból"],
tamp:"Lenin szerint az új hatalom szakít a cári birodalom nagyorosz elnyomó múltjával.",
magy:"Lenin a nemzetiségi egyenjogúságot hirdette, és elhatárolódott a cári nagyorosz nacionalizmustól. A szovjet állam később többnemzetiségű szövetségi államként jött létre.",
fun:"Leningrád a Szovjetunió megalakulása után kapta a nevét Lenin tiszteletére, korábban Petrográdnak hívták."}),
q("sa08","alap","Forrás + ismeret","egy","az 1936-os alkotmány","Mit mutat a részlet a kommunista párt helyzetéről?",{forrasSzoveg:"a dolgozó nép valamennyi állami és társadalmi szervezetének vezető ereje",forrasJel:EREDETI("A Szovjetunió alkotmánya, 1936, a pártról szóló cikk"),
v:["Minden szervezet fölött álló irányító erő, vagyis egypárti uralom volt","Egy a több egyenrangú politikai erő között, a választók döntése szerint","Csak a munkásszervezeteket irányíthatta, az államot nem","Kizárólag tanácsadó testület volt, döntési joga nélkül"],
tamp:"Mit jelent az, hogy „minden szervezet vezető ereje”?",
magy:"Az alkotmányban rögzítették a párt vezető szerepét, ami az egypártrendszer és a pártállam jogi kerete volt.",
fun:"A párt szerepét alkotmányba iktatni a diktatúra nyílt vállalását jelentette."}),

q("sa09","plusz","Lexika","egy","a politikai rendőrség","Mi volt a Cseka?",{e:true,
v:["A bolsevik politikai rendőrség, a későbbi NKVD és KGB elődje","A Vörös Hadsereg tábori vezérkara a polgárháborúban","A kolhozok felügyeletére létrehozott gazdasági hivatal","A bolsevik párt ifjúsági szervezete"],
tamp:"A „Cseka” a rendőrség nevének rövidítése.",
magy:"A politikai rendőrség neve változott: Cseka, OGPU, NKVD, KGB.",
fun:"Ugyanaz a szervezet több néven működött a Szovjetunió fennállása alatt."}),
q("sa10","plusz","Gondolkodtató","egy","a szabadságjogok látszata","Miért volt látszólagos az 1936-os alkotmány szabadságjogainak biztosítása?",{
v:["Mert a párt és a rendőrség mindent ellenőrzött, a jogok nem érvényesültek", "Mert az alkotmány csak a külföldiekre vonatkozott, a szovjet polgárokra nem", "Mert a jogokat az alkotmány szövege már eleve csak a pártvezetőknek ígérte", "Mert a szovjetkongresszus a jogokat néhány hónap múlva hatályon kívül helyezte"],
tamp:"Mi történt azokkal, akik tényleg élni próbáltak a szólásszabadsággal?",
magy:"A jogok a papíron léteztek, de a diktatúra és a terror miatt a valóságban nem érvényesülhettek. Az egyesülési jog is csak a párt vezette tömegszervezetekre vonatkozott.",
fun:"Az 1936-os alkotmányt „a legdemokratikusabbnak” nevezték, miközben a nagy terror kezdődött."}),
q("sa11","plusz","Gondolkodtató","egy","a hamisított fényképek","Miért hamisíttatta Sztálin a fényképeket, és tüntette fel magát Lenin örökösének?",{
v:["Lenin tekintélyével akarta igazolni hatalmát, és kiszorítani vetélytársait", "Hogy a külföldi hatalmak elismerjék a Szovjetunió megalakulását és a határait", "Mert Lenin kérte, hogy utóda minden ünnepi fényképen mellette álljon", "Hogy elrejtse a nyilvánosság elől a gazdasági tervek kudarcát és a hiányt"],
tamp:"A halott Lenin tisztelete óriási volt.",
magy:"Sztálin Lenin politikájának folytatójaként mutatta be magát, ezzel erősítette hatalmát a vetélytársakkal szemben.",
fun:"A Lenin és Sztálin közös képe a Sztálin-korszak egyik legtöbbet sokszorosított fotója lett."}),
q("sa12","plusz","Gondolkodtató","egy","a tömegszervezetek","Miért lépett be mégis a többség a párt által irányított tömegszervezetekbe?",{
v:["A tagság előnyökkel járt, a kimaradás hátrányokkal, bár elvileg önkéntes volt", "A tagságot törvény írta elő, aki nem lépett be, azt kivégezték vagy elítélték", "A tömegszervezetek az államtól és a pártól független érdekvédelmet nyújtottak", "Mert csak ezekben lehetett külföldre utazni vagy szabadon vallást gyakorolni"],
tamp:"Gondolj arra, mit jelentett kimaradni a lehetőségekből.",
magy:"A tagság elvileg önkéntes volt, de annyi előnnyel járt és a távolmaradás annyi hátránnyal, hogy a többség taggá vált. Így a párt ellenőrizte a társadalmat.",
fun:"Az úttörőmozgalom a cserkészet mintájára jött létre, de kommunista szellemű nevelést adott."}),

q("sa13","nehez","Forrás + ismeret","egy","a bolsevik módszerek","Lenin 1922-ben a hatalom módszeréről is írt az egyházi értéktárgyak elkobzásáról szóló levelében. Mit mutat a részlet a bolsevik hatalomgyakorlásról?",{forrasSzoveg:"azt a legerélyesebben és a lehető legrövidebb idő alatt kell végrehajtani",forrasJel:EREDETI("Lenin levele, 1922"),
v:["Az ellenállást brutális és gyors erőszakkal kell megtörni, az éhínséget pedig ki lehet használni","A hatalom a vallási közösségekkel tárgyalásos megegyezésre törekedett az éhínség idején","A párt meggyőzéssel akarta megnyerni az egyházat, és az erőszakot tiltotta","Az egyházi vagyont a bolsevikok kártalanítás fejében, önkéntesen vették át"],
tamp:"Lenin az éhínség pillanatát látta alkalmasnak az akcióra.",
magy:"Lenin szerint az éhínség pillanata teremti meg a parasztság szimpátiáját az egyházi vagyon elkobzásához. Az ellenállást olyan brutalitással kell megtörni, hogy azt évtizedekig ne felejtsék el.",
fun:"A levél szerint több száz millió, esetleg több milliárd aranyrubel értékű tőkéről volt szó."}),
q("sa14","nehez","Gondolkodtató","egy","a hatalmi harc","Melyik tényező segítette leginkább Sztálint a Trockijjal szembeni hatalmi harcban?",{
v:["Párttitkárként a pártapparátust irányította, és Lenin örökösének tüntette fel magát","Mint a Vörös Hadsereg parancsnoka, katonai erővel győzte le a vetélytársait","A parasztság ellenállása miatt a nép a személyes ígéreteit választotta","Külföldi hatalmak támogatták, és ez döntött a pártkongresszuson"],
tamp:"Ki irányította a Vörös Hadsereget, és ki a pártot?",
magy:"Sztálin a főtitkár tisztségéből a pártapparátust építette ki maga mögé. A Vörös Hadsereget a polgárháborúban Trockij vezette.",
fun:"Trockij később száműzetésbe kényszerült, Mexikóban gyilkolták meg 1940-ben."}),
q("sa15","nehez","Gondolkodtató","sorrend","a Szovjetunió korai évei","Állítsd időrendbe!",{
elemek:["A Vörös Hadsereg megalakítása","A NEP bevezetése","A Szovjetunió megalakulása","Lenin halála","Az első ötéves terv meghirdetése"],
tamp:"Az ötéves terv Sztálin hatalmának megerősödése után következett.",
magy:"1918 – 1921 – 1922 – 1924 – 1928.",
fun:"Az első ötéves terv indította el a nagyipari és a mezőgazdasági átalakítást."})
]});

MODULOK.push({id:"szu-b",tema:"5.4-szu",cim:"Tervgazdaság, kollektivizálás és terror",forras:"11. évf. tankönyv, 96–98. o.",kerdesek:[
q("sb01","alap","Lexika","par","a sztálini gazdaság fogalmai","Párosítsd a fogalmakat a jelentésükkel!",{
parok:[["kollektivizálás","a magángazdaságok megszüntetése, a föld közös vagy állami művelésbe vonása"],["tervgazdaság","az állam tervezi meg a termelést és a fogyasztást is"],["kulák","a kolhozba lépni nem akaró, önállóan gazdálkodó paraszt gúnyneve"],["Gulag","a kényszermunkatáborok rendszere"]],
tamp:"A „kollektív” közösségit jelent.",
magy:"Ezek a kerettanterv fogalmai: a sztálini gazdaságpolitika és a terror alapelemei.",
fun:"A „Gulag” eredetileg a táborokat irányító állami szerv rövidítése volt."}),
q("sb02","alap","Lexika","egy","az ötéves tervek","Mi volt az ötéves tervek fő célja?",{
v:["A nehézipar és az energiatermelés többszörösére növelése","A könnyűipar és a fogyasztási cikkek bővítése a lakosság számára","A mezőgazdasági termelők magánvállalkozásainak támogatása","A külkereskedelem megnyitása a nyugati piacok előtt"],
tamp:"Gondolj a bányászatra, a kohászatra és a gépgyártásra.",
magy:"A tervek a nehézipar és az energiatermelés többszörösére növelését tűzték ki célul, és lebontották gyárakra.",
fun:"A fizetéseket alacsonyan tartották, hogy a beruházásokra jusson pénz."}),
q("sb03","alap","Lexika","egy","az iparosítás finanszírozása","Honnan teremtette elő Sztálin az iparosításhoz szükséges tőkét?",{
v:["A mezőgazdaság kizsákmányolásából: olcsón felvásárolt terményeket exportáltak", "Nyugati hitelekből, amelyeket a háború utáni szovjet állam kapott a bankoktól", "A nehézipari termékek külföldi eladásából, nagy haszonnal, külföldi piacokon", "Az egyház és a nemesség elkobzott vagyonából, amely elegendő volt a tervekhez"],
tamp:"Az állam olcsón vásárolta fel a parasztok termését.",
magy:"A kolhozoktól az állam alacsony áron vette meg a terményeket, az exportból technológiát vásároltak.",
fun:"A földjét vesztett parasztság a városokba költözve az építkezések munkaerejévé vált."}),
q("sb04","alap","Lexika","beir","az ukrajnai éhínség","Mi a neve az 1930-as évek elején Ukrajnában kialakult mesterséges éhínségnek?",{
valasz:["holodomor"],minta:"holodomor",
tamp:"Ukrán szó, amely az éhhel való pusztítást jelenti.",
magy:"A holodomor idején a becslések szerint 3–7 millió ember halt éhen: erőszakkal elvették az élelmet és a vetőmagot.",
fun:"Több ország ma népirtásként ismeri el a holodomort."}),
q("sb05","alap","Lexika","egy","a Gulag","Mi volt a Gulag?",{
v:["A kényszermunkatáborok rendszere a Szovjetunióban","A pártvezetés titkos tanácsadó testülete Moszkvában","A kolhozok irányítására létrehozott állami hivatal","A Vörös Hadsereg tisztképző intézménye"],
tamp:"A foglyok bányákban, erdőkben, építkezéseken dolgoztak.",
magy:"A táborokat a Gulag nevű állami szerv irányította, a rendszer a büntetésen túl gazdasági szerepet is betöltött.",
fun:"A táborokban összesen 18 millió ember fordult meg."}),
q("sb06","alap","Lexika","csoport","gazdaság vagy terror","Melyik területhez tartozik az intézkedés?",{csoportok:["A gazdaságpolitika eszköze","A terror eszköze"],
elemek:[["ötéves terv",0],["kollektivizálás",0],["beszolgáltatási kötelezettség",0],["koncepciós per",1],["Gulag",1]],
tamp:"A kényszerítés itt a terrorhoz tartozik.",
magy:"A tervgazdaság és a kollektivizálás gazdasági intézkedés volt, a Gulag és a koncepciós perek a terror eszközei, bár a kollektivizálást is erőszakkal hajtották végre.",
fun:"A sztálini rendszerben a gazdaság és a terror szorosan összefonódott."}),
q("sb07","alap","Ábra + ismeret","egy","a Gulag gazdasági szerepe","A táblázat a Gulag rabjainak részesedését mutatja egyes nyersanyagok kitermeléséből az 1940-es években. Melyik nyersanyagnál volt a legnagyobb ez a részesedés?",{tabla:[["Nyersanyag","A Gulag rabjainak részesedése"],["ón","76%"],["arany","60%"],["nikkel","46%"],["kobalt","40%"],["króm","40%"],["fa","25%"]],
v:["Az ónnál","A fánál","A nikkelnél","A krómnál"],
tamp:"Keresd a legnagyobb százalékot.",
magy:"Az ón kitermelésének 76 százalékát a Gulag rabjai végezték; az aranynál 60, a nikkelnél 46 százalék volt a részesedésük. A nyersanyagok jórészt távoli, zord vidékeken voltak, a kitermelés embertelen körülmények között folyt.",
fun:"A rabmunka gazdasági jelentősége ellentmondásos: a kényszermunka drága és kevéssé hatékony volt."}),
q("sb08","alap","Lexika","egy","tervgazdaság és piacgazdaság","Miben különbözik a tervgazdaság a piacgazdaságtól?",{
v:["A termelést az állami tervhivatal határozza meg, nem a kereslet és a kínálat","A tervgazdaságban magántulajdonban vannak az üzemek, a piacgazdaságban az államéban","A piacgazdaságban az állam szabja meg az árakat és a termelési normákat","A tervgazdaságban szabadon lehet külföldre eladni, a piacgazdaságban nem"],
tamp:"Ki dönt a termelésről?",
magy:"A tervgazdaságban az állami tervhivatal mérte fel a szükségleteket és tervezte a termelést, a piacgazdaságban a kereslet és a kínálat alakítja.",
fun:"A tankönyv szerint a tervgazdaság arra a tévedésre épül, hogy a tervhivatal jobban felméri a szükségleteket, mint a piac."}),

q("sb09","plusz","Lexika","egy","a sztahanovizmus","Mi volt a sztahanovizmus?",{e:true,
v:["A munkások normatúlteljesítési versenye, amelyet a propaganda ösztönzött","A parasztok által alapított termelőszövetkezeti mozgalom","A kormány bérrendszere, amely a pártfunkcionáriusokat jutalmazta","Az ipari balesetek ellen kidolgozott munkavédelmi program"],
tamp:"A „norma” az előírt teljesítmény.",
magy:"A munkások egymással versengve igyekeztek túlteljesíteni a normát. Ez minőségromlást, pazarlást, sőt hazugságot eredményezett.",
fun:"A mozgalom névadója a hírhedt bányász, Alekszej Sztahanov volt."}),
q("sb10","plusz","Forrás + ismeret","egy","az ötéves terv plakátja","Mit sugall a korabeli plakát felirata a tervek teljesítéséről?",{forrasSzoveg:"2+2 plusz a munkások lelkesedése = 5",forrasJel:EREDETI("Korabeli szovjet plakát felirata, magyar fordításban"),
v:["Hogy a munkások lelkesedésével a terv a számítottnál is jobban teljesíthető","Hogy a terv teljesítése matematikai képtelenség, ezért elbukik","Hogy a kormány a munkások fizetését növelni akarja a terv teljesítése után","Hogy a gyárak az ötéves tervet két év alatt teljesíthetik"],
tamp:"A propaganda a lelkesedésre és az áldozatvállalásra épített.",
magy:"A plakát szerint a lelkesedés a tervet túlteljesíti. A tervgazdaság valójában a norma kényszerű túlteljesítésére épült.",
fun:"A felirat a „2+2=4” egyszerű képletét játssza ki a „lelkesedés” bűvöletével."}),
q("sb11","plusz","Gondolkodtató","egy","az éhínség okai","Miért tört ki éhínség Ukrajnában a kollektivizálás után?",{
v:["Az állam erőszakkal begyűjtötte a saját élelmet és a vetőmagot, Ukrajnát kiemelten sújtva","Mert Ukrajna területén sorozatos természeti katasztrófák pusztították a termést","Mert az ukrán parasztok nem akartak a kolhozokban dolgozni, ezért nem termeltek","Mert az élelmiszer-szállítmányokat a nyugati hatalmak blokád alá vették"],
tamp:"A holodomor mesterséges volt.",
magy:"Az állam a kolhozok elmaradó teljesítménye miatt begyűjtötte az élelmiszert és a vetőmagot, a megtorlás Ukrajnában volt a legsúlyosabb.",
fun:"A rendszer a megbízhatatlannak minősített Ukrajnát különösen kemény megtorlással sújtotta."}),
q("sb12","plusz","Gondolkodtató","egy","a Gulag foglyai","Mit állít a tankönyv a Gulag foglyairól?",{
v:["Többségük gazdasági bűncselekmény vádjával, nem politikai okból került oda", "Szinte mind politikai ellenzéki, külföldi hírszerző vagy a cár híve volt", "Kizárólag a kulákok és családtagjaik kerültek oda, más csoport soha", "Mind önként jelentkezett a hazaépítő munkára, jó fizetésért cserébe"],
tamp:"Ki lett a gazdasági kudarcok bűnbakja?",
magy:"A foglyok többsége állítólagos gazdasági bűncselekményért került a táborba, a gazdasági kudarcok bűnbakjaként. Minden tizedik fogoly ott halt meg.",
fun:"A Gulag nemcsak büntetést, hanem a bányászat, fakitermelés és építkezések nagy részét is jelentette."}),

q("sb13","nehez","Forrás + ismeret","egy","a vorkutai bánya felirata","Miért cinikus a felirat a bánya bejáratán?",{forrasSzoveg:"A munka a Szovjetunióban becsület, dicsőség, bátorság és hősiesség dolga!",forrasJel:EREDETI("Egy vorkutai bánya bejáratának felirata, 1930–1940-es évek"),
v:["Mert a bányában kényszermunkások dolgoztak, nem szabadon választott hősök", "Mert a bánya tulajdonosai nyugati cégek voltak, nem a szovjet állam", "Mert a feliratot a rabok maguk festették, hogy a vezetést megtévesszék", "Mert a bánya a polgárháború idején még a fehérek kezében volt"],
tamp:"Kik dolgoztak Vorkuta bányáiban?",
magy:"A Gulag-táborok foglyai végezték a bányászat nagy részét. A felirat a kényszermunkát hősiességként mutatta be.",
fun:"Vorkuta a sarkkörön túl, Észak-Oroszországban fekvő Gulag-központ volt."}),
q("sb14","nehez","Gondolkodtató","egy","a hivatalos adatok","Mivel magyarázható, hogy a szovjet hivatalos növekedési adatok sokkal magasabbak voltak a független számításoknál?",{
v:["A túlteljesítési kényszer miatt a jelentések gyakran hazudtak: a termék csak a sikerjelentésben létezett","A szovjet statisztikusok más pénznemben számoltak, ezért kaptak magasabb értékeket","A független számítások csak a mezőgazdaságot vették figyelembe, a nehézipart nem","Mert a hivatalos adatok a háború utáni évekre, a másik adatok a háború előttire vonatkoztak"],
tamp:"Mi történt azzal, aki nem teljesítette a normát?",
magy:"A hivatalos adat 14%, az amerikai becslés 6%, Hanyin számítása 3% volt. A kényszer minőségromláshoz, pazarláshoz és hazugsághoz vezetett.",
fun:"Az amerikai becslés is csak a Szovjetunió 1928–1940 közötti növekedését mérte."}),
q("sb15","nehez","Gondolkodtató","tobb","a nagy tisztogatás","Melyik állítások igazak a nagy tisztogatásra?",{
jo:["Koncepciós perekben gyakran kínzás hatására vallották be az el nem követett bűnöket","A politikai, gazdasági és katonai vezetés jelentős részét kivégezték","Legalább 650 ezer embert kivégeztek, újabb 1,5 milliót letartóztattak"],
rossz:["Az áldozatok kizárólag a cári rendszer volt tisztviselői közül kerültek ki","A bíróságok szabad, nyilvános eljárásban, ügyvédi védelemmel ítélkeztek"],
tamp:"A tisztogatás két év alatt zajlott.",
magy:"A nagy tisztogatás során előre megrendezett perekben ítélték el a vádlottakat, a bűnbakok pedig gyakran a rendszer vezetői közül kerültek ki.",
fun:"A perek célja az volt, hogy Sztálin tévedhetetlennek látszódjon, és a hibákért bűnbakokat találjon."})
]});

MODULOK.push({id:"valsag",tema:"5.4-valsag",cim:"A világgazdasági válság és a New Deal",forras:"11. évf. tankönyv, 99–104. o.",kerdesek:[
q("vs01","alap","Lexika","beir","a válság kezdete","Melyik évben tört ki a világgazdasági válság?",{
valasz:["1929"],minta:"1929",szam:true,
tamp:"Az évszám a kerettanterv kronológiájában is szerepel.",
magy:"1929-ben a New York-i tőzsde összeomlásával kezdődött a válság.",
fun:"A válság a modern történelem legsúlyosabb gazdasági visszaesése volt."}),
q("vs02","alap","Lexika","egy","a válság kirobbanása","Hol omlott össze a tőzsde 1929-ben, elindítva a válságot?",{
v:["New Yorkban","Londonban","Berlinben","Párizsban"],
tamp:"A világ legnagyobb gazdaságának pénzügyi központja.",
magy:"A New York-i Wall Street tőzsdéjén a részvényárak összeomlása indította el a válságot.",
fun:"A tőzsdei összeomlás napjait „fekete csütörtökként” és „fekete keddként” tartják számon."}),
q("vs03","alap","Lexika","par","a válság fogalmai","Párosítsd a fogalmakat a jelentésükkel!",{
parok:[["defláció","az árak általános és tartós csökkenése"],["infláció","az árak általános emelkedése, a pénz értékvesztése"],["tőzsdei buborék","a részvények ára a reális értéken felül nő, majd összeomlik"],["aranyalap","a pénzkibocsátás az állam aranykészletéhez van kötve"]],
tamp:"A deflációban a pénz értéke nő.",
magy:"A válságban a defláció, az aranyalap és a buborék kipukkanása erősítették egymást.",
fun:"Az aranyalap az amerikai jegybankot is korlátozta a pénznyomtatásban."}),
q("vs04","alap","Lexika","egy","a válság háttere","Mi volt a válság egyik alapproblémája?",{
v:["A termelés gyorsabban nőtt, mint a fogyasztás","A termelés az 1920-as években folyamatosan csökkent","A bankok túl magas tartalékot képeztek, és nem hiteleztek","A világkereskedelem a vámok eltörlése miatt túl gyorsan nőtt"],
tamp:"Mi történik, ha több árut gyártanak, mint amennyit megvesznek?",
magy:"A futószalag és a villamosság növelte a termelékenységet, de a fogyasztás nem tartott lépést vele. A vállalatok eladósodtak.",
fun:"A Ford T-modell gyártása a futószalag segítségével nagyon olcsó lett."}),
q("vs05","alap","Forrás + ismeret","egy","a tömegtermelés","Henry Ford 1909-ben ezt mondta a T-modellről. Mit mutat a mondat a gyártás módjáról?",{forrasSzoveg:"bármilyen színű autót, ameddig az fekete",forrasJel:EREDETI("Henry Ford, 1909"),
v:["Egységes, szabványosított tömegtermelést, amely olcsóbbá tette az autót", "A megrendelő kívánsága szerinti, egyedi kézműves gyártást a műhelyekben", "A termékek minőségi, változatos és drága luxuskivitelét a gazdagoknak", "A gyártás állami irányítását és a rendelések kiosztását a vállalatoknak"],
tamp:"A tömegtermelés a fogyasztói társadalom és az 1920-as évek konjunktúrájának alapja volt.",
magy:"Ford a futószalagos, szabványosított tömegtermelést vezette be. Az olcsó autót sokan megvehették, ez az 1920-as évek amerikai fellendülésének egyik alapja volt. A túltermelés később a válság egyik okává vált.",
fun:"A tankönyv szerint 15 év alatt sokszorosára nőtt az évente gyártott autók száma."}),
q("vs06","alap","Lexika","csoport","ok vagy következmény","Okként vagy következményként jelent meg a válságban?",{csoportok:["A válság oka","A válság következménye"],
elemek:[["a fogyasztás lemaradt a termeléstől",0],["a vállalatok eladósodása",0],["tömeges munkanélküliség",1],["a világkereskedelem összeomlása",1],["bankcsődök",1]],
tamp:"A munkanélküliség a mélyülő válság jele volt.",
magy:"A válság okai a túltermelés, az eladósodás és a rossz gazdaságpolitika voltak. Következménye a munkanélküliség, a bankcsődök és a világkereskedelem visszaesése.",
fun:"A válság öngerjesztő módon egyre mélyült."}),
q("vs07","alap","Lexika","egy","a New Deal","Ki hirdette meg az Egyesült Államokban a New Dealt?",{
v:["Franklin D. Roosevelt elnök","Herbert Hoover elnök","John Maynard Keynes közgazdász","Woodrow Wilson elnök"],
tamp:"A demokrata elnök 1933-tól vezette az országot.",
magy:"Roosevelt a New Deal keretében leértékelte a dollárt, közmunkaprogramokat hirdetett és szabályozta a gazdasági versenyt.",
fun:"A „New Deal” jelentése „új megállapodás”, „új osztás”."}),
q("vs08","alap","Forrás + ismeret","egy","a New Deal intézkedései","Roosevelt egyik beszédében a New Deal egyik intézkedését így írta le. Melyik intézkedésre utal?",{forrasSzoveg:"Háromszázezer fiatalembert fogtunk gyakorlatias, hasznos munkára az erdeinkben",forrasJel:EREDETI("Részlet Roosevelt beszédeiből"),
v:["A Polgári Tartalék Hadtest felállítására","A Mezőgazdasági Szabályozási Hivatal létrehozására","A banktörvény elfogadására","Az aranytartalék-törvény elfogadására"],
tamp:"A részlet fiatalok közmunkáját írja le.",
magy:"A New Deal közmunkaprogramjai munkát adtak a munkanélkülieknek. A Polgári Tartalék Hadtest fiatalokat foglalkoztatott erdészeti és árvízvédelmi munkákkal.",
fun:"A New Deal további elemei a banktörvény és a mezőgazdasági termelés szabályozása voltak."}),
q("vs09","plusz","Lexika","egy","Keynes javaslata","Mit javasolt Keynes válság idején az államnak?",{e:true,
v:["Hogy eladósodás árán is növelje a keresletet, és teremtsen munkahelyeket","Hogy csökkentse a kiadásait, és minél gyorsabban kiegyensúlyozza a költségvetést","Hogy tartson ki az aranyalap mellett, és emelje a vámokat","Hogy ne avatkozzon be, és bízza a piacra a válság megoldását"],
tamp:"A magán- és az állami keresletre egyaránt gondolj.",
magy:"Keynes szerint az államnak közmunkákkal és hitelfelvétellel kell enyhítenie a munkanélküliséget, ha kell, le kell mondani az aranyalapról.",
fun:"Keynes elmélete a válság után lett közismert, a kor politikusai csak részben alkalmazták."}),
q("vs10","plusz","Lexika","par","a válságkezelés fogalmai","Párosítsd a fogalmakat a jelentésükkel!",{e:true,
parok:[["protekcionizmus","a hazai termelés védelme vámokkal"],["izolacionizmus","a külpolitikai szerepvállalástól való távolmaradás"],["közmunkaprogram","az állam által szervezett és finanszírozott munkahelyteremtés"],["minimálbér","törvényben rögzített legalacsonyabb munkabér"]],
tamp:"A „protekció” védelmet jelent.",
magy:"A válság idején a protekcionizmus súlyosbította a bajt, a közmunkaprogram és a minimálbér a New Deal eszközei voltak.",
fun:"Az izolacionizmus az amerikai külpolitikában az első világháború után jellemző volt."}),
q("vs11","plusz","Gondolkodtató","egy","a vámemelés hatása","Miért súlyosbította a világválságot az amerikai vámemelés?",{
v:["A világ legnagyobb gazdasága bezárkózott, ezért összeomlott a világkereskedelem","Mert az amerikai termékek a vámok miatt olcsóbbak lettek, és a túltermelés nőtt","Mert a vámokat az európai államok emelték meg, és ez az USA-t sújtotta","Mert a vámemelés miatt csökkent a dollár aranyfedezete"],
tamp:"Mi történik, ha egy nagy piac bezárul az import előtt?",
magy:"Az amerikai vámemelés összeomlasztotta a világkereskedelmet, az olcsó amerikai hitelek megszűnése pedig az amerikai válságot világválsággá szélesítette.",
fun:"Az aranyalap miatt a jegybank sem bocsáthatott ki több pénzt."}),
q("vs12","plusz","Forrás + ismeret","egy","Roosevelt beiktatási beszéde","Mit akart Roosevelt a híres mondatával elérni?",{forrasSzoveg:"Roosevelt a beiktatási beszédében azt hangsúlyozta, hogy a legnagyobb ellenség maga a félelem.",forrasJel:OSSZ("Roosevelt elnök beiktatási beszéde, 1933. március 4."),
v:["Visszaadni a bizalmat, mert a pánik és a bizalomvesztés is mélyítette a válságot","Elhallgattatni a sajtót, hogy az ne ijesszen rá a lakosságra","Azt bizonyítani, hogy a válságnak már vége, és semmi dolga nincs az államnak","Háborúra felkészíteni az amerikai közvéleményt a külső ellenség ellen"],
tamp:"A bankpánik és a pesszimizmus is a válság része volt.",
magy:"A pozitív vagy negatív várakozások a gazdaságban önbeteljesítők: a bizalom visszaszerzése a válságkezelés része volt.",
fun:"Roosevelt a rádióban tartott beszélgetéseivel („kandalló melletti beszélgetések”) közvetlenül szólt a lakossághoz."}),

q("vs13","nehez","Gondolkodtató","egy","a náci és az amerikai válságkezelés","Miben különbözött a náci válságkezelés a New Dealtől?",{
v:["Nagyobb állami tervezéssel és költekezéssel, önellátásra és háborúra készülve", "Szabad piaccal, alacsony adókkal, és a fegyverkezést is mellőzve", "A jóvátétel fizetésének folytatásával és a külkereskedelem megnyitásával", "Teljes állami tulajdonba vétellel, a magánvállalatok megszüntetésével"],
tamp:"A cél az önellátás volt, nem a világpiac.",
magy:"A náci válságkezelés az amerikainál nagyobb mértékben használta az állami tervezést és költekezést, a vállalatok magántulajdonban maradtak. A cél az önellátás és a háború előkészítése volt.",
fun:"A náci állam csak a hitelből tudott költekezni, ezért titkosították a költségvetést."}),
q("vs14","nehez","Gondolkodtató","egy","a defláció és az adósság","Miért volt a defláció különösen veszélyes az eladósodott vállalkozókra?",{
v:["Az árak csökkenésével a bevételeik estek, az adósságuk nem, így a törlesztés nehezebb lett", "Az árak emelkedtek, ezért a hitel összege gyorsan megdrágult", "A bankok a deflációban kamatmentes hitelt nyújtottak, ezért nem kellett törleszteni", "A defláció miatt a vállalkozók bére automatikusan nőtt, és kifizették az adósságot"],
tamp:"A névérték nem változik, a jövedelem igen.",
magy:"A deflációban az árak és a bevételek csökkennek, a nominális adósság viszont ugyanakkora marad.",
fun:"A válság végén a világ több országa elengedte az aranyalapot, hogy elkerülje a deflációt."}),
q("vs15","nehez","Gondolkodtató","egy","a válság politikai hatása","Melyik állítás írja le legjobban a válság politikai következményét Európában?",{
v:["A tömeges nyomor és a demokráciák tehetetlensége miatt sokan erős kezű, radikális megoldást vártak","A válság hatására az összes európai ország stabil, többpárti demokráciává vált","A kommunista pártok mindenhol törvényes úton átvették a kormányzást","A nyomor a szélsőségek helyett a nemzeti összefogást erősítette, a diktatúrák megszűntek"],
tamp:"Gondolj Németország 1930–33 közötti politikai fejleményeire.",
magy:"A válság megingatta a demokráciákba vetett bizalmat. A tankönyv szerint a válság alatt Európában megerősödött a fasizmus és a kommunizmus.",
fun:"A tankönyv szerint a válság előtt is gondok voltak a gazdaságpolitikával, de a mélyülés a rossz döntéseknek is köszönhető."})
]});
})();
