/* 1.3 Vallások: zsidó monoteizmus, kereszténység, politeizmus és keleti vallások.
   Az e nélküli kérdések a középszintesek eredményébe is beszámítanak. */
(()=>{
const OSSZ=s=>"Összefoglalás, nem szó szerinti idézet – "+s;
const EREDETI=s=>"Eredeti részlet – "+s;
const KITALALT="Gyakorlásra írt élethelyzet (nem történeti forrás)";
const HB="Héber Biblia magyar fordítása (9. évf. tankönyv)";
const q=(id,szint,fajta,tipus,tudas,k,x)=>({id,szint,fajta,tipus,tudas,k,...x,...(x.forrasSzoveg&&fajta.startsWith("Forrás")?{forrasKell:true}:{})});

/* ===== Zsidó monoteizmus ===== */
MODULOK.push({id:"zsido-a",tema:"1.3-zsido",cim:"A zsidó monoteizmus",forras:"9. évf. tankönyv, 60–64. o.",kerdesek:[
q("zs01","alap","Lexika","egy","A monoteizmus fogalma","Mit jelent a monoteizmus?",{
 v:["egyetlen istenbe vetett hit","több isten egyidejű tisztelete","az uralkodó istenként való tisztelete","a természeti erők lélekkel való felruházása"],
 tamp:"A „monosz” görögül azt jelenti: egyetlen.",magy:"A monoteizmus egyistenhit. A többi: politeizmus, uralkodókultusz, animizmus.",fun:"Az ókori népek többsége sokistenhívő volt; a zsidók jelentették a fontos kivételt."}),
q("zs02","alap","Forrás + ismeret","egy","A zsidó istenkép: egyetlen Isten","Mit fejez ki a zsidók legfontosabb imádságából vett sor?",{
 forrasSzoveg:"„Halljad Izrael, az Örökkévaló, a mi Istenünk, az Örökkévaló egy!”",forrasJel:EREDETI("Mózes V. könyve, "+HB),
 v:["Isten egyetlen és örökkévaló.","Izrael minden törzsének saját istene van.","Istent csak szobor alakjában szabad tisztelni.","A király az Örökkévaló földi megtestesülése."],
 tamp:"Figyeld az utolsó szót!",magy:"Az imádság az egyistenhitet vallja. A zsidók Istene ábrázolhatatlan, nevét nem mondják ki.",fun:"Isten nevét a magánhangzók nélkül lejegyzett négy betű (JHVH) jelöli; helyette például az „Adonai” (én Uram) megszólítást használják."}),
q("zs03","alap","Lexika","par","Ábrahám, Mózes, Dávid, Salamon","Párosítsd a személyt a hozzá kapcsolódó bibliai hagyománnyal!",{
 parok:[["Ábrahám","a zsidó nép ősatyja, elfogadta Isten meghívását"],["Mózes","a tízparancsolat közvetítője"],["Dávid","a királyság megteremtésének legendás alakja"],["Salamon","a jeruzsálemi Templom építtetője"]],
 tamp:"Ábrahám az ősatya, Salamon Dávid fia.",magy:"Kerettantervi személyek: Ábrahám és Mózes. Dávid történetiségének részleteit a történészek vitatják.",fun:"Ábrahám alakját a zsidók, a keresztények és a muszlimok is tisztelik."}),
q("zs04","alap","Forrás + ismeret","egy","A tízparancsolat vallási és erkölcsi parancsai","Melyik vallási alapelvet írja elő az idézett parancs?",{
 forrasSzoveg:"„Ne legyenek neked más isteneid az én színem előtt.”",forrasJel:EREDETI("a tízparancsolatból, Mózes II. könyve, "+HB),
 v:["az egyistenhitet","a szombati pihenőnapot","a szülők tiszteletét","a hamis tanúzás tilalmát"],
 tamp:"„Más istenek” – mit tilt ez?",magy:"A parancs a monoteizmus követelménye. A tízparancsolat vallási és általános erkölcsi parancsokat is tartalmaz.",fun:"A Tóra a tízparancsolaton túl is sok száz parancsot tartalmaz; a hagyomány 613-at számol."}),
q("zs05","alap","Lexika","egy","A próféta fogalma","Ki volt a próféta a zsidó vallásban?",{
 v:["Isten akaratának közvetítője","a Templom áldozatot bemutató főpapja","a zsinagóga által megválasztott bíró","a király kinevezett kincstartója"],
 tamp:"Nem hivatal, hanem küldetés.",magy:"A próféták Isten akaratát közvetítették; tanításaik rajzolták ki a Messiás képét is.",fun:"A magyar „próféta” szó görög eredetű."}),
q("zs06","alap","Lexika","sorrend","A zsidó nép ókori történetének fordulópontjai","Rakd időrendbe!",{
 elemek:["Salamon felépítteti a jeruzsálemi Templomot.","Az Újbabiloni Birodalom lerombolja a Templomot, kezdődik a babiloni fogság.","A visszatérők felépítik a második Templomot.","A rómaiak elpusztítják a második Templomot."],
 tamp:"Kr. e. 10. század, 587, 539 után, Kr. u. 70.",magy:"Kr. e. 10. század → Kr. e. 587 → Kr. e. 539 után → Kr. u. 70.",fun:"A második Templom körüli építmény fennmaradt falszakasza a Siratófal."}),
q("zs07","alap","Lexika","beir","A diaszpóra fogalma","Mi a görög eredetű neve egy nép vagy vallási közösség szétszórtságban élésének?",{
 valasz:["diaszpóra","diaszpora","diaspora"],minta:"diaszpóra",
 tamp:"D betűvel kezdődik.",magy:"A diaszpóra a szétszóródást és az idegenben élő közösséget is jelöli. A zsidóság többsége a római kori levert felkelések után diaszpórában élt.",fun:"A hispániai zsidó közösség utódait szefárdoknak nevezik."}),
q("zs08","alap","Lexika","tobb","A Messiás-hit","Mely állítások igazak a zsidó Messiás-várásra? Több jó válasz is van!",{
 jo:["A héber „messiás” szó jelentése: felkent.","A hagyomány szerint Dávid házából kell származnia.","Eljövetelétől békét és igazságosságot várnak."],
 rossz:["A zsidó vallás szerint a Messiás Mohamed volt.","A zsidók szerint a Messiás a Kr. u. 313. évben uralkodó császár."],
 tamp:"Három jó válasz van.",magy:"A messiásvárás a zsidó vallás központi eleme. A keresztények Jézusban látják a Messiást, a zsidó vallás nem.",fun:"A görög „Krisztosz” szó jelentése ugyanaz: felkent."}),
q("zs09","plusz","Lexika","egy","A zsinagóga","Mi a zsinagóga?",{e:true,
 v:["a zsidó közösség imádkozásának és gyülekezésének helye","a jeruzsálemi áldozatbemutatás egyetlen helyszíne","a Tórához fűzött magyarázatok gyűjteménye","a zsidó törzsek vezetőinek hadi tanácsa"],
 tamp:"Görög szó, jelentése: gyülekezet.",magy:"A zsinagóga az imádság és tanítás helye. Áldozatot a jeruzsálemi Templomban mutattak be; lerombolása óta az ima az istentisztelet fő eleme.",fun:"A zsinagóga Jeruzsálem felé néző falánál őrzik a Tóra-tekercseket."}),
q("zs10","plusz","Lexika","csoport","A Templom és a zsinagóga különbsége","Melyikre igaz az állítás?",{
 csoportok:["jeruzsálemi Templom","zsinagóga"],
 elemek:[["Itt mutathattak be a papok áldozatot.",0],["Bárhol lehet, ahol zsidó közösség él.",1],["Az évi három zarándoklat célpontja volt.",0],["Központi eleme a közös ima és a Tóra olvasása.",1]],
 tamp:"Egy volt belőle, vagy sok lehet?",magy:"A Templom egyetlen, helyhez kötött szentély volt. A zsinagóga a diaszpórában is megőrizte a közösséget.",fun:"A rabbi tanító és törvénytudó; nem a Templom papjainak utódja a mai értelemben."}),
q("zs11","plusz","Forrás + ismeret","egy","A Messiás korának képe Izajásnál","Milyen állapotot jelképez a prófétai kép?",{
 forrasSzoveg:"„lakozik a farkas a báránnyal”",forrasJel:EREDETI("Izajás könyve, 11. fejezet, "+HB),
 v:["a teljes békét, amelyet a Messiás korától várnak","a pásztorok győzelmét a vadállatok felett","a babiloni fogság nyomorúságát és veszélyeit","a Templomban bemutatott állatáldozat rendjét"],
 tamp:"Két természetes ellenség együtt él.",magy:"A lehetetlennek tűnő együttélés a messiási béke képe. Ugyanez a fejezet az igazságos ítélkezést is kiemeli.",fun:"A kép a művészetben gyakran a „békés királyság” címmel jelenik meg."}),
q("zs12","plusz","Gondolkodtató","egy","A vallás megtartó ereje a diaszpórában","Mi segíthette leginkább a zsidó közösségek fennmaradását saját állam és Templom nélkül?",{
 v:["a közös szent iratok, a törvények szerinti életmód és a közösségi imádság","az, hogy mindenhol teljesen átvették a befogadó népek vallását és szokásait","a közös, mindenhol azonos politikai vezetés és a saját, állandó zsidó hadsereg","az, hogy a diaszpórában mindenütt újra felépítették a Templomot áldozatokkal"],
 tamp:"Mit lehet magaddal vinni bárhová?",magy:"A Tóra, a szombat, az étkezési törvények és a zsinagógai közösség hordozható identitást adott.",fun:"A tizenhárom éves fiúkat vallási értelemben nagykorúvá avatják."}),
q("zs13","nehez","Forrás + ismeret","csoport","Mit bizonyít a bibliai szöveg történeti forrásként","A bibliai leírás szerint Salamon nagyszámú munkást rendelt a Templom építéséhez, felügyelőkkel. Mire használható ez a történész számára?",{
 forrasSzoveg:"A Királyok első könyve szerint Salamon robotmunkásokat küldött váltásban a Libanonba, teherhordók és kővágók tízezreit említi, a munkát felügyelők irányították.",forrasJel:OSSZ("Királyok I. könyve, 5. fejezet"),
 csoportok:["a szövegből levonható (óvatosan)","a szövegből nem vonható le"],
 elemek:[["A hagyomány a Templomot nagy, szervezett közmunkaként mutatja be.",0],["A megadott létszámok pontos, korabeli népszámlálásból származnak.",1],["A leírás szerint a munkát felügyelet alatt, kötelezettségként végezték.",0],["A régészet minden adatot igazolt.",1]],
 tamp:"Mit MOND a szöveg, és mit kellene külön bizonyítani?",magy:"A vallási szöveg is forrás: megmutatja, mit tartott fontosnak a hagyomány. A számokat és a részleteket független adatokkal kell ellenőrizni.",fun:"A Salamon-kori Templom maradványait nem sikerült azonosítani; a Templom-hegyen a régészeti kutatás erősen korlátozott."}),
q("zs14","nehez","Gondolkodtató","egy","A zsidó vallás különbsége az ókori politeizmusoktól","Melyik összehasonlítás ragadja meg legpontosabban a különbséget a zsidó vallás és az ókori keleti többistenhit között?",{
 v:["A zsidók egyetlen, ábrázolhatatlan Istent tisztelnek, aki szövetséget köt népével és erkölcsi elvárásokat támaszt.","A zsidók vallásában nem voltak sem papok, sem áldozatok, sem szent helyek, míg a politeista népeknél mindhárom létezett.","A zsidók sok istent tiszteltek, de mindet ember alakban ábrázolták, míg a politeista népek soha nem készítettek istenképet.","A zsidó vallás befogadta a szomszéd népek isteneit, a politeista vallások viszont minden idegen istent szigorúan elutasítottak."],
 tamp:"Figyelj a túlzó állításokra: voltak-e a zsidóknak papjaik és áldozataik?",magy:"A lényeg az egyistenhit, a képtilalom, a szövetség és az erkölcsi törvény. A zsidóknak is voltak papjaik, áldozataik és Templomuk.",fun:"Egyiptomban Ehnaton fáraó is megpróbálta egyetlen isten (Aton) kizárólagos tiszteletét bevezetni, de a kísérlet elbukott."}),
q("zs15","nehez","Gondolkodtató","sorrend","Ok-okozati lánc: a Templom elvesztése és a zsinagóga szerepe","Rakd logikus ok-okozati láncba!",{
 elemek:["Az áldozat egyetlen helye a jeruzsálemi Templom.","A Templomot lerombolják, a nép jelentős része idegenbe kerül.","Áldozatot nem mutathatnak be, de imára összegyűlnek.","Az ima és a zsinagógai közösség válik a vallási élet fő keretévé."],
 tamp:"Kezdd azzal a szabállyal, amely miatt a veszteség ilyen súlyos volt.",magy:"Mivel az áldozat a Templomhoz kötődött, annak elvesztése után az ima és a tanulás került a középpontba.",fun:"A „zsinagóga” görög szó: a diaszpóra zsidósága sokfelé görög nyelvű környezetben élt."})
]});

/* ===== Kereszténység: kialakulás, tanok ===== */
MODULOK.push({id:"ker-a",tema:"1.3-keresztenyseg",cim:"A kereszténység kialakulása és tanai",forras:"9. évf. tankönyv, 66–69. o.",kerdesek:[
q("kr01","alap","Lexika","egy","A kereszténység kialakulásának helye és ideje","Hol és mikor alakult ki a kereszténység?",{
 v:["az 1. században, a római uralom alatt álló Palesztinában","a 4. században, a Konstantinápoly körüli tartományban","a Kr. e. 6. században, a babiloni fogság idején","a 7. században, az Arab-félsziget városaiban"],
 tamp:"Jézus római uralom alatt élt.",magy:"A kereszténység az 1. században Palesztinában, zsidó környezetben született.",fun:"A keresztény időszámítás Jézus feltételezett születéséhez igazodik; a mai kutatás szerint Jézus néhány évvel korábban születhetett."}),
q("kr02","alap","Forrás + ismeret","egy","Jézus legfontosabb parancsa","Jézus a legfontosabb parancsolatok között ezt is idézi. Melyik tanítást emeli ki?",{
 forrasSzoveg:"„Szeresd felebarátodat, mint saját magadat.”",forrasJel:EREDETI("Máté evangéliuma, 22. fejezet (a 9. évf. tankönyvben közölt fordítás). Előtte Isten szeretetét nevezi az első parancsnak."),
 v:["Isten mellett az embertársak szeretetét állítja a középpontba.","Csak a saját néphez tartozókkal szemben követel segítőkészséget.","Az áldozatbemutatás pontos rendjét teszi a legfőbb kötelességgé.","A császár iránti hűséget teszi minden más parancs alapjává."],
 tamp:"Kettős parancs: Isten és az ember.",magy:"A kereszténység a tízparancsolatra épül, de Jézus mindenek fölé emelte az Isten és az embertárs szeretetét.",fun:"A „felebarát” régi magyar szó embertársat jelent."}),
q("kr03","alap","Lexika","par","Apostol, misszió, evangélium, Újszövetség","Párosítsd a fogalmat a jelentésével!",{
 parok:[["apostol","küldött; Jézus kiemelt tanítványa"],["misszió","a hit terjesztése"],["evangélium","örömhír; Jézus életéről és tanításáról szóló irat"],["Újszövetség","a keresztény Biblia második nagy része"]],
 tamp:"Két görög szó jelentése: „küldött” és „örömhír”.",magy:"Az Ószövetség a Héber Biblia könyveit tartalmazza (egyes felekezeteknél további könyvekkel); a keresztény Biblia második része az Újszövetség.",fun:"Az Újszövetséget görögül írták."}),
q("kr04","alap","Lexika","csoport","Péter és Pál apostol","Melyik apostolra jellemző?",{
 csoportok:["Péter","Pál"],
 elemek:[["A tizenkét apostol egyike, a katolikus hagyomány szerint a pápák elődje.",0],["Keresztényüldözőből lett apostol.",1],["Kis-Ázsiában és görög földön térítő utakat tett, leveleket írt a közösségeknek.",1],["Jézus „sziklának” nevezi, akire egyházát építi.",0]],
 tamp:"A görög „petra” sziklát jelent.",magy:"Mindkettő kerettantervi személy. A hagyomány szerint mindkettő Rómában, az üldözések idején halt vértanúhalált.",fun:"A pápaság Péterre vezeti vissza a római püspök elsőbbségét."}),
q("kr05","alap","Forrás + ismeret","tobb","A keresztség és a misszió","Mely megállapítás következik a forrásból? Több jó válasz is van!",{
 forrasSzoveg:"„Menjetek tehát, tegyétek tanítványommá mind a népeket!”",forrasJel:EREDETI("Máté evangéliuma, 28. fejezet (a 9. évf. tankönyvben közölt fordítás). A folytatás keresztelésre és tanításra szólít fel."),
 jo:["A tanítás minden néphez szól.","Az apostolok feladata a misszió.","A csatlakozás szertartása a keresztség."],
 rossz:["Csak zsidó származású ember lehet keresztény.","A tanítványoknak el kell zárkózniuk a világtól."],
 tamp:"Olvasd el a forrás címkéjét is! Három jó válasz van.",magy:"A „mind a népeket” kifejezés egyetemes küldetést jelent; a keresztség a befogadás szertartása.",fun:"A két legfontosabb szertartás a kerettanterv szerint a keresztség és az úrvacsora."}),
q("kr06","alap","Lexika","egy","Úrvacsora (eucharisztia)","Mit idéz fel a keresztény istentisztelet központi szertartása, az úrvacsora (eucharisztia)?",{
 v:["Jézus utolsó vacsorán elhangzott szavait és tetteit","Mózes kivonulását és a törvénytáblák átadását","a niceai zsinat püspökeinek közös lakomáját","Péter apostol római megérkezését és fogadását"],
 tamp:"„Utolsó …”",magy:"Az úrvacsora, illetve eucharisztia (a katolikusoknál szentmise) az utolsó vacsorát idézi.",fun:"Az „eucharisztia” görögül hálaadást jelent."}),
q("kr07","alap","Gondolkodtató","egy","A páli fordulat jelentősége","Miért volt döntő, hogy a jeruzsálemi apostoli gyűlés szerint a zsidó törvények betartása nélkül is lehet valaki keresztény?",{
 v:["Így a kereszténység nem zsidók számára is nyitottá vált, és világvallássá terjedhetett.","Így a keresztények lemondtak a Héber Biblia könyveiről, és csak új iratokat használtak.","Így a kereszténység azonnal a Római Birodalom törvényes államvallásává vált.","Így a keresztények többé nem kereszteltek, mert a belépéshez nem kellett szertartás."],
 tamp:"Kik előtt nyílt meg az út?",magy:"A pogányok (nem zsidók) a körülmetélés és a mózesi előírások vállalása nélkül csatlakozhattak. Ez nem jelentette a Héber Biblia elvetését, és államvallás sem lett.",fun:"Az Apostolok cselekedetei szerint a kérdésről heves vita folyt, és végül Péter szólalt fel."}),
q("kr08","alap","Lexika","egy","A püspök","Ki állt a korai keresztény közösség élén?",{
 v:["a püspök","a rabbi","a pontifex maximus","a császár"],
 tamp:"Munkáját diakónusok segítették.",magy:"A közösség élén papi hatalmú püspök állt, segítői a diakónusok voltak.",fun:"A magyar „püspök” szó a görög episzkoposz (felügyelő) szóból ered."}),
q("kr09","plusz","Lexika","egy","A dogma","Mit nevezünk dogmának?",{e:true,
 v:["az egyház által kötelező érvényűnek kimondott hittételt","a Bibliából kimaradt, el nem fogadott iratot","a föld alatti temetőben tartott titkos istentiszteletet","a hittérítő szerzetesek útibeszámolóját"],
 tamp:"Hittétel, amelyet a hívőknek el kell fogadniuk.",magy:"A dogma kötelező hittétel; ilyen például a Szentháromság tana, amelyet a zsinatok rögzítettek. Az el nem fogadott iratok neve: apokrif.",fun:"A hétköznapi nyelvben a „dogmatikus” szó merev gondolkodást jelent."}),
q("kr10","plusz","Forrás + ismeret","egy","A korai keresztény közösségi élet","Mi magyarázhatja a forrás alapján is a kereszténység vonzerejét?",{
 forrasSzoveg:"„Szabadon látogatják a betegeket, és segítik a szegényt.”",forrasJel:EREDETI("Tertullianus keresztény szerző a keresztény házastársakról, Kr. u. 2–3. század"),
 v:["az összetartó közösség gyakorlati segítségnyújtása","a belépőknek rendszeresen kiosztott állami pénzjutalom","a hívek teljes mentessége minden birodalmi adó alól","a katonai pályán ígért, gyorsabb előléptetés lehetősége"],
 tamp:"Mit tesznek egymásért és másokért?",magy:"A gondoskodó közösség és az Isten előtti egyenlőség hirdetése különösen a szegények, nők, rabszolgák körében hatott. A forrás keresztény szerzőé, vagyis belülről, eszményítve is írhat.",fun:"Tertullianus a latin nyelvű keresztény irodalom egyik első nagy alakja."}),
q("kr11","plusz","Gondolkodtató","egy","A keresztényüldözés oka","Miért tekintette a római hatalom veszélyesnek a keresztényeket?",{
 v:["Megtagadták a császárkultuszt és sokan a katonáskodást, ami a hatalom iránti hűtlenségnek látszott.","A rómaiak semmilyen idegen istent és kultuszt nem tűrtek meg a birodalom egész területén.","A keresztények fegyveres felkeléssel akarták visszaállítani a római köztársaság intézményeit.","A keresztények a Templom újjáépítéséért szedtek külön adót a tartományok lakóitól."],
 tamp:"A római vallás befogadó volt. Mi volt mégis a gond?",magy:"A római vallás befogadó volt az idegen kultuszok iránt, de elvárta az állami kultuszban való részvételt. A keresztények egyistenhite ezt nem engedte.",fun:"Az üldözések idején a keresztények a föld alatti temetőkben, katakombákban is összegyűltek."}),
q("kr12","plusz","Lexika","csoport","Zsidó és keresztény vallás közös és eltérő vonásai","Sorold be!",{
 csoportok:["mindkettőre igaz","csak a kereszténységre"],
 elemek:[["egyetlen Istenben hisz",0],["Jézust tartja a megígért Messiásnak",1],["szent iratai között ott vannak a Héber Biblia könyvei",0],["a Szentháromságot vallja",1],["a tízparancsolatot erkölcsi alapnak tekinti",0]],
 tamp:"A közös gyökér: az Ószövetség.",magy:"A zsidó–keresztény hagyomány közös alapja az egyistenhit és a tízparancsolat; a döntő különbség Jézus személyének megítélése.",fun:"A „zsidó–keresztény kultúra” kifejezés erre a közös örökségre utal."}),
q("kr13","nehez","Forrás + ismeret","egy","Két evangéliumi hagyományelem: törvény és beteljesítés","Hogyan viszonyul Jézus tanítása a korábbi törvényhez a leírtak alapján?",{
 forrasSzoveg:"A Máté szerinti hegyi beszédben Jézus azt mondja: nem eltörölni jött a törvényt, hanem teljessé tenni. Ezután szigorúbb mércét állít: nemcsak a gyilkosságot, hanem már a haragot is elítéli.",forrasJel:OSSZ("Máté evangéliuma, 5. fejezet"),
 v:["Nem elveti, hanem elmélyíti: a tetteken túl a belső szándékot is mérlegre teszi.","Teljesen elveti, és kijelenti, hogy a tízparancsolat egyik tétele sem érvényes többé.","Lazít rajta: a gyilkosságot is megengedi, ha az ember haragból cselekszik.","Csak a szertartások rendjét módosítja, az erkölcsi kérdésekről nem mond semmit."],
 tamp:"„Teljessé tenni” – a harag példája szigorúbb vagy engedékenyebb?",magy:"Jézus a törvényre épít, de a belső indulatot is vizsgálja. Ez magyarázza a folytonosságot és az újdonságot is.",fun:"A hegyi beszéd tartalmazza a boldogságmondásokat is."}),
q("kr14","nehez","Gondolkodtató","egy","Üldözés és terjedés látszólagos ellentmondása","Miért nőhetett a keresztények száma az üldözések ellenére is?",{
 v:["Összetartó, segítő közösségeket alkottak, egyenlőséget és üdvösséget hirdettek, a vértanúk példája pedig hatott másokra.","Az üldözések valójában soha nem történtek meg, ezeket csak a középkorban találták ki, így semmi sem akadályozta a terjedést.","A császárok titokban minden üldözés idején pénzzel és fegyverrel támogatták a keresztény közösségek térítő munkáját.","A keresztények az üldözések alatt visszatértek a császárkultuszhoz, ezért a hatóságok szabadon engedték a térítést."],
 tamp:"Mi vonzhatott valakit egy veszélyeztetett közösséghez?",magy:"A közösségi segítség, a mindenkihez szóló üzenet és a hitért vállalt áldozat vonzerőt jelentett. Az üldözések időben és térben változó erősségűek voltak.",fun:"A „martír” görög szó eredetileg tanút jelentett."}),
q("kr15","nehez","Helyzet + ismeret","egy","A Szentháromság-tan és az eretnekség","Melyik nézetet ítélték el a 4. századi zsinatok?",{
 forrasSzoveg:["Egy tanító szerint az Atya, a Fiú és a Szentlélek egy lényegű.","Egy másik tanító szerint Jézus, a Fiú nem azonos lényegű az Atyával."],forrasJel:[KITALALT,KITALALT],
 v:["a másodikat, amely az arianizmushoz kapcsolódik","az elsőt, mert az tagadja az egyistenhitet","mindkettőt, mert a zsinatok nem foglalkoztak hitkérdéssel","egyiket sem, mert a vitát a senatus döntötte el"],
 tamp:"Mit utasított el az arianizmus?",magy:"A zsinatok az egylényegűséget fogadták el, az attól eltérő arianizmust eretnekségnek nyilvánították.",fun:"Az „eretnek” szóval a zsinatok a tévtanok híveit jelölték."})
]});

/* ===== Kereszténység: elterjedés ===== */
MODULOK.push({id:"ker-b",tema:"1.3-keresztenyseg",cim:"Az üldözött vallásból államvallás",forras:"9. évf. tankönyv, 68–70. o.",kerdesek:[
q("kt01","alap","Lexika","beir","A milánói rendelet éve (313)","Melyik évben adta ki Constantinus a keresztényeknek is szabad vallásgyakorlatot biztosító milánói rendeletet?",{
 valasz:["313"],minta:"313",szam:true,
 tamp:"A 4. század második évtizede.",magy:"313-ban a milánói rendelet vallásszabadságot biztosított; a keresztényüldözés véget ért.",fun:"A rendeletet Constantinus és uralkodótársa, Licinius megállapodásához kötik."}),
q("kt02","alap","Forrás + ismeret","egy","A milánói rendelet tartalma","Mit biztosít a forrás?",{
 forrasSzoveg:"„hogy azt a vallást kövesse, amelyiket akarja”",forrasJel:EREDETI("a milánói rendeletből, 313. A rendelet ezt a keresztényeknek és mindenkinek megadja."),
 v:["vallásszabadságot","a kereszténység kizárólagos államvallását","a pogány kultuszok betiltását","a keresztények adómentességét"],
 tamp:"Választás vagy kötelezés?",magy:"313-ban a kereszténység még nem lett államvallás: a rendelet mindenki szabad vallásválasztásáról szólt.",fun:"Ez az egyik leggyakoribb érettségi csapda: 313 szabadság, a 4. század vége államvallás."}),
q("kt03","alap","Lexika","beir","A niceai zsinat éve (325)","Melyik évben tartották az első egyetemes zsinatot Niceában?",{
 valasz:["325"],minta:"325",szam:true,
 tamp:"Tizenkét évvel a milánói rendelet után.",magy:"325-ben Constantinus hívta össze a niceai zsinatot, amely elítélte az arianizmust és a húsvét időpontjáról is döntött.",fun:"A zsinaton a császár is elnökölt, pedig akkor még nem volt megkeresztelve."}),
q("kt04","alap","Lexika","egy","A zsinat fogalma","Mi a zsinat?",{
 v:["egyházi vezetők, például püspökök tanácskozó gyűlése","a zsidó közösség imádságának és tanulásának helyszíne","a császár katonai tanácsadó testülete","a szerzetesek közös lakóépülete"],
 tamp:"Itt döntöttek hitbeli vitákról.",magy:"A zsinat egyházi gyűlés; az egyetemes zsinat az egész egyházra érvényes kérdésekben döntött.",fun:"A görög „szünodosz” szó is gyűlést jelent."}),
q("kt05","alap","Gondolkodtató","egy","Constantinus politikájának oka","Miért igyekeztek a 4. századi császárok maguk mellé állítani a keresztényeket?",{
 v:["Számuk nagy lett, a birodalmat pedig külső támadások is fenyegették.","A keresztények alkották a senatus teljes tagságát már a 1. századtól.","A keresztény egyház rendelkezett a birodalom egyetlen hadseregével.","A pogány vallást a törvény már Augustus idején megszüntette."],
 tamp:"Egy nagy, szervezett csoport szövetségesként vagy ellenfélként?",magy:"A növekvő keresztény tömegek és a külső fenyegetés arra ösztönözte a hatalmat, hogy szövetségest lásson bennük.",fun:"Constantinus az élete végén keresztelkedett meg."}),
q("kt06","alap","Lexika","egy","Constantinus alapítása: Konstantinápoly","Melyik új fővárost alapította Constantinus, amely keresztény központtá is vált?",{
 v:["Konstantinápolyt","Alexandriát","Antiochiát","Ravennát"],
 tamp:"A nevét róla kapta.",magy:"Konstantinápoly a régi Büzantion helyén jött létre, később a Keletrómai (Bizánci) Birodalom fővárosa.",fun:"Ma Isztambulnak hívják."}),
q("kt07","alap","Lexika","sorrend","A kereszténység útja az államvallásig","Rakd időrendbe!",{
 elemek:["Az apostolok megalapítják az első közösségeket.","Folynak a keresztényüldözések.","A milánói rendelet vallásszabadságot ad.","A niceai zsinat ülésezik.","A kereszténység államvallás lesz."],
 tamp:"1. század, 1–4. század eleje, 313, 325, 4. század vége.",magy:"Üldözött közösségből előbb megtűrt, majd támogatott, végül államvallás lett.",fun:"Az olimpiai játékok is az államvallássá válás nyomán szűntek meg."}),
q("kt08","alap","Gondolkodtató","egy","A hittérítés módja a népvándorlás után","Mi segítette leginkább egy-egy pogány nép megtérítését?",{
 v:["ha először a vezetők vették fel a hitet, és támogatták a hittérítőket","ha a hittérítők kerülték a vezetőket, és csak a rabszolgákhoz szóltak","ha a misszionáriusok megtiltották a nép nyelvének minden használatát","ha a népet előbb Rómába költöztették, és ott hosszú évekig tanították"],
 tamp:"Kit követ a nép?",magy:"A siker feltétele a vezető réteg támogatása volt; a tömegek térítése néha erőszakos eszközökkel történt. Ezt látod majd a magyar államalapításnál is.",fun:"Szent Benedek 529-ben alapította meg Monte Cassinóban az első nyugati szerzetesrendet."}),
q("kt09","plusz","Lexika","egy","Nagy Theodosius és az államvallás","Melyik császár tette államvallássá a kereszténységet a 4. század végén?",{e:true,
 v:["Nagy Theodosius","Constantinus","Diocletianus","Justinianus"],
 tamp:"A neve elé a „Nagy” jelző került, és nem a milánói rendelet kiadója.",magy:"Nagy Theodosius államvallássá tette a kereszténységet, és betiltotta a pogány kultuszokat.",fun:"Halála után, 395-ben a birodalmat végleg keleti és nyugati részre osztották."}),
q("kt10","plusz","Lexika","egy","Az államvallás fogalma","Mi következik abból, hogy egy vallás államvallás?",{e:true,
 v:["Az állam kiemelten támogatja és a hivatalos vallásnak tekinti.","Az állam minden vallást azonos módon, semlegesen kezel.","A vallás vezetője automatikusan az állam uralkodója lesz.","Az adott vallást csak az állami tisztviselők gyakorolhatják."],
 tamp:"Kiemelt helyzet, vagy semlegesség?",magy:"Az államvallás hivatalos, kiváltságos helyzetű. Theodosius idején ez a pogány kultuszok tiltásával járt.",fun:"A 313-as vallásszabadság és az államvallás között csupán néhány évtized telt el."}),
q("kt11","plusz","Gondolkodtató","egy","Az antik kultúra átalakulása","Mi köti össze az ókori olimpia, az utolsó egyiptomi szentélyek és az athéni Akadémia megszűnését?",{
 v:["A keresztény államvallás térnyerésével a pogány hagyományhoz kötött intézmények visszaszorultak.","Mindhármat a hunok pusztították el egyetlen hadjáratban, amikor 451-ben Gallián keresztül vonultak.","Mindhármat a milánói rendelet tiltotta be 313-ban, a kiadás napján, azonnali hatállyal.","Mindhárom a Nyugatrómai Birodalom területén állt, és 476-ban egyszerre, ugyanazon a napon szűnt meg."],
 tamp:"Olümpia Zeusz tiszteletéhez kötődött.",magy:"A kereszténység átalakította az antik kultúrát; a folyamat a 4. század végétől a 6. századig tartott.",fun:"Az olimpiát Pierre de Coubertin kezdeményezésére 1896-ban élesztették újra."}),
q("kt12","plusz","Forrás + ismeret","csoport","A 313-as és a 4. század végi helyzet összevetése","Melyik időpontra igaz?",{
 forrasSzoveg:["A 313-as rendelet a keresztényeknek és mindenkinek szabad vallásválasztást biztosított.","A 4. század végén Theodosius államvallássá tette a kereszténységet, és betiltotta a pogány kultuszokat."],forrasJel:[OSSZ("milánói rendelet"),OSSZ("9. évf. tankönyv, 70. o.")],
 csoportok:["313","4. század vége"],
 elemek:[["A pogány vallás törvényesen gyakorolható.",0],["A kereszténység kiváltságos, hivatalos vallás.",1],["Az üldözöttekből megtűrt közösség lesz.",0],["A korábbi többségi kultuszok kerülnek tiltás alá.",1]],
 tamp:"Szabadság mindenkinek, vagy egy vallás elsőbbsége?",magy:"Néhány évtized alatt fordult a helyzet: az egykor üldözött vallás lett a hivatalos.",fun:"Julianus császár (361–363) még megpróbálta visszaállítani a régi kultuszok befolyását."}),
q("kt13","nehez","Gondolkodtató","egy","Egyház és császári hatalom Constantinus korában","Mit jelez a 325-ös zsinat a világi és az egyházi hatalom viszonyáról?",{
 v:["A császár beavatkozott az egyház ügyeibe: ő hívta össze és vezette a zsinatot, miközben támogatta az egyházat.","Az egyház teljesen független volt: a császárnak törvény szerint tilos volt a zsinat közelébe is mennie.","A püspökök átvették a birodalom irányítását, a császár pedig a zsinat határozatai szerint csak papi feladatot kapott.","A zsinatot a senatus hívta össze a császár ellen, hogy a keresztények vallásszabadságát hivatalosan visszavonja."],
 tamp:"Ki hívta össze a zsinatot?",magy:"A támogatás befolyással is járt. Keleten az uralkodó később is erős ellenőrzést gyakorolt az egyház felett.",fun:"A keleti kereszténységben a világi és egyházi hatalom összefonódása tartós vonás lett."}),
q("kt14","nehez","Forrás + ismeret","tobb","A zsinat döntéseinek jelentősége az egyház egységére","Mely következtetések megalapozottak? Több jó válasz is van!",{
 forrasSzoveg:"A tankönyv szerint a niceai zsinat meghatározta a húsvét időpontját, lefektette az egyházjog és az egyházszervezet alapjait, és elítélte az arianizmust.",forrasJel:OSSZ("9. évf. tankönyv, 69. o."),
 jo:["Az egyház igyekezett egységes tanítást kialakítani.","Az ünnepek rendje is közös szabályozásra szorult.","Az eltérő nézetek eretnekséggé nyilváníthatók voltak."],
 rossz:["A zsinat után soha többé nem volt hitvita.","A zsinat választotta meg a következő császárt."],
 tamp:"Kerüld a „soha többé” típusú állításokat! Három jó válasz van.",magy:"A zsinat egységesítő törekvés volt, de a viták folytatódtak; a későbbi zsinatok újabb nézeteket ítéltek el.",fun:"A húsvét időpontja ma is eltérhet a nyugati és a keleti egyházakban a naptárhasználat miatt."}),
q("kt15","nehez","Gondolkodtató","egy","A birodalom keretei és a kereszténység terjedése","Melyik érvelés magyarázza legjobban, hogy a Római Birodalom keretei is segítették a kereszténység terjedését?",{
 v:["Az úthálózat, a hajóforgalom és a széles körben értett görög és latin nyelv megkönnyítette a térítők útját és üzeneteik eljutását.","A rómaiak a kezdetektől fogva pártolták a kereszténységet, és az apostolok minden útját az államkincstárból fizették.","A birodalom minden lakója ugyanazt az egyetlen nyelvet beszélte, és más istent a törvény szerint senki sem tisztelhetett.","A birodalomban nem voltak városok, ezért a térítők akadálytalanul járhatták be az egyforma, falusias vidékeket."],
 tamp:"Mit használhatott Pál az útjain?",magy:"Utak, tengeri forgalom, közvetítő nyelvek és városi zsidó közösségek: ezek mind segítették a missziót, miközben a hatalom időnként üldözte a híveket.",fun:"Az Újszövetség görög nyelve a keleti tartományokban széles körben érthető volt."})
]});

/* ===== Politeizmus ===== */
MODULOK.push({id:"poli-a",tema:"1.3-politeizmus",cim:"Politeizmus az ókorban",forras:"9. évf. tankönyv, 8–11. o.",kerdesek:[
q("po01","alap","Lexika","egy","A politeizmus fogalma","Mit jelent a politeizmus?",{
 v:["sokistenhit","egyistenhit","az istenek létének tagadása","a császár egyedüli tisztelete"],
 tamp:"A „poli-” előtag jelentése: sok.",magy:"A politeizmus sokistenhit, az ókori vallások többségére jellemző.",fun:"Mezopotámiában a tankönyv szerint idővel nagyjából két és félezer istent vagy isteni lényt tiszteltek."}),
q("po02","alap","Gondolkodtató","tobb","A politeista istenvilág jellemzői","Mi jellemző sok ókori politeista vallásra? Több jó válasz is van!",{
 jo:["az isteneknek saját feladatkörük van","az istenek világa hierarchikus","idegen istenek is bekerülhetnek a tiszteltek közé"],
 rossz:["egyetlen isten nevét sem szabad kimondani, más isten pedig nincs","az istenekről nem szólnak mítoszok"],
 tamp:"Három jó válasz van.",magy:"A politeista istenvilág gyakran az emberi társadalomhoz hasonlóan épül fel, és befogadó lehet.",fun:"A mítosz görög eredetű szó: istenekről és hősökről szóló ősi történet."}),
q("po03","alap","Forrás + ismeret","egy","Az istenek tisztelete mint csereviszony","Mit vártak az istenek tiszteletétől a forrás szerint?",{
 forrasSzoveg:"„az istenek tisztelete felkelti jóindulatukat”",forrasJel:EREDETI("asszír atyai tanács, Kr. e. 1. évezred. A folytatás az áldozat életet hosszabbító hatásáról szól."),
 v:["földi előnyöket: jóindulatot és hosszabb életet","minden ember közötti teljes egyenlőséget","a többi isten tiszteletének végleges eltörlését","a templomi papság hatalmának teljes megszüntetését"],
 tamp:"Olvasd el a forrás címkéjét is!",magy:"Az áldozatért és tiszteletért isteni segítséget vártak.",fun:"A rómaiak ismert fordulata: „do ut des”, azaz adok, hogy adj."}),
q("po04","alap","Lexika","par","Görög istenek: Zeusz és Pallasz Athéné","Párosítsd!",{
 parok:[["Zeusz","a görög főisten, jelképe a villám"],["Pallasz Athéné","a bölcsesség istennője, Athén védője"],["Apollón","a jóslatot adó delphoi szentély istene"]],
 tamp:"Athén neve segít.",magy:"Zeusz és Pallasz Athéné kerettantervi alakok.",fun:"Athéné jelképe a bagoly; innen a „bölcs bagoly” képe."}),
q("po05","alap","Lexika","egy","Egyiptomi vallás: állat-ember istenalakok és halottkultusz","Mi volt jellemző az egyiptomi vallásra?",{
 v:["az isteneket gyakran félig ember, félig állat alakban ábrázolták, és erős volt a halottkultusz","egyetlen, ábrázolhatatlan istent tiszteltek, akinek a nevét a hívek soha nem mondhatták ki","az isteneket kizárólag emberalakban képzelték el, és a halál utáni létben egyáltalán nem hittek","templomokat nem építettek, a hívek kizárólag zsinagógákban gyűltek össze közös imára és tanulásra"],
 tamp:"Gondolj a sakálfejű Anubiszra és a múmiákra!",magy:"A halál utáni életbe vetett hit magyarázza a mumifikálást és a fáraók sírjait.",fun:"Az egyiptomi hit szerint a halott szívét mérlegre tették."}),
q("po06","alap","Gondolkodtató","egy","Mezopotámiai városistenek","Miért váltak egyes mezopotámiai istenek különösen tekintélyessé?",{
 v:["mert városuk, amelynek védőistenei voltak, nagyobb hatalomra tett szert","mert a többi város törvényben tiltotta meg saját istene tiszteletét","mert ezekről az istenekről egyáltalán nem készült ábrázolás","mert a papok sorsolással döntöttek az istenek rangsoráról"],
 tamp:"Babilon felemelkedése kit emelt fel?",magy:"A városok hatalmi súlya az istenek tekintélyét is növelte, például Babilon istenéét, Mardukét.",fun:"A mezopotámiaiak a csillagokból, állatok belső szerveiből és álmokból is jósoltak."}),
q("po07","alap","Lexika","egy","Görög és római istenek megfeleltetése","Melyik római isten felel meg Zeusznak?",{
 v:["Jupiter","Mars","Neptunus","Mercurius"],
 tamp:"A legnagyobb bolygó is a nevét viseli.",magy:"Jupiter a római főisten; Júnó és Minerva vele alkotta a három főistent.",fun:"Mars a háború, Neptunus a tenger istene."}),
q("po08","alap","Gondolkodtató","egy","A vallás és az állam kapcsolata Rómában","Mi jellemezte a római vallás viszonyát az állami élethez?",{
 v:["Az istenek tisztelete a közösség javát szolgáló, szigorú szertartásokhoz kötött feladat volt.","A vallás teljesen magánügy volt, az államnak és tisztviselőinek semmi köze sem lehetett hozzá.","Az államot kizárólag a Vesta-szüzek testülete irányította, a senatus csak a véleményüket kérte.","A rómaiak tiltottak minden idegen kultuszt, és soha nem vettek át más néptől istent."],
 tamp:"Gondolj a pontifex maximus címére!",magy:"A vallási élet a közélet része volt; a főpap, a pontifex maximus címet a császárok is viselték.",fun:"A pontifex maximus címet később a pápák is használták."}),
q("po09","plusz","Lexika","par","Egyiptomi istenek: Ré, Ozirisz, Ízisz","Párosítsd az egyiptomi isteneket!",{e:true,
 parok:[["Ré","napisten"],["Ozirisz","az alvilág és a halál utáni élet ura"],["Ízisz","Ozirisz felesége, anyaistennő"]],
 tamp:"A napisten neve a legrövidebb.",magy:"A három isten az emelt szintű lexika része. Ízisz kultusza a Római Birodalomban is elterjedt.",fun:"Savariában (Szombathely) Ízisz-szentély maradványai kerültek elő."}),
q("po10","plusz","Lexika","par","Olümposzi istenek","Párosítsd a görög istent a feladatkörével!",{e:true,
 parok:[["Héra","Zeusz felesége, a házasság védelmezője"],["Arész","a háború"],["Aphrodité","a szépség és a szerelem"],["Poszeidón","a tenger"]],
 tamp:"Arész római megfelelője Mars.",magy:"A legismertebbek a tizenkét olümposzi isten; lakhelyüknek az Olümposzt tartották.",fun:"Aphrodité római megfelelője Venus."}),
q("po11","plusz","Forrás + ismeret","egy","Delphoi jósda szerepe","Hogyan használta Nagy Sándor a jóslatot a történet szerint?",{e:true,
 forrasSzoveg:["„Győzhetetlen vagy, fiam!”","A történet szerint Nagy Sándor tiltott napon érkezett Delphoiba, a jósnőt erővel vitte a templomba. Amikor a fenti szavakat hallotta, nem kért további jóslatot."],forrasJel:[EREDETI("Plutarkhosz, a delphoi jósnő szavai"),OSSZ("Plutarkhosz")],
 v:["A kikényszerített mondatot kedvező isteni jóslatként fogadta el.","A hosszas, hivatalos szertartás után kapott részletes tanácsot követte.","A jóslat hatására lemondott a perzsa hadjáratról.","A jósnőt a perzsák kémének tartotta, ezért nem hitt neki."],
 tamp:"Mit tett, miután meghallotta a mondatot?",magy:"A történet azt is mutatja, hogy a jóslatoknak politikai súlya volt: a kedvező jóslat igazolhatta a vállalkozást.",fun:"A delphoi jóslatokat Apollón papnője, Püthia adta."}),
q("po12","plusz","Gondolkodtató","egy","Ehnaton vallási reformja","Mi lehetett Ehnaton Aton-kultuszának hatalmi oka is?",{
 v:["A nagy gazdasági és politikai befolyású thébai Amon-papság hatalmának megtörése.","A zsidó vallás átvétele, mert a fáraó áttért a mózesi törvényekre.","A görög istenek meghonosítása a Nagy Sándorral kötött szövetség miatt.","A halottkultusz végleges eltörlése a piramisépítés költségei miatt."],
 tamp:"Kik veszítettek volna hatalmat?",magy:"A Kr. e. 14. századi reform Aton kizárólagos tiszteletét akarta bevezetni; utóda, Tutanhamon visszaállította a régi kultuszt.",fun:"Tutanhamont eredetileg Tutanhatonnak hívták."}),
q("po13","nehez","Forrás + ismeret","egy","A pontifex maximus politikai jelentősége","Miért volt hasznos a császároknak a pontifex maximus cím?",{
 forrasSzoveg:"„őt tekintik az isteni és emberi dolgok bírájának és eldöntőjének”",forrasJel:EREDETI("Festus ókori nyelvész a pontifex maximusról"),
 v:["A vallási tekintély a politikai hatalmat is erősítette, mert az uralkodó dönthetett a kultusz ügyeiben.","A cím megszabadította a császárt a hadsereg vezetésének terhétől, így lemondhatott a légiókról.","A cím csak jelképes volt: viselője semmilyen kérdésben sem nyilváníthatott véleményt.","A cím azt jelentette, hogy a császár a senatus helyett a Vesta-szüzek alárendeltje lett."],
 tamp:"Aki az isteni ÉS emberi dolgokban is dönt, annak a szava mit ér a politikában?",magy:"A vallási és politikai szerepek összekapcsolása erősítette a hatalmat. Az Augustus-ábrán is ott a cím a princeps tisztségei között.",fun:"A „pontifex” szót sokszor „hídépítőként” magyarázzák."}),
q("po14","nehez","Gondolkodtató","csoport","Vallási jelenségek besorolása","Melyik vallási jellemzőre ismersz?",{
 csoportok:["politeizmus","animizmus","uralkodókultusz","monoteizmus"],
 elemek:[["A forrásnak, a fának, a kőnek is lelket tulajdonítanak.",1],["Egyes elhunyt császárokat az istenek közé emelnek.",2],["Külön istene van a tengernek, a háborúnak és a szerelemnek.",0],["Egyetlen Isten van, más isteneket nem szabad tisztelni.",3]],
 tamp:"Mi a tisztelet tárgya, és hány van belőle?",magy:"A rómaiak kezdetben animisták voltak; később politeizmus és császárkultusz jellemezte őket. Ezek egymás mellett is létezhettek.",fun:"A „Janus-arcú” kifejezés a kétarcú római istenre utal."}),
q("po15","nehez","Gondolkodtató","egy","Miért fért meg a politeizmus az idegen istenekkel","Miért volt egy politeista római számára könnyebb elfogadni egy új istent, mint egy zsidónak vagy kereszténynek?",{
 v:["Egy sokistenhívő rendszerbe újabb isten is beilleszthető, az egyistenhit viszont kizárja a többi isten tiszteletét.","A római törvény minden polgárt kötelezett arra, hogy minden évben válasszon magának egy új, idegen istent is.","A rómaiak valójában nem hittek semmiféle istenben, ezért teljesen közömbös volt számukra, hogy mások mit tisztelnek.","A zsidók és a keresztények vallásában jóval több isten szerepelt, ezért náluk egyszerűen nem maradt már hely egy újnak."],
 tamp:"Mi történik a listával, ha nyitott, és ha egyelemű?",magy:"A rendszer logikája magyarázza a rómaiak befogadó magatartását és a keresztényekkel való konfliktust is.",fun:"A császárkorban több keleti kultusz is népszerű lett a birodalomban."})
]});

/* ===== Keleti vallások (emelt) – a 11. évf. tankönyv 174., 179. és 181. oldala alapján ===== */
const k=(id,szint,fajta,tipus,tudas,kk,x)=>q(id,szint,fajta,tipus,tudas,kk,{e:true,...x});
const T11=o=>OSSZ("11. évf. tankönyv, "+o+". o.");
MODULOK.push({id:"keleti-a",tema:"1.3-politeizmus",cim:"Keleti vallások: India és Kína",forras:"11. évf. tankönyv, 174., 179. és 181. o.",kerdesek:[
k("kv01","alap","Lexika","egy","Hinduizmus (brahmanizmus)","Melyik vallásnak a másik neve a brahmanizmus?",{
 v:["a hinduizmusnak","a buddhizmusnak","a taoizmusnak","a konfucianizmusnak"],
 tamp:"India eredeti, ősi vallásáról van szó.",magy:"A hinduizmus, más néven brahmanizmus, India ősi, politeista vallása.",fun:"India két világvallás bölcsője: a hinduizmusé és a buddhizmusé."}),
k("kv02","alap","Lexika","par","A hinduizmus legfontosabb istenei és a körforgás","Párosítsd a hindu istent a szerepével!",{
 parok:[["Brahma","a teremtő"],["Visnu","a megtartó"],["Siva","a pusztító"]],
 tamp:"A hinduk szerint a világ rendje: teremtés, megtartás, pusztulás.",magy:"A hinduizmus az örök világrendet körforgásnak fogja fel. A tankönyv szerint maguk az istenek is részei ennek a körforgásnak.",fun:"A hinduizmus követői szerint vallásuk a világ keletkezése óta létezik."}),
k("kv03","alap","Lexika","egy","Lélekvándorlás (reinkarnáció)","Mit jelent a lélekvándorlás (reinkarnáció)?",{
 v:["A lélek a halál után újjászületik, akár más társadalmi helyzetben.","A lélek a halál után örökre a megőrzött testben marad.","A hívő élete végéig zarándokként vándorol a szent helyek között.","Az istenek időről időre egy másik néphez költöznek át."],
 tamp:"A tankönyv szavával: újjászületés.",magy:"A reinkarnáció a hinduizmus központi eleme; a buddhizmus is ebből a körforgásból keres kiutat.",fun:"A latin eredetű „reinkarnáció” szó szerint ismételt testet öltést jelent."}),
k("kv04","alap","Kép + ismeret","egy","A lélekvándorlás tanának felismerése","Melyik vallási elképzelést szemlélteti a kép?",{
 kep:"img/lelekvandorlas.jpg",kepAlt:"Indiai stílusú festmény: több, különböző öltözetű alakot egymás után fehér vonalak kötnek össze.",kepFelirat:"Ábrázolás (11. évf. tankönyv, 179. o.)",
 v:["a lélek újabb és újabb életekbe születik","a halott szívét mérlegre teszik az alvilágban","az isten törvénytáblákat ad át egy prófétának","az olümposzi istenek lakomán döntenek a világról"],
 tamp:"Mi köti össze egymással az alakokat?",magy:"Az egymás után összekapcsolt, eltérő helyzetű alakok a lélek vándorlását jelenítik meg.",fun:"Érettségin a képnél mindig azt nevezd meg, ami látható, és kösd hozzá a tanult fogalmat."}),
k("kv05","alap","Forrás + ismeret","egy","Reinkarnáció és kasztrendszer kapcsolata","Mi határozza meg ezen elképzelés szerint, milyen formában születik újjá a lélek?",{
 forrasSzoveg:"A hinduizmus szerint a lélek újra és újra megszületik. Az új élet formája jutalom vagy büntetés. Ehhez a tanításhoz kapcsolódik a társadalom kasztrendszere is.",forrasJel:T11("179"),
 v:["az előző élet","a halálkor uralkodó király döntése","a temetésre fordított pénz összege","a pártfogóul választott isten neve"],
 tamp:"Mit jutalmaz vagy büntet az új élet?",magy:"Az újjászületés formája az előző élet jutalma vagy büntetése; így a tan a társadalmi helyzetet is magyarázta.",fun:"A hinduizmus tanítása szerint az istenek sem állnak kívül az örök körforgáson."}),
k("kv06","alap","Lexika","sorrend","A kasztrendszer hierarchiája","Rakd sorba a kasztokat a legtekintélyesebbtől lefelé!",{
 elemek:["brahminok (papok, értelmiség)","ksatriják (harcosok, államférfiak)","vaisják (kereskedők, gazdálkodók)","súdrák (kétkezi munkások, szolgák)"],
 tamp:"A papok állnak legfelül.",magy:"Brahminok → ksatriják → vaisják → súdrák. A kasztokon kívül álltak a páriák (dalitok). A kasztba beleszületett az ember, és nem változtathatta meg.",fun:"A „kaszt” szó a portugál „casta” (faj, fajta) szóból ered."}),
k("kv07","alap","Lexika","tobb","Buddhizmus","Mely állítások igazak a buddhizmusra? Több jó válasz is van!",{
 jo:["A lélek állandó körforgásának megtörésére törekszik.","A vágyakról való lemondást ajánlja.","Alapítója Gautáma Sziddhártha, a Buddha."],
 rossz:["Célja az egyre előkelőbb kasztban való örök újjászületés.","Kínában alakult ki, és onnan jutott el Indiába."],
 tamp:"Három jó válasz van.",magy:"A Kr. e. 6–5. században élt Buddha szerint a vágyakról való lemondással és erkölcsi parancsok követésével ki lehet lépni a reinkarnáció körforgásából.",fun:"A buddhizmus Kínába is eljutott, és ott a tankönyv szerint a legbefolyásosabb vallássá vált."}),
k("kv08","alap","Lexika","egy","Taoizmus","Mi a tao a taoista tanítás szerint?",{
 v:["megváltoztathatatlan természettörvény, amelyhez az embernek alkalmazkodnia kell","az uralkodó törvénykönyve, amely a tisztviselők kötelességeit szabályozza","az újjászületésekből való végső megszabadulás állapota, a lélek célja","a legelőkelőbb társadalmi réteg, amelybe csak beleszületni lehetett"],
 tamp:"A természet rendjéről van szó, nem ember alkotta törvényről.",magy:"A tao a megváltoztathatatlan természettörvény. A taoizmust a hagyomány szerint Lao-ce alapította a Kr. e. 6. században Kínában.",fun:"Lao-ce nevéhez kötik „Az út és az erény könyve” című művet; magyarra Weöres Sándor is lefordította."}),
k("kv09","plusz","Lexika","csoport","Hinduizmus és buddhizmus összehasonlítása","Melyikre igaz?",{
 csoportok:["mindkettőre","a hinduizmusra","a buddhizmusra"],
 elemek:[["Indiában alakult ki, és számol a lélek újjászületésével.",0],["Brahmát, Visnut és Sivát tartja a legfontosabb isteneknek.",1],["Egy történeti személy erkölcsi parancsait követi a megszabadulásért.",2],["A kasztrendszer magyarázatához kapcsolódik.",1]],
 tamp:"A buddhizmus hindu környezetben jött létre: a körforgás gondolata közös.",magy:"Közös az indiai eredet és az újjászületés gondolata. A buddhizmus a körforgásból való kilépés útját hirdeti.",fun:"Buddha eredeti neve Gautáma Sziddhártha volt."}),
k("kv10","plusz","Helyzet + ismeret","egy","A buddhista tanítás alkalmazása","Melyik tanács felel meg a buddhizmus felfogásának?",{
 forrasSzoveg:"Valaki azt kérdezi: hogyan léphetnék ki az újjászületések körforgásából?",forrasJel:KITALALT,
 v:["Mondj le a vágyakról, és kövesd az erkölcsi parancsokat!","Mutass be minél több áldozatot, hogy előkelőbb kasztba juss!","Gyűjts vagyont, mert a gazdag ember lelke nem születik újjá!","Várj türelmesen, mert a körforgásból senki sem léphet ki!"],
 tamp:"Mit kell elengedni?",magy:"Buddha tanítása szerint erkölcsös életmóddal és a vágyakról való lemondással a lélek eljuthat a nirvánába, és nem kell újjászületnie.",fun:"A tankönyv a nirvánát az örök megsemmisülés vagy boldogság helyeként írja le."}),
k("kv11","plusz","Lexika","par","Keleti vallások fogalmai","Párosítsd!",{
 parok:[["reinkarnáció","a lélek újjászületése"],["nirvána","az állapot vagy hely, ahonnan a léleknek nem kell újjászületnie"],["tao","megváltoztathatatlan természettörvény"],["kaszt","születéssel meghatározott, zárt társadalmi csoport"],["pária (dalit)","a kasztokon kívül rekedt ember"]],
 tamp:"Kezdd azokkal, amelyekben biztos vagy.",magy:"Ezekkel a fogalmakkal röviden jellemezhetők az indiai és a kínai tanítások.",fun:"Az indiai kormány az 1950-es években törvényen kívül helyezte a kasztrendszert, de vidéken ma is létezik."}),
k("kv12","plusz","Forrás + ismeret","egy","A taoizmus életelve","Melyik tanításra ismersz a leírásban?",{
 forrasSzoveg:"Az ember tehetetlen a természet törvényével szemben, ezért alkalmazkodnia kell hozzá. A mesterséges dolgokat, még az államot is el kell vetni. Az ideális élet kis faluközösségben zajlik; ha ez nem lehetséges, ki kell vonulni a világból.",forrasJel:T11("181"),
 v:["a taoizmusra","a konfucianizmusra","a hinduizmusra","a zsidó vallásra"],
 tamp:"Passzív, szemlélődő életforma.",magy:"A taoizmus a szemlélődést és az alkalmazkodást ajánlja. Európai szemmel inkább filozófiai irányzatnak tűnik.",fun:"Kínában a vallási, a világi és az állami kultuszok összefonódtak."}),
k("kv13","nehez","Gondolkodtató","egy","Vallás és társadalmi rend","Hogyan segíthette a lélekvándorlás tana a kasztrendszer elfogadtatását?",{
 v:["A születési helyzet az előző élet jutalmának vagy büntetésének látszott, ezért a rend igazságosnak tűnhetett.","A tan szerint minden ember azonos helyzetbe születik, ezért a társadalmi különbségeket senki sem vette észre.","A tan arra buzdított, hogy az alsóbb kasztok tagjai még ebben az életben foglalják el a felsőbbek helyét.","A tan szerint az előző életnek nincs következménye, ezért a kasztot az uralkodó évente újraosztotta."],
 tamp:"Ha a helyzetem a korábbi életem következménye, mit gondolok a rendről?",magy:"A vallási tanítás a megváltoztathatatlan társadalmi rendet magyarázta és igazolta. Vallás és hatalom kapcsolatát más koroknál is érdemes így elemezni.",fun:"A kasztrendszer törvényi eltörlése óta is hat a mindennapokra, főleg a nagyvárosoktól távoli vidékeken."}),
k("kv14","nehez","Gondolkodtató","csoport","Vallások halál utáni elképzeléseinek összehasonlítása","Melyik vallási elképzeléshez tartozik a mondat?",{
 csoportok:["kereszténység","buddhizmus","ókori egyiptomi vallás"],
 elemek:[["A lélek sorsáról a mérlegre tett szív dönt.",2],["A cél a vágyak elengedése és a körforgásból való kilépés.",1],["A megváltás Jézus halálához és feltámadásához kötődik.",0],["A test megőrzése fontos a halál utáni lét számára.",2]],
 tamp:"Mérleg és múmia, nirvána, megváltás.",magy:"A halál utáni létről alkotott elképzelések jól összehasonlíthatók, ez gyakori érvelési szempont.",fun:"Az egyiptomi alvilági mérlegen a szív ellensúlya az igazságot jelképező toll volt."}),
k("kv15","nehez","Forrás + ismeret","csoport","Taoizmus és konfucianizmus szembeállítása","Melyik kínai tanítás követője mondaná?",{
 forrasSzoveg:["A taoizmus szerint alkalmazkodni kell a természet törvényéhez; a mesterséges dolgokat, az államot is el kell vetni.","Konfuciusz szerint mindenkinek megvan a helye a társadalom rangsorában; fontos a tekintélytisztelet, a tanulás és a feljebbvalók jó példája."],forrasJel:[T11("181"),T11("181")],
 csoportok:["taoista","konfuciánus"],
 elemek:[["A fiatal tisztelje a szüleit és az idősebbeket.",1],["A bölcs visszavonul, és hagyja, hogy a dolgok a maguk útján menjenek.",0],["A jó rendhez példamutató, emberséges vezetők kellenek.",1],["Az ideális életben nincs szükség államra.",0]],
 tamp:"Ki építi, és ki utasítja el a társadalmi rangsort?",magy:"A taoizmus passzív, szemlélődő; a konfucianizmus a társadalmi rendet és a kötelességeket hangsúlyozza. A Kr. e. 2. századtól az utóbbi lett a hivatalos állami ideológia. (A követelmények fogalmai között a taoizmus szerepel; a konfucianizmus itt az összehasonlítást segíti.)",fun:"Konfuciusz eszméit a tanítványai jegyezték le."})
]});
})();
