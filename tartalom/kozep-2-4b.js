/* 2.4 Az eredet kérdései; a magyar törzsszövetség Etelközben (9. évf. tankönyv, 110–112., 115. o.; 12. évf. 153–154. o.) */
(()=>{
const OSSZ=s=>"Összefoglalás, nem szó szerinti idézet – "+s;
const EREDETI=s=>"Eredeti részlet – "+s;
const KITALALT="Gyakorlásra írt élethelyzet (nem történeti forrás)";
const kep=(f,alt,fel)=>({kep:"img/"+f+".jpg",kepAlt:alt,kepFelirat:fel});
const q=(id,szint,fajta,tipus,tudas,k,x)=>({id,szint,fajta,tipus,tudas,k,...x,...(x.forrasSzoveg&&fajta.startsWith("Forrás")?{forrasKell:true}:{})});
const FA=kep("urali-nyelvfa","Faábra: a törzs neve uráli nyelvek; egyik ága a szamojéd, a másik a finnugor nyelvek. A finnugor ág finn-permi és ugor ágra oszlik; az ugor ágon három nyelv: magyar, manysi és hanti.","Az uráli nyelvek (9. évf. tankönyv, 110. o.)");
const VAN=kep("vandorlas-modellek","Két térkép egymás mellett a magyarok vándorlásáról Magna Hungariától a Kárpát-medence felé. A bal oldalin a nyíl 600 körül indul, és Levédián át vezet Etelközbe. A jobb oldalin a nyíl a 9. század közepén egyenesen Etelközbe tart; rózsaszín foltok jelzik a régészeti párhuzamokat.","A magyar vándorlás két modellje: balra a nyelvészet és az írott források, jobbra a régészet alapján (9. évf. tankönyv, 111. o.)");

MODULOK.push({id:"eredet",tema:"2.4-eredet",cim:"Honnan tudjuk? Az eredet kérdései",forras:"9. évf. tankönyv, 110., 115. o.; 12. évf. tankönyv, 153. o.",kerdesek:[
q("er01","alap","Lexika","par","A segítő tudományok","Párosítsd a tudományt azzal, amit vizsgál!",{
 parok:[["nyelvészet","a nyelvek szerkezetét, szókincsét, rokonságát"],["régészet","a feltárt településeket, sírokat, tárgyakat"],["néprajz","a hagyományokat, például a mondákat és a népzenét"],["archeogenetika","a régen élt emberek öröklődő vonásait"]],
 tamp:"Az utolsó a legfiatalabb tudományág.",magy:"Írott forrásból kevés van, ezért a történettudomány több tudomány eredményeire támaszkodik. Ezek néha ellentmondanak egymásnak.",fun:"Az archeogenetika csak a 21. század technikai fejlődésével alakult ki."}),
q("er02","alap","Ábra + ismeret","egy","A magyar nyelv legközelebbi rokonai","Az ábra alapján melyik két nyelv áll a legközelebb a magyarhoz?",{
 ...FA,v:["a manysi és a hanti","a finn és az észt","a komi és az udmurt","a mordvin és a mari"],
 tamp:"Melyik nyelvek vannak a magyarral egy ágon?",magy:"A magyar az ugor ághoz tartozik, a manysival és a hantival együtt.",fun:"A finn és az észt népnek ma saját állama van, mégis távolabbi rokonaink a nyelvfa szerint."}),
q("er03","alap","Lexika","egy","Finnugor nyelvrokonság","Melyik állítás helyes a magyar nyelv eredetéről a tudomány mai álláspontja szerint?",{
 v:["a magyar finnugor nyelv, ezt a nyelv szerkezete és szókincse igazolja","a magyar a török nyelvcsalád tagja, mert sok török szavunk van","a magyar a hun nyelv egyenes folytatása, ezt a krónikák bizonyítják","a magyar rokontalan nyelv, eredetéről semmit sem lehet tudni"],
 tamp:"A tankönyv szerint ez a vita lezárult.",magy:"A magyar finnugor nyelv. A török jövevényszavak érintkezést jeleznek, nem nyelvrokonságot.",fun:"A finnugor rokonság gondolata a 18. században született, és kezdetben sokan hevesen elutasították."}),
q("er04","alap","Gondolkodtató","egy","Nyelvrokonság és származás","Egy diák így érvel: „A magyar nyelv finnugor, tehát minden mai magyar biológiailag a manysik rokona.” Mi a hiba?",{
 v:["a nyelvrokonság nem jelent szükségszerűen vérségi rokonságot","a manysi nyelv valójában nem tartozik semmilyen nyelvcsaládhoz","a magyar nyelv nem finnugor, ezért az első állítás is téves","a genetika csak a ma élő emberek nyelvét képes vizsgálni"],
 tamp:"Egy nyelvet át is lehet venni.",magy:"A rokon nyelveket beszélő népek biológiailag nem feltétlenül rokonok. A nyelv és a gének története eltérhet.",fun:"A sztyeppei népeknél gyakori volt a nyelvcsere és a csoportok összeolvadása."}),
q("er05","alap","Lexika","egy","A hun–magyar rokonság","Hogyan viszonyul a tudomány a hun–magyar rokonság középkori eredetű hagyományához?",{
 v:["tudományos érvek nem támasztják alá","a finnugor nyelvrokonság bizonyítja","a latin Hungarus szó egyértelműen igazolja","a genetika minden magyarra kimutatta"],
 tamp:"A krónikák hagyománya és a bizonyíték nem ugyanaz.",magy:"A hun–magyar rokonságot tudományos érvek nem támasztják alá, bár nem zárható ki, hogy egyes hun népelemek csatlakoztak a magyarokhoz.",fun:"A Hungarus név feltehetően nem a hunoktól, hanem a török nyelvű onogurok nevéből ered."}),
q("er06","alap","Forrás + ismeret","egy","Genetikai eredmények","Milyen következtetést támaszt alá a kutató megállapítása?",{
 forrasSzoveg:"A gazdag honfoglaló sírok mintái ázsiai népességekkel mutattak rokonságot. A köznépi temetők és a mai magyarok, székelyek mintáiban viszont csak kevés az ázsiai eredetű anyai vérvonal.",forrasJel:OSSZ("Raskó István kutató nyilatkozata, 2007"),
 v:["viszonylag kevés honfoglaló érkezett az itt talált népességhez képest","a honfoglalás előtt a Kárpát-medencében egyáltalán nem élt senki","a mai magyarok szinte kizárólag a gazdag sírokban fekvők leszármazottai","a köznépi temetőkben kizárólag ázsiai eredetű embereket temettek el"],
 tamp:"Miért „hígult fel” a hozott vérvonal?",magy:"A kutató szerint a honfoglalók vérvonala felhígult a helyben élőkével, ami arra utal, hogy a honfoglalók viszonylag kevesen voltak. A vizsgálat 2007-es, a genetika azóta is gyorsan fejlődik.",fun:"A mai magyar népességben az európai genetikai jelleg a domináns."}),
q("er07","alap","Lexika","egy","A régészet korlátja","Miért nem azonosítható egy sztyeppei régészeti lelet mindig biztosan egy néppel?",{
 v:["több nép tárgyai hasonlóak voltak, és a kereskedelem is terjesztette őket","a sztyeppei népek soha nem temették el halottaikat, és tárgyakat sem készítettek","a régészeti leletek a középkorban egytől egyig megsemmisültek a tüzekben","a törvény tiltja a sírokban talált tárgyak tudományos vizsgálatát"],
 tamp:"Mit jelent, hogy hasonló fegyvereket használtak?",magy:"A nomádok fegyverzete és díszítőművészete hasonló volt, és egy tárgy kereskedelem útján is messzire juthatott.",fun:"A honfoglalás kori férfisírokból gyakran kerülnek elő díszes tarsolylemezek."}),
q("er08","alap","Lexika","tobb","Néprajzi kapcsolatok","Mit mutatnak a néprajz eredményei? Több jó válasz is van!",{
 jo:["a mondai motívumok többnyire sztyeppei kapcsolatokra utalnak","a népzene egyes kaukázusi népek zenéjével rokon vonásokat mutat","a néprajz főként a közelmúltban gyűjtött anyaggal dolgozik"],
 rossz:["a néprajz a 9. században lejegyzett magyar népdalgyűjteményeken alapul","a néprajz egyedül eldönti az őshaza pontos helyét"],
 tamp:"Gondold meg, mikor gyűjtötték a népdalokat! Három jó válasz van.",magy:"A néprajz értékes párhuzamokat mutat, de mivel a gyűjtött anyag újkori, óvatosan kell visszavetíteni a múltba.",fun:"A népzene az ujgurok zenéjével is mutat rokonságot."}),
q("er09","plusz","Lexika","egy","A magyar nyelv önállósulása","Mikor alakulhatott ki és vált önállóvá a magyar nyelv az ugor alapnyelvből?",{
 v:["Kr. e. 1000 és 500 között","Kr. u. 800 és 900 között","Kr. e. 5000 körül","a honfoglalás után"],
 tamp:"Jóval a 9. század előtt.",magy:"A tankönyv szerint Kr. e. 1000 – Kr. e. 500 között.",fun:"A magyarokra valószínűleg vonatkozó legkorábbi írott források ennél jóval későbbiek: a 9. századból valók."}),
q("er10","plusz","Forrás + ismeret","egy","A honfoglalók hitvilága","Melyik elképzeléshez kapcsolható az égig érő fa mesemotívuma?",{
 forrasSzoveg:"A sámán világképében az eget, a földet és az alvilágot a világfa köti össze. A sámán, akinek magyar neve táltos is lehetett, a közösség és a szellemek között közvetített.",forrasJel:OSSZ("Sitkei Dóra néprajzi-nyelvi tanulmánya, 2017"),
 v:["a háromosztatú világot összekötő világfához","a keresztény Szentháromságról szóló tanításhoz","az iszlám öt pillérének rendjéhez","a lovaggá avatás három fokozatához"],
 tamp:"Hány részből áll a világ, és mi köti össze őket?",magy:"A háromosztatú (ég–föld–alvilág) világ elemeit a világfa, más néven életfa kapcsolja össze. Emlékét a népmesék őrizhetik.",fun:"A turul- és a csodaszarvasmonda az állatőstől való származás hitére utalhat."}),
q("er11","plusz","Lexika","egy","A székely–magyar rovásírás","Melyik állítás helyes a rovásírásról?",{
 v:["hangjelölő betűírás, eredete máig tisztázatlan","képírás, amely a latin betűkből alakult ki","a magyar királyi kancellária hivatalos írása volt","szótagírás, amelyet Szent István vezetett be"],
 tamp:"A neve a készítés módjára utal.",magy:"A rovásírást a honfoglaló magyarság egyes csoportjai használták; a székelyeknél az újkorban is élt. A 12.-es tankönyv szerint feltehetően török törzsektől vették át.",fun:"Jelkészletének első ismert lejegyzése, a nikolsburgi ábécé 1483-ból való."}),
q("er12","plusz","Lexika","egy","Magna Hungaria","Mit neveztek a középkorban Magna Hungariának?",{
 e:true,v:["a Volga vidékén lévő régi magyar szállásterületet","a Kárpát-medence egészét Szent István király országában","a Fekete-tenger északi partján elterülő Etelközt","a Kazár Birodalom Volga menti fővárosát és környékét"],
 tamp:"A név „Régi Magyarországot” jelent.",magy:"A Volga vidékét (a mai Baskíria táját) nevezték így; Julianus barát a 13. században itt talált magyarul beszélőkre.",fun:"A latin magna szó itt inkább „régi” értelmű, bár szó szerint „nagy”."}),
q("er13","nehez","Gondolkodtató","egy","Ellentmondó eredmények","Egy régészeti és egy nyelvészeti eredmény ellentmond egymásnak. Mi a tudományosan leghelyesebb eljárás?",{
 v:["mindkettő módszerét és korlátait megvizsgálni, majd a kérdést nyitva hagyni, ha kell","mindig a nyelvészeti eredményt elfogadni, mert az a régebbi tudományág","mindig a régészeti eredményt elfogadni, mert a tárgyak sohasem tévedhetnek","azt az eredményt választani, amelyik a középkori krónikák szövegével egyezik"],
 tamp:"Egyik tudomány sem tévedhetetlen.",magy:"Az őstörténetben a különböző tudományok gyakran eltérő képet adnak. A bizonyítékok súlyát és korlátait kell mérlegelni; van, amit jelenleg nem tudunk biztosan.",fun:"A 2000-es évektől a régészet új lendületet kapott, és a korábbi vándorlási modell egy részét is megkérdőjelezte."}),
q("er14","nehez","Gondolkodtató","egy","A jövevényszavak mint forrás","A magyarban több száz, állattenyésztéssel és földműveléssel kapcsolatos török jövevényszó van. Mire lehet ebből a legbiztosabban következtetni?",{
 v:["a magyarok tartós kapcsolatban éltek török nyelvű népekkel","a magyar nyelv valójában a török nyelvcsaládba tartozik","minden magyar török nyelvű népek leszármazottja","a magyarok a földművelést Európában tanulták a németektől"],
 tamp:"A szókölcsönzés mit feltételez?",magy:"A jövevényszavak érintkezést és kulturális hatást jeleznek. Nem változtatják meg a nyelv alapvető rokonságát, és a származásról sem döntenek.",fun:"A kutatók szerint a török hatás a földművelés elterjedéséhez is kapcsolódhat."}),
q("er15","nehez","Forrás + ismeret","egy","A krónikás hagyomány mint forrás","Mit bizonyít önmagában egy ilyen krónikarészlet?",{
 forrasSzoveg:"A hunok története a magyarok történetének előzménye; a magyarok a hunok rokonai.",forrasJel:OSSZ("a középkori magyar krónikák (például Kézai Simon, Képes krónika) felfogása"),
 v:["azt, hogy a krónikák korában így gondolkodtak az eredetről","azt, hogy a hun és a magyar nyelv bizonyíthatóan azonos","azt, hogy minden honfoglaló Attila vérszerinti leszármazottja","azt, hogy a finnugor nyelvrokonság elmélete téves"],
 tamp:"Mikor írták, és mit tudhatott a szerző?",magy:"A krónika évszázadokkal a hunok után született: biztosan a középkori magyar történeti tudatról árulkodik. A hun rokonságot a tudomány nem igazolja.",fun:"Ez a hagyomány a magyar kultúrában ma is erősen él."})
]});

MODULOK.push({id:"etelkoz",tema:"2.4-eredet",cim:"Vándorlás és törzsszövetség Etelközben",forras:"9. évf. tankönyv, 111–112. o.; 12. évf. tankönyv, 153–154. o.",kerdesek:[
q("et01","alap","Lexika","beir","Etelköz","Mi volt a magyarok utolsó szállásterületének neve a Kárpát-medencébe költözés előtt?",{
 valasz:["etelköz","etelkoz"],minta:"Etelköz",
 tamp:"A neve folyók közére utal.",magy:"Etelköz valószínűleg a Dnyeper és a Kárpátok közötti terület volt, bár pontos helyéről eltérnek a vélemények.",fun:"A magyarok innen indultak a Kárpát-medencébe."}),
q("et02","alap","Térkép + ismeret","egy","A két vándorlási modell","Mi a két térképen látható modell egyik legfontosabb különbsége?",{
 ...VAN,v:["a bal oldalin évszázadokig tart az út Levédián át, a jobb oldalin rövid","a bal oldalin a magyarok délre mennek, a jobb oldalin Skandináviába","a bal oldalin nem szerepel Etelköz, a jobb oldalin nem szerepel a Volga","a bal oldalin a vándorlás a Kárpát-medencéből indul Magna Hungaria felé"],
 tamp:"Figyeld az évszámokat és a köztes állomást!",magy:"A nyelvészeti–írásos modell hosszú, Levédián át vezető vándorlást feltételez; az újabb régészeti modell szerint a 9. században néhány évtized alatt eljutottak Etelközbe.",fun:"Egy harmadik kutatói irány a Kaukázus és a Kubán vidékén keresi az őshazát."}),
q("et03","alap","Forrás + ismeret","egy","Nomád életmód","Melyik életmódra utal a leírás?",{
 forrasSzoveg:"„Sátraik vannak és együtt vonulnak a sarjadó fűvel”",forrasJel:EREDETI("Ibn Ruszta és Gardízi muszlim szerzők leírása a magyarokról, 10. század első fele"),
 v:["vándorló, nagyállattartó (nomád) életmódra","falvakban élő, kizárólag földművelő életmódra","kőházas városokban űzött kézműiparra","tengerparti halászó és hajózó életmódra"],
 tamp:"Miért vonulnak a fűvel?",magy:"A nomádok állataikkal a legelőket követték, sátorban (jurtában) laktak. Ugyanez a forrás szántóföldeket is említ: a földművelés sem volt ismeretlen.",fun:"A forrás díszes, ezüstveretes fegyvereikről és gazdagságukról is ír."}),
q("et04","alap","Lexika","egy","A kabarok","Kik voltak a kabarok?",{
 v:["a Kazár Birodalomtól elszakadt, a magyarokhoz csatlakozó csoportok","a magyarok etelközi szállásait feldúló, keletről érkező nomád harcosok","a Kárpát-medencében már korábban birodalmat szervező avar uralkodók","a magyarok hét törzsének élén álló, vér szerint választott törzsfők"],
 tamp:"Csatlakoztak, nem ellenségek voltak.",magy:"A kabarok kazár néptöredék, amely a magyarokkal együtt költözött Etelközbe.",fun:"A sztyeppei törzsszövetségekhez gyakran csatlakoztak vagy váltak le csoportok."}),
q("et05","alap","Lexika","egy","A vérszerződés","Mit pecsételtek meg a monda szerint a vérszerződéssel?",{
 v:["a törzsek szövetségét és a fejedelemválasztást","a tartós békét a besenyőkkel és a dunai bolgárokkal","a magyar törzsfők közös megkeresztelkedését","a Dunántúl felosztását a bajor szövetségesekkel"],
 tamp:"A hét törzs ügye volt.",magy:"Etelközben a hét törzs fejedelmévé Álmost (más források szerint Árpádot) választották; ezt a monda szerint vérszerződés erősítette meg.",fun:"A hagyomány szerint a törzsfők vérüket egy edénybe csorgatták."}),
q("et06","alap","Forrás + ismeret","egy","Fejedelemválasztás","Melyik szertartást írja le a bizánci császár?",{
 forrasSzoveg:"„pajzsra emelvén, fejedelemmé tették”",forrasJel:EREDETI("Bíborbanszületett Konstantin: A birodalom kormányzásáról, 950 körül; Árpádról, akinél ezt a kazár szokás szerinti módnak mondja"),
 v:["a pajzsra emeléses beiktatást","a vérszerződés megkötését","a pápai koronázást","a lovaggá ütést"],
 tamp:"A részlet maga megmondja a mozdulatot.",magy:"Konstantin szerint Árpádot kazár szokás szerint pajzsra emelve tették fejedelemmé. Ez eltér a vérszerződés mondai hagyományától.",fun:"Konstantin azt is írja, hogy azóta a fejedelem mindig Árpád nemzetségéből kerül ki."}),
q("et07","alap","Lexika","egy","A törzs","Melyik meghatározás illik a nomád törzsre?",{
 v:["a nemzetségi társadalom legnagyobb egysége, gyakran mondai közös őssel","egy ispán által vezetett, a király által kijelölt területi igazgatási egység","azonos mesterséget űző városi kézművesek érdekvédelmi szervezete","egy püspök vezette, plébániákból álló egyházkormányzati terület"],
 tamp:"A közös származás tudata tartotta össze.",magy:"A törzs a vérségi alapú (valójában többnyire fiktív közös őstől eredeztetett) nemzetségi társadalom legnagyobb egysége.",fun:"A magyar törzsszövetséget hét törzs és a csatlakozott kabarok alkották."}),
q("et08","alap","Lexika","sorrend","A vándorlás a nyelvészeti modell szerint","Rakd sorba az állomásokat a hagyományos (nyelvészeti–írásos) modell szerint!",{
 elemek:["a Volga vidéke (Magna Hungaria)","Levédia, kazár fennhatóság alatt","Etelköz","a Kárpát-medence"],
 tamp:"Keletről nyugatra.",magy:"Magna Hungaria – Levédia – Etelköz – Kárpát-medence. Az újabb régészeti modell nem számol a hosszú levédiai tartózkodással.",fun:"Levédia neve talán Levedi törzsfő nevéből ered."}),
q("et09","plusz","Forrás + ismeret","egy","Kettős fejedelemség","A forrás szerint ki gyakorolta a tényleges hatalmat hadi ügyekben?",{
 forrasSzoveg:"„Minden magyar a gyula nevű főnökük parancsait követi háború dolgában”",forrasJel:EREDETI("Ibn Ruszta, 10. század első fele. Előtte azt írja, hogy a kende csak névleg a királyuk."),
 v:["a gyula","a kende","a kazár kagán","a törzsek gyűlése"],
 tamp:"Kinek a parancsát követik?",magy:"A forrás a történészek egy része által feltételezett kettős fejedelemséget írja le: a kende a névleges, a gyula a tényleges vezető.",fun:"A gyula tisztségnév később személynévként is élt: Géza felesége, Sarolt egy erdélyi gyula leánya volt."}),
q("et10","plusz","Forrás + ismeret","egy","Levedi visszautasítása","Mit mutat a történet a kazárok és a magyarok viszonyáról?",{
 forrasSzoveg:"A kazár uralkodó magához hívatja Levedi vajdát, hogy az engedelmességért cserébe a magyarok fejedelmévé tegye. Levedi maga helyett Álmost vagy fiát, Árpádot ajánlja.",forrasJel:OSSZ("Bíborbanszületett Konstantin, 950 körül"),
 v:["a kazár uralkodó befolyást akart a magyar vezető kijelölésére","a magyarok és a kazárok között semmilyen kapcsolat sem volt","a kazár uralkodó a magyarok fejedelmének alattvalója volt","a magyarok ekkor már a Kárpát-medencében, a kazároktól függetlenül éltek"],
 tamp:"Mit kér a kagán cserébe?",magy:"A kazár uralkodó engedelmességet várt a kinevezendő fejedelemtől: ez a magyarok függő vagy szövetséges helyzetére utal. A forrás egy évszázaddal későbbi bizánci elbeszélés.",fun:"A magyarok a kazár fennhatóság idején adóztak és katonát adtak."}),
q("et11","plusz","Lexika","tobb","A székelyek eredete","Melyik állítás helytálló a székelyekről? Több jó válasz is van!",{
 jo:["eredetük máig nem tisztázott","magyar nyelvű népcsoport","a keleti határ védelme lett a feladatuk"],
 rossz:["bizonyítottan a finn néptől származnak","a 13. században Szászországból telepedtek be"],
 tamp:"Három jó válasz van.",magy:"A székelyek eredetéről több elmélet van (hun, avar, bolgár-török, vagy csatlakozott csoport). Határvédő szolgálatukért kiváltságot, adómentességet kaptak.",fun:"A rovásírás körükben maradt fenn a legtovább."}),
q("et12","plusz","Lexika","egy","A törzsszövetség laza jellege","Mi következett abból, hogy a sztyeppei szerveződés törzsek átmeneti szövetsége volt?",{
 v:["csoportok leválhattak, és újak is csatlakozhattak","egyetlen törzs sem hagyhatta el soha a szövetséget","minden törzs más földrészen élt egymástól elszigetelten","a törzsek élén mindig a király által kinevezett ispán állt"],
 tamp:"Gondolj a kabarokra!",magy:"A sztyeppei szövetségek összetétele változhatott: egy támadás után csoportok leváltak, mások csatlakoztak.",fun:"A hagyományos modell szerint a magyarok egy része, a szavárdok, dél felé szakadtak el."}),
q("et13","nehez","Gondolkodtató","egy","Törzsszövetségből fejedelemség","Miért mondhattak le a törzsfők önállóságuk egy részéről egy közös fejedelem javára?",{
 v:["a veszélyes sztyeppei környezetben az egységes vezetés erősebb védelmet adott","a közös fejedelem eltörölte a törzseket, és mindenkit jobbággyá tett","a pápa csak egy keresztény fejedelemnek engedte meg a vándorlást","a törzsfők így mentesültek minden katonai kötelezettség alól"],
 tamp:"Milyen helyzetben előny az egyetlen vezér?",magy:"A háborúk és vándorlások idején az egységes parancsnokság előny volt. A törzsfők hatalma azonban a honfoglalás után is jelentős maradt.",fun:"A törzsfők megjelölésére használt „úr” szóból eredeztetik az „uruszág”, a mai „ország” szavunkat."}),
q("et14","nehez","Forrás + ismeret","egy","Két hagyomány Etelközről","A bizánci elbeszélés pajzsra emelésről, a magyar hagyomány vérszerződésről szól. Mi a legmegalapozottabb történészi hozzáállás?",{
 forrasSzoveg:["A magyarok Árpádot kazár szokás szerint pajzsra emelve tették fejedelemmé.","Etelközben a hét törzs vérszerződéssel pecsételte meg szövetségét; fejedelemmé Álmost választották."],
 forrasJel:[OSSZ("Bíborbanszületett Konstantin, 950 körül"),OSSZ("a magyar mondai–krónikás hagyomány (Anonymus nyomán)")],
 v:["mindkettőt a szerző, a kor és a műfaj figyelembevételével kell mérlegelni","a magyar hagyomány biztosan igaz, mert magyar szerző jegyezte le","a bizánci elbeszélés biztosan minden részletében pontos, mert császár írta","mivel eltérnek, bizonyos, hogy sohasem létezett magyar fejedelem"],
 tamp:"Ki, mikor, milyen céllal írt?",magy:"Konstantin közelebb élt az eseményekhez, de kívülálló, és hallomásból dolgozott; Anonymus mintegy 300 évvel később írt, saját korának szemléletével. Az eltérés óvatosságra int.",fun:"Abban a két hagyomány egyezik, hogy az Árpád-nemzetség kapta a vezető szerepet."}),
q("et15","nehez","Gondolkodtató","egy","Írott forrás és népnév","A 9–10. századi külföldi források a magyarokat gyakran „türkök” néven említik. Miért nem bizonyítja ez, hogy a magyar nyelv török volt?",{
 v:["a népnév az életmódon és kapcsolatokon is alapulhatott, nem csak a nyelven","a középkori szerzők a „türk” szót kizárólag a finnugor nyelvekre használták","a külföldi forrásokban minden európai népet kivétel nélkül türknek hívtak","a források hamisítványok, ezért a bennük szereplő nevek semmit sem jelentenek"],
 tamp:"Mi alapján nevezhet meg egy kívülálló egy népet?",magy:"A sztyeppei népek hasonlóan éltek és harcoltak, és gyakran szövetségben álltak. A külső szemlélő ezek alapján is sorolhatta a magyarokat a törökök közé. A források ugor, hun és avar néven is említik őket.",fun:"Konstantin császár Magyarországot is „Turkiának” nevezi."})
]});
})();
