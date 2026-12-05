(()=>{
const OSSZ=s=>"Összefoglalás, nem szó szerinti idézet – "+s;
const EREDETI=s=>"Eredeti részlet – "+s;
const q=(id,szint,fajta,tipus,tudas,k,x)=>({id,szint,fajta,tipus,tudas,k,...x,...(x.forrasSzoveg&&fajta.startsWith("Forrás")?{forrasKell:true}:{})});

MODULOK.push({id:"ref-a",tema:"3.2-ref",cim:"A reformáció kezdete: Luther fellépése és tanítása",forras:"10. évf. tankönyv, 20–24. o.",kerdesek:[
q("ra01","alap","Lexika","par","a reformáció fogalmai","Párosítsd a fogalmat a jelentésével!",{
parok:[["búcsú","a bűnök büntetésének elengedése jócselekedetért vagy pénzbeli adományért"],["konciliarizmus","az az eszme, hogy a zsinat a pápa fölött áll"],["protestáns","a lutheri tanok tiltása elleni tiltakozásból született elnevezés"],["szekularizáció","az egyházi birtokok világi kézbe adása"]],
tamp:"A „protestál” szó tiltakozást jelent.",
magy:"A pápaság a búcsú megvásárlását is lehetővé tette, ez ellen lépett fel Luther. V. Károly betiltotta a lutheri tanokat, a rendek egy része tiltakozott, így lettek protestánsok.",
fun:"A szekularizáció miatt volt vonzó Luther tanítása a tartományurak számára."}),
q("ra02","alap","Lexika","beir","a reformáció kezdete","Melyik évben hozta nyilvánosságra Luther Márton a 95 tételét?",{
valasz:["1517"],minta:"1517",szam:true,
tamp:"Október 31-én történt, Wittenbergben.",
magy:"Luther 1517. október 31-én hozta nyilvánosságra 95 tételét. Ez a reformáció kezdete.",
fun:"A 95 tételt tudományos vitára szánta, de a könyvnyomtatásnak köszönhetően gyorsan elterjedt."}),
q("ra03","alap","Lexika","egy","a közvetlen kiváltó ok","Mi ellen lépett fel elsősorban Luther a 95 tételben?",{
v:["A búcsúcédulák árusításának visszaélései ellen","A katolikus egyház hét szentségének megszüntetése ellen","A Biblia latin nyelvű kiadásai ellen","A cseh huszita mozgalom tanításai ellen"],
tamp:"A Szent Péter-bazilika építése miatt hirdetett búcsú volt a kiváltó ok.",
magy:"A pápák a Szent Péter-bazilika építéséhez búcsút hirdettek. A búcsúcédulák árusítása a Német-római Császárságban is megindult, ez ellen lépett fel Luther.",
fun:"Brandenburgi Albert mainzi érsek a búcsúcédulák bevételének egy részét a Fugger-bankháznak járó adóssága törlesztésére használta."}),
q("ra04","alap","Forrás + ismeret","egy","a konciliarizmus","A konstanzi zsinat dekrétuma szerint a zsinatnak mindenki köteles engedelmeskedni, még a pápa is. Melyik eszmét fogalmazza meg a részlet?",{forrasSzoveg:"hatalmát közvetlenül Krisztustól kapta",forrasJel:EREDETI("a konstanzi zsinat dekrétuma, 1415"),
v:["A konciliarizmust, vagyis a zsinat pápa feletti hatalmát","Az abszolutizmust, vagyis a király korlátlan hatalmát","A kálvini predestinációt, vagyis az eleve elrendelést","A szekularizációt, vagyis az egyházi birtokok elvételét"],
tamp:"A „zsinat” latin szava: concilium.",
magy:"A dekrétum szerint a zsinat hatalma közvetlenül Krisztustól ered, ezért még a pápának is engedelmeskednie kell. Ezt az eszmét nevezzük konciliarizmusnak.",
fun:"A konstanzi zsinat (1414–1418) oldotta meg a nyugati egyházszakadást."}),
q("ra05","alap","Forrás + ismeret","egy","a búcsú kritikája","Luther egyik tétele a búcsúval foglalkozik. Mit állít a részlet a búcsúcédula szükségességéről?",{forrasSzoveg:"elnyeri a bűn és a büntetés alóli teljes feloldozást, búcsúcédulák nélkül is",forrasJel:EREDETI("Luther Márton 95 tételéből, 1517"),
v:["Aki igazán bánja bűneit, búcsúcédula nélkül is feloldozást nyer","Csak a búcsúcédulák megvásárlásával kaphat bárki feloldozást","A búcsúcédula olcsóbb, mint a hosszú zarándoklat, ezért érdemes megvenni","A feloldozást csak a pápa személyesen adhatja meg"],
tamp:"A tétel szerint a valódi bűnbánat a fontos.",
magy:"Luther szerint a feloldozáshoz az őszinte bűnbánat elég, a búcsúcédula nem szükséges. A pénzzel való búcsúváltás elvetése a katolikus gyakorlat bírálata volt.",
fun:"Luther szerint a rászorulónak adott pénz jobb tett, mint a búcsúvásárlás."}),
q("ra06","alap","Lexika","egy","Luther tanítása","Mi szerint üdvözül az ember Luther tanítása szerint?",{
v:["Kizárólag Isten kegyelméből, a hite révén","A jócselekedetek és a búcsúvásárlás révén","Isten eleve elrendelése alapján, ezt senki sem tudhatja","A pápa és a papság közvetítésével"],
tamp:"A „sola fide” alapelve az egyedül hit általi üdvözülés.",
magy:"Luther szerint az ember kizárólag Isten kegyelméből, a hitének köszönhetően üdvözülhet. A jócselekedetek csak a hit következményei.",
fun:"Luther négy alapelve: egyedül a kegyelem, egyedül a hit, egyedül Krisztus, egyedül az Írás."}),
q("ra07","alap","Lexika","csoport","a reformáció okai","Az egyház belső válságából vagy az egyházon kívüli okokból fakadt?",{csoportok:["Az egyház belső válsága","Egyházon kívüli ok"],
elemek:[["a pápai udvar anyagias szemlélete",0],["a papság egy részének műveletlensége",0],["a nyugati egyházszakadás",0],["a központi hatalom megerősödése több államban",1],["a könyvnyomtatás elterjedése",1],["a humanista tudományosság",1]],
tamp:"Az egyházon kívüli okok lehettek politikai és kulturális okok is.",
magy:"Belső ok volt a papság és a pápai udvar visszaélései, valamint az egyházszakadás. Egyházon kívüli ok volt a központi hatalom megerősödése és a humanizmus, a könyvnyomtatás.",
fun:"A könyvnyomtatás Gutenberg 1450 körüli találmánya."}),
q("ra08","alap","Lexika","sorrend","a reformáció előzményei","Állítsd időrendbe!",{
elemek:["A konstanzi zsinat megoldja a nyugati egyházszakadást","Gutenberg feltalálja a mozgatható betűs könyvnyomtatást","Luther nyilvánosságra hozza a 95 tételt","A wormsi birodalmi gyűlés","Az ágostai hitvallás megszületik"],
tamp:"A hitvallás 1530-ban a lutheri tanítás rendszerbe foglalása volt.",
magy:"1414–1418 – 1450 körül – 1517 – 1521 – 1530.",
fun:"Luthert 1521-ben V. Károly birodalmi átok alá helyezte."}),

q("ra09","plusz","Forrás + ismeret","egy","Luther a wormsi gyűlésen","Luthert 1521-ben a wormsi birodalmi gyűlésen felszólították a tanai visszavonására. Mire hivatkozott válaszában?",{forrasSzoveg:"kötve vagyok a Szentírásnak általam idézett igéiben",forrasJel:EREDETI("Luther beszéde a wormsi birodalmi gyűlésen, 1521"),
v:["Egyedül a Szentírás tekintélyét ismerte el, a pápáét és a zsinatokét nem","A pápa és a zsinatok döntéseire, amelyeket szerinte követnie kell","Az uralkodó akaratára, amelyet nem szabad megkérdőjelezni","A hagyomány tekintélyére, amelyet a Szentírással azonosnak tartott"],
tamp:"A „sola Scriptura” elve az egyedül az Írást jelenti.",
magy:"Luther csak a Szentírás bizonyságaival vagy világos okokkal engedett volna meggyőzni magát. A pápának és a zsinatoknak szerinte nem lehet egymagukban hinni, mert többször tévedtek.",
fun:"A tankönyv szerint a wormsi gyűlés után a szász választófejedelem védelmébe vette Luthert."}),
q("ra10","plusz","Forrás + ismeret","egy","a szentségek","Luther 1520-ban a katolikus egyház hét szentségéről írt. Hány szentséget fogadott el ebben a művében?",{forrasSzoveg:"csak hármat fogadok el: a keresztséget, a gyónást és az úrvacsorát",forrasJel:EREDETI("Luther: Az egyház babiloni fogságáról, 1520"),
v:["Hármat","Hetet","Kettőt","Ötöt"],
tamp:"Olvasd el a részletet: a szám benne áll.",
magy:"Luther 1520-ban hármat fogadott el. A későbbi (1530-as) német katekizmusban már csak két szentségről, a keresztségről és az úrvacsoráról beszél.",
fun:"A katolikus tanítás szerint hét szentség van."}),
q("ra11","plusz","Gondolkodtató","egy","a bibliafordítás","Mi volt Luther bibliafordításának jelentősége?",{
v:["Mindenki anyanyelven olvashatta és értelmezhette a Bibliát","A latin nyelv használata megszűnt a német egyetemeken","A Bibliát csak a papok olvashatták tovább, de már németül","A pápa elrendelte a Biblia nemzeti nyelvű kiadását"],
tamp:"Luther szerint mindenkinek joga van a Biblia tanulmányozására.",
magy:"Luther szerint a Bibliát mindenkinek jogában áll tanulmányozni és értelmezni. Ezért az Újszövetséget, majd a teljes Bibliát németre fordította a héber és görög szöveg alapján.",
fun:"A fordítás elterjedését a könyvnyomtatás is segítette."}),
q("ra12","plusz","Gondolkodtató","egy","a politikai támogatás","Miért rokonszenveztek tartományurak és városok Luther eszméivel?",{
v:["Féltek a császár hatalmától, és vonzó volt számukra az egyházi birtokok megszerzése", "A császár kérte őket, hogy támogassák Luthert a pápa elleni harcában a birodalomban", "A pápa jutalmat ígért nekik a lutheri tanok elfogadásáért cserébe a birodalmi gyűlésen", "Luther megígérte nekik, hogy a Német-római Császárság felbomlik és független államok jönnek létre"],
tamp:"Gondolj a szekularizációra és V. Károly hatalmára!",
magy:"A tartományurak féltek a spanyol és németalföldi birtokokat is uraló császár megerősödésétől. Vonzó volt számukra az egyházi birtokok szekularizációja is.",
fun:"V. Károly a spanyol világbirodalmat és Németalföldet is uralta."}),

q("ra13","nehez","Forrás + ismeret","egy","az egyetemes papság","Luther 1520-ban a német nemességhez írt művében egyházi és világi emberek viszonyáról írt. Melyik elvet fejezi ki a részlet?",{forrasSzoveg:"valójában semmi más különbség nincs, mint ami a hivatallal vagy foglalkozással jár",forrasJel:EREDETI("Luther: A német nemzet keresztény nemességéhez, 1520"),
v:["Hívő és pap között nincs lényegi különbség, mindenki közvetlen kapcsolatban áll Istennel","A papok és a püspökök a világiaknál magasabb rendűek, ezért vezetik a hívőket","A fejedelmek az egyház fejei, a püspököket ők nevezik ki","A cölibátusban élő papság és a szerzetesek különleges üdvösségre jutnak"],
tamp:"Luther kárhoztatta a világiaktól elkülönülő papságot.",
magy:"Luther szerint papok és laikusok között csak a hivatal és a foglalkozás különbsége van. Ezért kárhoztatta a világiaktól elkülönülő, cölibátusban élő papságot és a szerzetességet.",
fun:"Ez ellentétes volt a hierarchikus katolikus egyházszervezettel."}),
q("ra14","nehez","Gondolkodtató","tobb","Luther tanítása","Melyik állítások igazak Luther tanítására?",{
jo:["Elvetette a pápai tekintélyt, és a Bibliát nevezte meg nézetei egyedüli forrásának","A jócselekedeteket a hit következményének tartotta","Szorgalmazta az egyházi vagyon szekularizációját"],
rossz:["Tanítása szerint Isten előre eldönti, ki üdvözül és ki kárhozik","Tagadta Krisztus jelenlétét az Oltáriszentségben, szerinte a kenyér csak jelkép"],
tamp:"Az eleve elrendelés és az Oltáriszentség megítélése Kálvin tanításának jellemzője.",
magy:"Luther a Bibliát tekintette egyetlen forrásnak, a hitet az üdvösség feltételének. Az eleve elrendelés (predestináció) Kálvin tanítása, aki az Oltáriszentség tekintetében is Lutheren túllépett.",
fun:"A lutheránusok szerint Krisztus jelen van az úrvacsorában, de a kenyér és a bor nem lényegül át."}),
q("ra15","nehez","Gondolkodtató","egy","a birodalmi átok hatástalansága","Miért nem tudta V. Károly birodalmi átokkal elfojtani Luther tanításait?",{
v:["Luthert a szász választófejedelem védte, és több tartományúr és város is támogatta", "A pápa visszavonta a kiközösítést, és ezzel a császár tehetetlenné vált a birodalomban", "Luther elmenekült Spanyolországba, ahová a császár hatalma már nem terjedt ki", "Luther tanait a birodalmi gyűlés egyhangúlag elfogadta, így az átok érvényét vesztette"],
tamp:"A Német-római Császárságban a tartományurak önállósága megnőtt.",
magy:"A császár 1521-ben wormsi birodalmi átok alá helyezte Luthert, de a szász választófejedelem védelmébe vette. Több tartományúr és város is rokonszenvezett az új tanokkal.",
fun:"A következő birodalmi gyűlésen a protestáns rendek bemutathatták hitelveiket, ez az 1530-as ágostai hitvallás."})
]});
})();
