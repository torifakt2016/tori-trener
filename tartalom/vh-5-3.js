(()=>{
const OSSZ=s=>"Összefoglalás, nem szó szerinti idézet – "+s;
const EREDETI=s=>"Eredeti részlet – "+s;
const kep=(f,alt,fel)=>({kep:"img/"+f+".jpg",kepAlt:alt,kepFelirat:fel});
const q=(id,szint,fajta,tipus,tudas,k,x)=>({id,szint,fajta,tipus,tudas,k,...x,...(x.forrasSzoveg&&fajta.startsWith("Forrás")?{forrasKell:true}:{})});
const GAZD=kep("trianon-gazd","Térkép a történelmi Magyarország és a trianoni határ közti területekről: bányák, ásványkincsek, földgáz, vasútvonalak, búza- és kukoricatermő vidékek","A trianoni békeszerződés gazdasági vonatkozásai – 2025. októberi középszintű feladatsor");

MODULOK.push({id:"trianon-a",tema:"5.3-trianon",cim:"A békekonferencia és a trianoni békeszerződés",forras:"11. évf. tankönyv, 78–81. o.",kerdesek:[
q("tr01","alap","Lexika","par","a békekonferencia szereplői","Párosítsd a személyeket a szerepükkel!",{
parok:[["Georges Clemenceau","francia miniszterelnök, a békekonferencia elnöke"],["Woodrow Wilson","amerikai elnök, a tizennégy pont megfogalmazója"],["Apponyi Albert","a magyar békedelegáció vezetője"],["Teleki Pál","a „vörös térkép” elkészítője"]],
tamp:"Az amerikai elnök nem vett részt végig a tárgyalásokon.",
magy:"A „négy nagy” Franciaország, Nagy-Britannia, az USA és Olaszország vezetője volt; a magyar küldöttséget Apponyi vezette.",
fun:"Wilson javaslatai közül az európai győztesek sokat nem vettek figyelembe."}),
q("tr02","alap","Lexika","egy","a békekonferencia jellege","Miért nevezték a Párizs környéki békéket „diktátumnak”?",{
v:["A vesztesek nem tárgyalhattak, a kész döntésekkel szembesültek","A békéket Wilson egyedül írta meg, és mindenkire ráerőltette","A vesztesek csak a döntések egy részét kapták meg","Mert a békéket titokban, hivatalos aláírás nélkül kötötték meg"],
tamp:"Kik ültek a tárgyalóasztalnál?",
magy:"A győztesek döntöttek, a vesztesek nem tárgyalhattak, csak aláírhatták a dokumentumot.",
fun:"A békék helyszínei Párizs környéki kastélyok voltak: Versailles, Saint-Germain, Neuilly, Trianon, Sèvres."}),
q("tr03","alap","Lexika","beir","a trianoni béke dátuma","Melyik évben írták alá a trianoni békeszerződést?",{
valasz:["1920"],minta:"1920",szam:true,
tamp:"Az évszám a kerettanterv kronológiájában is szerepel.",
magy:"A békeszerződést 1920. június 4-én írták alá a Nagy-Trianon kastélyban Versailles-ban.",
fun:"A békét aláíró magyar politikusok közül sokan nem vállalták a döntést."}),
q("tr04","alap","Forrás + ismeret","egy","a román követelések indoklása","Ion Brătianu román miniszterelnök 1919-ben így indokolta Románia fellépését. Mivel érvelt a részlet a magyarországi román katonai jelenlét mellett?",{forrasSzoveg:"a román katona a Tiszánál és túl a Tiszán nemcsak Románia határait biztosította",forrasJel:EREDETI("Ion C. Brătianu román miniszterelnök beszéde, 1919. augusztus 5."),
v:["Az európai civilizáció és a kereszténység védelmének hagyományával, a bolsevizmus ellenében","A trianoni békeszerződés már hatályba lépett rendelkezéseivel és a kisebbségvédelemmel","Az erdélyi románság népszavazáson kifejezett akaratával, amelyet az antant hitelesített","A román–magyar szövetségi szerződéssel, amely közös katonai fellépést írt elő"],
tamp:"A beszéd a múltból hoz példát, és egy ellenséges eszmétől véd.",
magy:"Brătianu a román hadsereg 1919-es magyarországi jelenlétét az európai civilizáció védelmével és a bolsevizmus elleni fellépéssel indokolta, és hagyománynak tekintette.",
fun:"A román csapatok 1919. augusztus 4-én vonultak be Budapestre, és novemberben hagyták el a fővárost."}),
q("tr05","alap","Lexika","egy","a békefeltételek","Melyik rendelkezés szerepelt a trianoni békében a hadsereggel kapcsolatban?",{
v:["Legfeljebb 35 ezer fős önkéntes hadsereget tarthatott az ország","Az ország visszatérhetett az általános hadkötelezettséghez, nagyobb létszámmal","Az országnak tilos volt bármilyen fegyveres erőt fenntartania","A magyar hadsereg Csehszlovákia katonai vezetése alá került"],
tamp:"Az általános hadkötelezettséget megtiltották.",
magy:"Magyarország 35 ezer fős önkéntes hadsereget tarthatott fenn, általános hadkötelezettség nélkül.",
fun:"A többi vesztes állam hadseregét is korlátozták."}),
q("tr06","alap","Lexika","csoport","történelmi tájak az utódállamokban","Melyik államhoz kerültek a történelmi tájak?",{csoportok:["Csehszlovákia","Románia","Szerb–Horvát–Szlovén Királyság"],
elemek:[["Felvidék",0],["Kárpátalja",0],["Erdély",1],["Bácska",2],["Muraköz",2]],
tamp:"A Felvidék és Kárpátalja északon találhatók.",
magy:"Csehszlovákia a Felvidéket és Kárpátalját, Románia Erdélyt, a délszláv királyság Bácskát és Muraközt kapta.",
fun:"A Délvidék elnevezés a déli területekre utal."}),
q("tr07","alap","Lexika","egy","a soproni népszavazás","Mi lett a soproni népszavazás eredménye 1921 decemberében?",{
v:["Sopron és környéke Magyarországnál maradt, és megkapta a Civitas fidelissima címet","Sopron és környéke Ausztriához került a lakosság döntése alapján","A népszavazás eredménytelen volt, a város nemzetközi igazgatás alá került","Sopront a Népszövetség a Szerb–Horvát–Szlovén Királyságnak ítélte"],
tamp:"A város hűségét az országgyűlés díjazta.",
magy:"Sopron és néhány környékbeli falu népszavazással Magyarország része maradt. Ez az egyik ritka alkalom volt, amikor népszavazás döntött.",
fun:"A Civitas fidelissima jelentése: a leghűségesebb város."}),
q("tr08","alap","Lexika","egy","a kisantant","Mi volt a kisantant elsődleges célja?",{
v:["A magyar revíziós törekvések megakadályozása","A Habsburg-restauráció támogatása","A Szovjetunió elleni közös fellépés Lengyelországgal együtt","A német egyesülés (Anschluss) elősegítése"],
tamp:"Három szomszéd állam szövetsége volt Magyarország ellen.",
magy:"A kisantant 1920–21-ben Csehszlovákia, a Szerb–Horvát–Szlovén Királyság és Románia szövetsége volt, a revízió elleni közös fellépés szándékával.",
fun:"A kisantant népessége, gazdasági és katonai ereje többszöröse volt a magyarénak."}),
q("tr09","plusz","Lexika","par","emelt szintű kronológia","Párosítsd az évszámokat az eseményekkel!",{e:true,
parok:[["1918. november 3.","a padovai fegyverszünet"],["1919","a versailles-i békeszerződés Németországgal"],["1920","a varsói csata"],["1921","a Habsburg-ház trónfosztása Magyarországon"]],
tamp:"A versailles-i béke Németországot sújtotta.",
magy:"A padovai fegyverszünet a Monarchiával kötött; a varsói csata 1920-ban a lengyel győzelem a Vörös Hadsereg ellen; 1921-ben a magyar országgyűlés kimondta a Habsburg-ház trónfosztását.",
fun:"A legitimizmus a Habsburg-ház jogos uralkodói igényét hirdető irányzat volt."}),
q("tr10","plusz","Forrás + ismeret","egy","Foch marsall szállóigéje","Mit mutat a szállóige története a forrás kritikus olvasásáról?",{forrasSzoveg:"Ez nem béke, hanem fegyverszünet húsz évre.",forrasJel:EREDETI("Foch marsallnak tulajdonított mondat a tankönyv szerint"),
v:["A mondatot Focnak tulajdonítják, de értelmezése vitatott, és csak 1939-ben kötötték hozzá","A mondatot Foch 1919-ben írta le, és tökéletesen előre látta a második világháborút","A mondat Clemenceau szájából hangzott el a versailles-i béke aláírásakor","A mondat bizonyítja, hogy a franciák enyhébb békét akartak Németország számára"],
tamp:"A tankönyv szerint Foch még szigorúbban bánt volna Németországgal.",
magy:"A források szerint Foch még szigorúbb békét kívánt, a mondat pedig csak 1939-ben kapcsolódott a nevéhez. Így értelmezése nem biztos.",
fun:"A szállóige sok tankönyvben szerepel, mégis vitatott."}),
q("tr11","plusz","Gondolkodtató","egy","az aláírás kényszere","Miért írták alá mégis a trianoni békét a magyar vezetők?",{
v:["Nem láttak más lehetőséget: az elutasítás megtorlást jelentett, az ország pedig kimerült","Mert a békeszerződés az etnikai elv alapján igazságos határokat húzott a térségben","Mert a nemzetgyűlés egyhangúan és örömmel fogadta el a békeszerződés rendelkezéseit","Mert az USA katonai támogatást ígért Magyarországnak, ha aláírja a békeszerződést"],
tamp:"Mit jelentett volna a megtagadás?",
magy:"A megtagadás újabb katonai és gazdasági megtorlást jelentett volna a teljesen kimerült országgal szemben.",
fun:"Az USA külön békét kötött Magyarországgal, és nem vállalt kötelezettséget a területi rendezésben."}),
q("tr12","plusz","Gondolkodtató","egy","a kisebbségvédelem gyengesége","Miért nem jelentett igazi védelmet a békékben szereplő kisebbségvédelem?",{
v:["Betartásának vizsgálatát az érintett állam kormánya végezte, a Népszövetség megbízásából","Csak a németekre vonatkozott, a magyarokra pedig semmilyen módon nem terjedt ki","A békék a kisebbségek nyelvhasználatát kifejezetten megtiltották az új államokban","A Népszövetség minden esetben azonnal katonai erővel lépett fel a jogsértőkkel szemben"],
tamp:"Ki ellenőrizte a szabályok betartását?",
magy:"A rendelkezések névleg biztosították az egyenlő jogokat és az anyanyelv használatát, de a betartást az adott állam maga vizsgálta ki.",
fun:"A Népszövetséget Wilson kezdeményezte, de az USA nem lett a tagja."}),
q("tr13","nehez","Forrás + ismeret","egy","az antant szándékai a háború alatt","Mit mutat a két részlet az antant szándékairól a háború alatt?",{forrasSzoveg:["Masaryk 1915-ben szerb–cseh korridor létrehozását javasolta, hogy az gátolja Németország terjeszkedését a Balkánon, a magyarok pedig ne válhassanak Berlin előőrsévé.","Wilson 1918 júniusában egyetértett azzal, hogy a Monarchia integritását nem kell tiszteletben tartani, és kétli, hogy Magyarország szervesebb egység volna, mint Csehország."],forrasJel:[OSSZ("Masaryk emigráns cseh politikus, 1915"),OSSZ("Wilson válasza az amerikai külügyminiszternek, 1918. június")],
v:["Már a háború alatt számoltak a Monarchia felbontásával, és a magyarokat a németek eszközének látták","Az antant a háború végéig a Monarchia egységének megőrzésére törekedett, és ezt hirdette is","Az antant a magyarokat kiemelten támogatni akarta a szlávokkal szemben a háború alatt","A két részlet szerint az antant Magyarország területi sérthetetlenségét garantálta"],
tamp:"Keresd, hol szerepel a felbomlás gondolata!",
magy:"Mindkét szöveg a Monarchia szétverésének tervét tükrözi, és a magyarokat Németország szövetségeseként kezeli.",
fun:"Ezek a nézetek az emigráns politikusok és az antanthatalmak kapcsolatát is jelzik."}),
q("tr14","nehez","Gondolkodtató","egy","a határok mögötti érdekek","Mi magyarázza leginkább, hogy az etnikai elv helyett gyakran más szempontok döntöttek a határok kijelölésében?",{
v:["A győztesek, főleg Franciaország, kisállamok övével akarták körülvenni Németországot és a bolsevizmust","A győztesek minden népet egyformán meghallgattak, de az etnikai térképek hiányoztak a tárgyalóasztalról","A vesztesek vezetői javasolták az új határokat, és a győztesek csak jóváhagyták őket","A népszavazások mindenhol ellentétes eredményt hoztak, ezért nem volt etnikai elv"],
tamp:"A „egészségügyi övezet” kifejezés is erre utal.",
magy:"A győztesek elszigetelni akarták a bolsevik Oroszországot, és ellensúlyozni Németországot kisállamok övével; ezért a stratégiai érdekek felülírták az etnikai elvet.",
fun:"A magyar küldöttség népszavazást kért a vitatott területekre, de ezt nem kapta meg."}),
q("tr15","nehez","Gondolkodtató","egy","revízió és irredentizmus","Melyik állítás igaz a revízió és az irredentizmus fogalmára?",{
v:["A revízió a szerződés felülvizsgálata, az irredentizmus történelmi jogon visszakövetelés","A revízió a békeszerződés betartását követeli, az irredentizmus a határok elfogadását jelenti","A két fogalom ugyanazt jelenti, csak más nyelven, és a háború előtt keletkezett mindkettő","A revízió a Habsburg-ház visszatérését, az irredentizmus a köztársaságot jelenti"],
tamp:"Az egyik a szerződésről, a másik a történelmi jogról szól.",
magy:"A magyar pártok programjában szinte mind szerepelt a revízió, mértékéről azonban vita volt: egyesek csak a magyarlakta, mások az összes elcsatolt területet követelték.",
fun:"A Szent István-i Magyarország területének visszakövetelése jellegzetes irredenta cél."})
]});

MODULOK.push({id:"trianon-b",tema:"5.3-trianon",cim:"Trianon következményei",forras:"11. évf. tankönyv, 80–81. o.; 2025. októberi középszintű feladatsor",kerdesek:[
q("tf01","alap","Lexika","egy","a határon túli magyarság","Hány magyar került a határokon túlra a trianoni békével?",{
v:["Közel 3,2 millió, a magyarság mintegy harmada","Alig 300 ezer, a magyarság töredéke","Közel 8 millió, a magyarság több mint fele","Teljesen mindenki, a határon belül egyetlen magyar sem maradt"],
tamp:"A magyarság mintegy harmadára kisebbségi sors várt.",
magy:"Közel 3,2 millió magyar került az utódállamokba; fele egy tömbben élt a határok mentén.",
fun:"Az elcsatolt területekről közel 400 ezer menekült érkezett Magyarországra."}),
q("tf02","alap","Térkép + ismeret","tobb","a trianoni béke gazdasági következményei","Válaszd ki a térkép és ismereteid alapján a négy helyes állítást!",{...GAZD,
jo:["A trianoni Magyarországon visszaesett a nehézipari termelés.","A trianoni Magyarországon a barnaszén jelentősége felértékelődött.","Voltak olyan nyersanyagok, amelyek lelőhelyeit kivétel nélkül elcsatolták.","A határok kijelölésében szerepet játszott a vasútvonalak elhelyezkedése is."],
rossz:["A nyersanyagban leggazdagabb elcsatolt terület Kárpátalja volt.","A malomipart nem érintették a trianoni határváltozások.","A magyar vasúthálózat Budapest-központúsága megszűnt.","A hazai földgázkitermelés kielégítette a trianoni Magyarország energiaigényét."],
tamp:"Figyeld meg, merre találhatók a bányák és a vasúti csomópontok.",
magy:"A nehézipar nyersanyagai nagyrészt az elcsatolt területeken voltak; a barnaszén aránya nőtt; az erdélyi földgáz és több érc elveszett; a vasúthálózat Budapest-központúsága megmaradt, sőt erősödött.",
fun:"Ez a feladat az érettségin négy pontot ért."}),
q("tf03","alap","Forrás + ismeret","egy","a menekültek és Budapest","Egy repatriált 1919 őszén ezt jegyezte fel egy budapesti tulajdonos reakciójáról a lakáskiutalás láttán. Mit mutat a részlet a főváros helyzetéről?",{forrasSzoveg:"azt hittük talán, hogy Budapesten a sonka az aszfalton nő",forrasJel:EREDETI("Egy repatriált visszaemlékezése 1919 őszéről"),
v:["A menekültek és a befogadók között feszültség volt, mert a lakáshiány a fővárost különösen sújtotta","A budapestiek örömmel osztották meg lakásaikat, és a menekültek gond nélkül elhelyezkedtek","A menekülteket a vidéki kisvárosokba irányították, Budapesten egyetlen sem telepedett meg","A kormány új városrészeket építtetett a menekülteknek, ezért nem volt lakáshiány"],
tamp:"A kiutaló végzés láttán a tulajdonos dühbe gurult.",
magy:"A menekültek fogadása feszültségekkel járt: a lakáshiány a fővárost különösen sújtotta, sokan kényszerlakásokban éltek, és a befogadók nem szívesen osztották meg otthonukat.",
fun:"A menekültek egy része vasúti vagonokban lakott."}),
q("tf04","alap","Forrás + ismeret","egy","a menekültek fogadtatása","Teleki Pál miniszterelnök 1920-ban a menekültekről írt a Pesti Naplóban. Mi következik a részletből a hivatalos magyar politikáról?",{forrasSzoveg:"Azt nem tehetjük, hogy a menekültek elhelyezése céljából békés polgárokat kilakoltassunk otthonukból",forrasJel:EREDETI("Teleki Pál miniszterelnök a Pesti Naplóban, 1920. október 30."),
v:["A kormány a menekültek beáramlását is teherként kezelte, és a lakosság érdekeire is tekintettel volt","A kormány minden menekültet azonnal letelepített a budapesti polgárok lakásaiban","A kormány megtiltotta az áttelepülést, és minden menekültet visszaküldött az utódállamokba","A kormány teljesen magára hagyta a tisztviselőket, és semmilyen intézkedést sem tervezett"],
tamp:"A miniszterelnök a menekültek ellátását és a lakosság érdekeit is mérlegelte.",
magy:"A közel négyszázezer menekült között nagyobb arányban voltak tisztviselők és értelmiségiek. Az ország nehezen bírta a terhet; 1921 nyarán határzárat is bevezettek, és a döntéshozóknak az emberségesség és a nemzetvédelem szempontjait egyaránt mérlegelniük kellett.",
fun:"Az elcsatolt terület magyarságának közel tíz százaléka vándorolt az anyaországba."}),
q("tf05","alap","Lexika","csoport","a területveszteség hatásai","Sorold be a következményeket!",{csoportok:["jellemző következmény","nem jellemző"],
elemek:[["az erdők és legelők arányának csökkenése",0],["védővámok és önellátásra törekvő gazdaságok a térségben",0],["az árvízvédelem gyorsabb, egyszerűbb megszervezése",1],["a magyar ércbányászat jelentős bővülése",1]],
tamp:"A folyók vízgyűjtő területe több ország között oszlott meg.",
magy:"A Kárpátok erdői és sok legelő elveszett; a Monarchia egységes piaca védővámokkal elzárt gazdaságokra esett szét; az árvízvédelem nehezebb lett, a bányászat pedig nagy veszteséget szenvedett.",
fun:"A folyók több országon át futottak, ezért együttműködés kellett volna."}),
q("tf06","alap","Lexika","egy","a revíziós igény","Miben tértek el a magyar pártok a revízióról?",{
v:["A visszakövetelt területek mértékében: csak a magyarlakta vagy az összes elcsatolt vidéket","Abban, hogy egyáltalán akartak-e revíziót, mert néhány párt elfogadta a határokat","Abban, hogy a revíziót az antant vagy a Szovjetunió támogatásával követeljék-e","Abban, hogy a Habsburg-ház nevében hirdessék-e meg a követelést a külföld előtt"],
tamp:"A kérdés szinte minden párt programjában szerepelt.",
magy:"Szinte minden párt a revíziót követelte; a vita a mértékről szólt.",
fun:"Az 1920-as években a magyar kormányok hivatalosan nem léphettek fel nyíltan a revízióért."}),
q("tf07","alap","Lexika","beir","a leghűségesebb város","Melyik város kapta az országgyűléstől a Civitas fidelissima címet?",{
valasz:["Sopron"],minta:"Sopron",
tamp:"A város népszavazással maradt Magyarországé.",
magy:"Sopront az országgyűlés a népszavazásban tanúsított hűségéért tüntette ki.",
fun:"A Rongyos Gárda előtte kikiáltotta a Lajtabánságot."}),
q("tf08","alap","Forrás + ismeret","egy","a Népszövetség célja","Wilson amerikai elnök 1919-ben a Nemzetek Szövetségéről beszélt. Mit tartott a legfőbb céljának?",{forrasSzoveg:"véget vessünk a háborúk örökös körforgásának",forrasJel:EREDETI("Wilson elnök beszéde, 1919"),
v:["A háborúk megakadályozását és a béke biztosítását", "A győztes hatalmak közös hadseregének létrehozását a vesztesek ellen", "A gyarmatok újraosztását a nagyhatalmak között a béke után", "A vesztes államok katonai megszállását a békeszerződés betartatására"],
tamp:"A Népszövetség Wilson kezdeményezésére jött létre.",
magy:"Wilson szerint a Nemzetek Szövetsége az emberiség reménye arra, hogy véget vessenek a háborúk örökös körforgásának. A vesztesek csak évek múltán csatlakozhattak, az USA pedig nem lett tagja.",
fun:"Hivatalos neve Nemzetek Szövetsége volt."}),
q("tf09","plusz","Lexika","egy","Balassagyarmat","Miről ismert Balassagyarmat az 1919-es csehszlovák előrenyomulás idején?",{e:true,
v:["A helyi lakosok és katonák visszafoglalták a csehszlovákok elől a várost","Ott írták alá a trianoni békét az antant képviselői","Itt tartották a soproni népszavazás mintájára az első népszavazást","Itt vonult be Horthy a Nemzeti Hadsereggel 1919 novemberében"],
tamp:"A város az északi határnál fekszik.",
magy:"A magyar fegyveres ellenállás ritka példája volt Balassagyarmat visszavétele 1919 elején. A tankönyv a Székely Hadosztály mellett említi.",
fun:"A város később Civitas fortissima, azaz leghősiesebb város címet kapott."}),
q("tf10","plusz","Lexika","egy","a Székely Hadosztály","Mi volt a Székely Hadosztály?",{e:true,
v:["A Székelyföld védelmére szervezett magyar fegyveres alakulat 1918–19-ben","A Rongyos Gárda szegedi tagozata, Prónay Pál vezetésével szervezett csapat","A kisantant katonai szervezete, amely a Bánság védelmére alakult meg","A Tanácsköztársaság Vörös Hadseregének tüzérségi alakulata a keleti fronton"],
tamp:"A székelyek Erdély keleti részén élnek.",
magy:"A Székely Hadosztály a csekély magyar fegyveres ellenállás egyik példája volt.",
fun:"A Székelyföldet a román hadsereg is elfoglalta."}),
q("tf11","plusz","Gondolkodtató","egy","a kisantant ellentétei","Miért nem volt felhőtlen a kisantant tagjainak viszonya?",{
v:["Románia és a délszláv állam között a Bánság megosztottsága vitát okozott","A tagok egymás ellen hadat viseltek a magyarországi területek miatt","Csehszlovákia a kisantantot a Habsburgok visszatérésére akarta használni","Románia kilépett a szövetségből, mert nem kapott elég területet"],
tamp:"A Bánság két államé lett.",
magy:"A kisantant a magyar revízió elleni közös fellépés miatt jött létre, de a tagok között is voltak vitás kérdések.",
fun:"Lengyelország a csehszlovák ellentétek miatt nem vett részt a kisantantban."}),
q("tf12","plusz","Forrás + ismeret","egy","a soproni népszavazás","1921-ben Sopronban ez a szórólap szerepelt három nyelven. Mi köthető hozzá?",{forrasSzoveg:"A sárgát tépd ketté! A kéket hagyd egészben",forrasJel:EREDETI("Magyar szórólap, Sopron, 1921"),
v:["A népszavazás menetét: a szavazólapokat előírt módon kellett használni", "A magyarországi földosztás menetét, a földek sorsolását a jogosultak között", "A hadkötelezettség szabályait Sopronban 1921 tavaszán a lakosságnak", "Az antant követeinek tárgyalási menetrendjét a békekötés előtti hetekben"],
tamp:"A felirat magyarul, németül és horvátul is megjelent.",
magy:"Sopron környékén 1921-ben népszavazással döntötték el, melyik államhoz tartozzon a terület. A szórólap a szavazás menetére adott útmutatást. Sopron végül Magyarország része maradt.",
fun:"A népszavazás előtt a Rongyos Gárda megszállta az Ausztriának ítélt Burgenlandot."}),
q("tf13","nehez","Gondolkodtató","egy","a kisebbségi sors következményei","Miért vált a határon kívül rekedt kisebbségek helyzete későbbi feszültségek forrásává?",{
v:["A kisebbségek nagy aránya miatt a szomszédok viszonya terhelt maradt, a védelem pedig gyenge volt","A kisebbségek mind önként elköltöztek, és így nem maradt semmilyen feszültség a térségben","A békék teljes jogegyenlőséget és hatékony védelmet biztosítottak a kisebbségeknek","A kisebbségek kizárólag Magyarországot tartották hazájuknak, ezért nem volt semmi vita"],
tamp:"A térség lakosságának egynegyede kisebbségben élt.",
magy:"Köztes-Európa lakosságának mintegy egynegyede kisebbségi sorban élt; az etnikai kevertség jelentős konfliktusok forrása lett, hatékony védelem nélkül.",
fun:"Több millió német, magyar és ukrán került idegen állam fennhatósága alá."}),
q("tf14","nehez","Gondolkodtató","sorrend","1919–1921 eseményei","Állítsd időrendbe!",{
elemek:["Horthy bevonul Budapestre a Nemzeti Hadsereggel","A nemzetgyűlés Horthyt kormányzóvá választja","Aláírják a trianoni békét","A soproni népszavazás"],
tamp:"A trianoni aláírás nyáron volt, a kormányzóválasztás előtte tavasszal.",
magy:"1919. nov. 16. – 1920. márc. – 1920. jún. 4. – 1921. dec.",
fun:"1920 januárjában tartottak általános választásokat."}),
q("tf15","nehez","Gondolkodtató","egy","a „Trianon-okozó” vita","Melyik érv mutatja, hogy az egyszerű „Trianon egyetlen okozója” magyarázat túlzott egyszerűsítés?",{
v:["A győztesek titkos szerződéseket kötöttek, a határokról pedig 1919 tavaszán döntöttek","A győztesek soha nem döntöttek a határokról, azt egyetlen magyar kormány intézte el","A határokat a magyar delegáció Apponyi vezetésével maga rajzolta meg a térképen","A trianoni béke minden pontját egyedül a Tanácsköztársaság vezetői fogalmazták meg"],
tamp:"Mikor születtek meg a döntések, és kik hozták őket?",
magy:"A világháború alatti titkos szerződések, az utódállamok kész helyzetteremtése és a határok korai eldöntése együtt vezetett a béke tartalmához.",
fun:"A magyar delegáció tagja, Teleki Pál elkészítette az etnikai „vörös térképet”."})
]});
})();
