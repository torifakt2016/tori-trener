/* 2.2 Az uradalom, a földbirtokosok és jobbágyok – 9. évf. tankönyv, 82–86. o. */
(()=>{
const OSSZ=s=>"Összefoglalás, nem szó szerinti idézet – "+s;
const EREDETI=s=>"Eredeti részlet – "+s;
const KITALALT="Gyakorlásra írt élethelyzet (nem történeti forrás)";
const kep=(f,alt,fel)=>({kep:"img/"+f+".jpg",kepAlt:alt,kepFelirat:fel});
const q=(id,szint,fajta,tipus,tudas,k,x)=>({id,szint,fajta,tipus,tudas,k,...x,...(x.forrasSzoveg&&fajta.startsWith("Forrás")?{forrasKell:true}:{})});
const FALU=kep("uradalom-terkep","Egy középkori falu határának rajza: keskeny parcellákra osztott szántók őszi vetés, tavaszi vetés és ugar felirattal; udvarház, templom, plébánia, falu, malom, tó, patak, erdő, közös legelő, rét.","Egy középkori gazdaság térképe (9. évf. tankönyv, 86. o.)");

MODULOK.push({id:"uradalom-a",tema:"2.2-uradalom",cim:"Az uradalom és a jobbágyok",forras:"9. évf. tankönyv, 84–86. o.",kerdesek:[
q("ur01","alap","Lexika","egy","Az uradalom fogalma","Mi az uradalom?",{
 v:["egy földesúr hatalma alá tartozó, nagyobb földterület az ott élőkkel","a király udvarában szolgáló, fizetést kapó hivatalnokok állandó testülete","egy város saját önkormányzattal és vásárjoggal rendelkező kereskedőnegyede","a falu közösen használt legelője és erdeje"],
 tamp:"A földdel együtt az emberek feletti hatalom is járt.",magy:"Az uradalom egy földesúr hatalmának alávetett, nem feltétlenül egy tagban fekvő birtok. Gazdasági egység, de igazgatási, bíráskodási és katonai szervezet is lett.",fun:"A középkori uradalom a késő római kor nagybirtokaiból alakult ki."}),
q("ur02","alap","Lexika","egy","A jobbágy fogalma","Ki volt jobbágy a tankönyv meghatározása szerint?",{
 v:["személyében szabad, de földesúri joghatóság alatt gazdálkodó paraszt","az uradalomban tulajdonként adható-vehető, jogok nélküli rabszolga","saját földjén élő, senkinek sem adózó és senkitől sem függő paraszt","a földesúr fegyveres kíséretében szolgáló, birtokkal bíró lovag"],
 tamp:"Se nem rabszolga, se nem teljesen független.",magy:"A jobbágy személyében szabad volt, de a földesúr joghatósága alatt élt, és szolgáltatásokkal tartozott neki.",fun:"A jobbágyság szabad parasztokból, harcosokból, bérlőkből és felszabadított rabszolgákból alakult ki."}),
q("ur03","alap","Lexika","par","Az uradalom részei","Párosítsd a fogalmat a meghatározásával!",{
 parok:[["majorság","a földesúr saját kezelésében lévő birtokrész"],["jobbágytelek","a jobbágy által használt házhely és külső földek"],["udvarház","a földesúr és családja lakóhelye, az uradalom központja"],["közös használatú területek","erdő, legelő, folyó"]],
 tamp:"A majorságon a jobbágy is dolgozott, de a termés az úré volt.",magy:"A majorság és a jobbágytelek megkülönböztetése alapvető. A jobbágytelek belső telekből (házhely) és külső telekből állt.",fun:"Az udvarházakat idővel sok helyen várrá fejlesztették."}),
q("ur04","alap","Lexika","beir","Robot","Hogyan nevezzük azt a munkajáradékot, amikor a jobbágy saját eszközeivel a földesúr földjét műveli?",{
 valasz:["robot","a robot","robotmunka"],minta:"robot",
 tamp:"Ma egy gépet is így hívunk.",magy:"A robot a munkajáradék. A terményjáradék a termés egy részének beszolgáltatása.",fun:"A „robot” szláv eredetű, munkát jelentő szó; a gépember neve Karel Čapek cseh író művével terjedt el."}),
q("ur05","alap","Lexika","csoport","A jobbágy terhei","Milyen fajta szolgáltatás?",{
 csoportok:["munkajáradék","terményjáradék","egyházi teher"],
 elemek:[["A család lovával felszántja a majorsági földet.",0],["A termés meghatározott részét átadja a földesúrnak.",1],["A termés tizedrészét az egyháznak adja.",2],["Saját eszközeivel betakarítja az úr gabonáját.",0]],
 tamp:"Kinek és mit ad: munkát vagy terményt?",magy:"Ezek mellett pénzbeli illetékek (őrlés, sörfőzés), sok helyen fejadó és ajándékok, valamint királyi adók is terhelhették a jobbágyot.",fun:"Az egyházi tizedet latinul decimának nevezték."}),
q("ur06","alap","Forrás + ismeret","egy","Jobbágyi szolgáltatás felismerése","Milyen szolgáltatást ír elő a részlet?",{
 forrasSzoveg:"„bevetni azt saját gabonájukkal, és behozni azt a földesúr csűrjébe”",forrasJel:EREDETI("angliai oklevél, 1050 körül. Előtte egy meghatározott földterület felszántását írja elő a parasztoknak."),
 v:["munkajáradékot, saját vetőmaggal","pénzben fizetendő házassági díjat","az egyháznak járó tizedet","a királynak fizetett hadiadót"],
 tamp:"A paraszt dolgozik, és a saját gabonáját veti.",magy:"A paraszt az úr javára szánt, vet és beszállít: ez munkaszolgáltatás, amelyhez a vetőmagot is ő adja.",fun:"Ugyanez az oklevél pénzben (penny) fizetendő szolgáltatást is előír."}),
q("ur07","alap","Lexika","tobb","A jobbágy jogai","Mi illette meg a jobbágyot a tankönyv szerint? Több jó válasz is van!",{
 jo:["szabadon költözhetett","használhatta a telkét","lehetett saját vagyona és munkaeszköze","háború esetén számíthatott a földesúr védelmére"],
 rossz:["a telke a teljes tulajdona volt","mentesült az egyházi tized alól"],
 tamp:"Használat és tulajdon nem ugyanaz. Négy jó válasz van.",magy:"A jobbágy a telket használta, de nem volt annak tulajdonosa. Vagyonát örökíthette. A költözés joga a korszakban és helyenként eltérően érvényesült.",fun:"Magyarországon a szabad költözés körül a késő középkorban többször is törvényt hoztak."}),
q("ur08","alap","Gondolkodtató","egy","A földesúri hatalom jellege","Miért mondhatjuk, hogy az uradalom több volt, mint gazdasági egység?",{
 v:["A földesúr bíráskodott, hivatalokat működtetett és fegyveres erőt is tarthatott.","Az uradalomban kizárólag távolsági kereskedelmet folytattak, a földművelés a városokra maradt.","Minden uradalom saját, a királytól és az egyháztól is független vallást alapított.","Az uradalom lakói minden évben gyűlésen választották meg, ki legyen a következő földesúr."],
 tamp:"Gondolj az igazságszolgáltatásra!",magy:"Az uradalom igazgatási, bíráskodási és katonai szervezetté vált, ami a királyi hatalommal szemben is erősítette a földesurakat.",fun:"A földesurak templomot is építettek birtokukon, és ők gondoskodtak a pap ellátásáról."}),
q("ur09","plusz","Lexika","egy","Úriszék","Mi volt az úriszék?",{e:true,
 v:["a földesúr bírósága a jobbágyai felett","a király tanácsadó testülete","a városi polgárok választott tanácsa","az egyház eretnekeket vizsgáló bírósága"],
 tamp:"„Úri” + „ítélőszék”.",magy:"Az úriszéken a földesúr (vagy megbízottja) ítélkezett a jobbágyok ügyeiben. A magyar történelemben ez a kifejezés használatos.",fun:"A „szék” szó régen bíróságot, ítélőhelyet is jelentett: innen az „ítélőszék”."}),
q("ur10","plusz","Forrás + ismeret","egy","A földesúr beavatkozása a jobbágyok életébe","Mit bizonyít a bejegyzés?",{
 forrasSzoveg:"„mert engedély nélkül ment férjhez”",forrasJel:EREDETI("középkori angol földesúri bírósági bejegyzések: ezzel indokolnak egy nőre kirótt pénzbírságot"),
 v:["A földesúr hatalma a jobbágyok családi életére is kiterjedhetett.","A jobbágyoknak a törvény mindenhol megtiltotta a házasságot.","A házassági ügyekben kizárólag a király ítélhetett.","A jobbágyok minden büntetést ledolgozhattak, pénzt sosem fizettek."],
 tamp:"Ki bírságol, és miért?",magy:"A földesúri bíróság a házasságkötést is engedélyhez köthette, és pénzbírságot szabott ki. Egy bejegyzésből azonban nem következik, hogy mindenütt ugyanez volt a szabály.",fun:"Ugyanebben a gyűjteményben a falu papját is megbírságolják, mert tehene az úr rétjén járt."}),
q("ur11","plusz","Gondolkodtató","egy","Hospesek","Miért kaphattak a Közép-Európába érkező telepesek (hospesek) kedvezményeket?",{
 v:["Lakatlan vagy műveletlen földeket tettek termővé, ezért a birtokosoknak megérte idevonzani őket.","Fegyverrel foglalták el az országot, és a legyőzött uralkodót kényszerítették adómentesség megadására.","A nyugati uralkodók küldték őket adószedőnek, ezért a helyi földesurak nem parancsolhattak nekik.","Mind nemesi származásúak voltak, akiknek a születésük alapján nem kellett semmiféle munkát végezniük."],
 tamp:"Mi volt kevés, és mi volt bőven?",magy:"Föld volt, munkáskéz kevés. A telepesek feltörték a földet, lecsapolták a mocsarat, cserébe többéves adómentességet és nagyobb szabadságot kaptak.",fun:"A „hospes” latinul vendéget jelent."}),
q("ur12","plusz","Forrás + ismeret","egy","Kiváltság a telepeseknek","Milyen kiváltságot rögzít a részlet?",{
 forrasSzoveg:"„Papokat maguknak szabadoson válasszanak”",forrasJel:EREDETI("II. András kiváltságlevele az erdélyi szászoknak, 1224"),
 v:["a papválasztás szabadságát","a vámmentes kereskedés jogát","a saját pénz verésének jogát","a katonáskodás alóli mentességet"],
 tamp:"Kit választhatnak?",magy:"A szászok maguk választhatták papjaikat. Ugyanez az oklevél bíráskodási és kereskedelmi kedvezményeket is adott.",fun:"A „szabadoson” a mai „szabadon” régies alakja."}),
q("ur13","nehez","Forrás + ismeret","csoport","Egy királyi gazdasági rendelkezés elemzése","Mi következik a forrásból?",{
 forrasSzoveg:["„a tehenek vagy igásjószágok számát csökkenteni nem szabad”","A rendelkezés előírja, hogy a falvakban minél több istálló és ól legyen, a húsbeszolgáltatásra pedig például a lesántult, de egyébként egészséges ökröket használják."],forrasJel:[EREDETI("Karoling-kori királyi rendelkezés, 9. század. A mondat a hússzolgáltatásokra vonatkozik."),OSSZ("ugyanaz a rendelkezés")],
 csoportok:["következik a forrásból","nem következik belőle"],
 elemek:[["Az igavonó állatok megőrzése fontos volt a gazdálkodáshoz.",0],["A rendelkezés minden uradalomban maradéktalanul megvalósult.",1],["Az uradalmi központ előírásokkal szabályozta a gazdálkodást.",0],["A parasztok egyáltalán nem fogyasztottak húst.",1]],
 tamp:"Egy előírás azt mutatja, mit akartak, nem azt, mi történt.",magy:"Normatív forrás: a szándékot mutatja. A végrehajtásról más források kellenek. Az igásállat a termelés alapja volt.",fun:"A rendelkezés a Karoling uralkodók saját birtokainak irányításához készült."}),
q("ur14","nehez","Forrás + ismeret","egy","A ciszterciek gazdálkodása","Miben tér el a leírt rend a szokásos középkori földesúrtól?",{
 forrasSzoveg:["„tápláléka a kétkezi munkából, azaz a földművelésből és állattenyésztésből származzék”","A szabályzat szerint a rend nem fogad el tizedet, jobbágyi földjáradékot és malomjövedelmet; majorokat tarthat, ahol a munkát főként a konverzus testvérek végzik."],forrasJel:[EREDETI("a ciszterci rend 1134. évi szabályzata a szerzetesek ellátásáról"),OSSZ("ugyanaz a szabályzat")],
 v:["Saját munkával akarja eltartani magát, és lemond a mások szolgáltatásaiból származó jövedelmekről.","Elutasít minden földbirtokot, ezért tagjai kizárólag a városokban gyűjtött alamizsnából élhetnek.","A jobbágyaitól a szokásosnál magasabb járadékot szed, hogy a szerzeteseknek ne kelljen dolgozniuk.","Tiltja a földművelést és az állattartást, a tagok csak kódexek másolásával foglalkozhatnak."],
 tamp:"Honnan jöhet, és honnan nem jöhet a bevétel?",magy:"A ciszterciek birtokoltak földet, de a kétkezi munkát helyezték előtérbe. Gazdaságaik korszerű mintagazdaságokká váltak. A szabályzat az eszményt rögzíti, a gyakorlat később eltérhetett.",fun:"Magyarországon ma is ciszterci apátság működik például Zircen."}),
q("ur15","nehez","Gondolkodtató","egy","Kölcsönös függés a földesúr és a jobbágy között","Melyik érvelés mutatja be legpontosabban a földesúr és a jobbágy viszonyát?",{
 v:["Kölcsönös, de egyenlőtlen: a jobbágy földhasználatot és védelmet kap, cserébe szolgáltat, és az úr joghatósága alatt él.","Egyenrangú felek szerződése: mindketten ugyanazokkal a jogokkal bírnak, és bármelyikük ítélkezhet a másik felett.","Egyoldalú: a jobbágynak kizárólag kötelességei vannak, földet, védelmet és saját vagyont semmilyen formában nem kap.","Alkalmi kereskedelmi kapcsolat: a jobbágy piaci áron eladja a terményét, ezen túl semmi sem köti a földesúrhoz."],
 tamp:"Két szót keress: kölcsönös és egyenlő-e.",magy:"A viszony szolgáltatásokra és ellenszolgáltatásokra épült, de a hatalom egyenlőtlenül oszlott meg. Esszében érdemes mindkét oldalt bemutatni.",fun:"A kor három rendről szóló elmélete is az egymásrautaltsággal indokolta az egyenlőtlenséget."})
]});

MODULOK.push({id:"uradalom-b",tema:"2.2-uradalom",cim:"Gazdálkodás, népesség, pestis",forras:"9. évf. tankönyv, 82–83. és 85–86. o.",kerdesek:[
q("gz01","alap","Lexika","egy","Háromnyomásos gazdálkodás","Hogyan osztották fel a szántót a háromnyomásos gazdálkodásban?",{
 v:["őszi vetés, tavaszi vetés és ugar","konyhakert, szőlő és gyümölcsös","majorság, erdő és közös legelő","erdőirtás, tarlóégetés és öntözés"],
 tamp:"Egy rész mindig pihen.",magy:"A három rész: őszi vetés (búza, rozs), tavaszi vetés (árpa, zab, köles) és ugar; évente váltottak. Délen a kétnyomásos rendszer terjedt el.",fun:"Az ugaron legeltetett állatok trágyázták is a földet."}),
q("gz02","alap","Ábra + ismeret","tobb","Egy középkori falu határának elemzése","Mit látsz a rajzon, ami a nyomásos gazdálkodásra utal? Több jó válasz is van!",{...FALU,
 jo:["az őszi vetés, a tavaszi vetés és az ugar elkülönítését","keskeny parcellákra osztott szántóföldeket"],
 rossz:["gőzgéppel hajtott malmot","kizárólag egyetlen, mindenhol azonos növénnyel bevetett határt","a templom és a falu teljes hiányát"],
 tamp:"Olvasd le a feliratokat! Két jó válasz van.",magy:"A feliratok a háromféle határrészt, a csíkos rajzolat a parcellákat mutatja. Egy dűlőben egyféleképpen gazdálkodtak.",fun:"Egy család földjei több dűlőben, szétszórtan feküdtek."}),
q("gz03","alap","Lexika","par","Mezőgazdasági újítások","Párosítsd az újítást a hasznával!",{
 parok:[["nehézeke","mélyebben forgatta meg a talajt"],["szügyhám","jobban kihasználta az állat húzóerejét"],["patkó","védte az igavonó és hátas állat patáját"],["vízimalom","természeti energiát hasznosított"]],
 tamp:"A hám az állat testére kerül.",magy:"A nehézeke, a szügyhám, a patkó és a malmok a terméshozam és a munka hatékonyságának növekedését segítették.",fun:"A régi nyakhám a ló nyakát szorította, ezért az állat nem tudott teljes erővel húzni."}),
q("gz04","alap","Gondolkodtató","sorrend","Az önellátástól az árutermelésig","Rakd ok-okozati láncba!",{
 elemek:["Új eszközök és a nyomásos gazdálkodás terjednek el.","Nő a termés, jut felesleg is.","A felesleget piacra lehet vinni.","Élénkül a kereskedelem és fejlődnek a városok."],
 tamp:"Kezdd a termelés javulásával!",magy:"A terményfelesleg tette lehetővé az árutermelést: már nemcsak saját szükségletre termeltek.",fun:"Az éghajlat kedvezőbbé válása és a külső támadások ritkulása is segítette a fejlődést."}),
q("gz05","alap","Lexika","beir","A nagy pestisjárvány kezdete (1347)","Melyik évben kezdődött Európában a nagy pestisjárvány (a „fekete halál”)?",{
 valasz:["1347"],minta:"1347",szam:true,
 tamp:"A 14. század közepe előtt nem sokkal.",magy:"1347–1352 között pusztított; becslések szerint Európa népessége nagyjából a felére csökkent. A becslések eltérnek.",fun:"A kórokozót a tankönyv szerint genovai tengerészek hurcolták be Itáliába."}),
q("gz06","alap","Gondolkodtató","tobb","A járvány gyors terjedésének okai","Mi segítette a pestis gyors terjedését? Több jó válasz is van!",{
 jo:["a viszonylag nagy népsűrűség Nyugat-Európában","a városias életforma","a fellendülő kereskedelem"],
 rossz:["a kutak szándékos megmérgezése","a háromnyomásos gazdálkodás megtiltása"],
 tamp:"Az egyik rossz válasz egy korabeli rémhír. Három jó válasz van.",magy:"A zsúfoltság és a forgalom kedvezett a fertőzésnek. A kútmérgezés vádja alaptalan rémhír volt, amely zsidók elleni erőszakhoz vezetett.",fun:"A kereskedelmi útvonalak a fertőzés útvonalai is lettek."}),
q("gz07","alap","Forrás + ismeret","egy","A hierarchikus világkép: három rend","Melyik társadalomfelfogást fogalmazza meg a részlet?",{
 forrasSzoveg:"„egyesek imádkoznak, mások harcolnak, és ismét mások dolgoznak”",forrasJel:EREDETI("Adalberon, Laon püspöke, 10–11. század"),
 v:["a három, egymást kiegészítő rendre tagolt társadalmat","a minden polgárnak egyenlő jogot adó demokráciát","a városi céhek mesterekre és legényekre tagolódását","a vagyon alapján négy osztályra bontott társadalmat"],
 tamp:"Három tevékenység, három csoport.",magy:"Imádkozók (papság, szerzetesek), harcolók (nemesség) és dolgozók (parasztság). A rend hierarchikus, és Istentől valónak tekintették.",fun:"Latinul: oratores, bellatores, laboratores."}),
q("gz08","alap","Lexika","egy","Népességrobbanás a középkorban","Mikor beszélhetünk a középkori Európában demográfiai robbanásról?",{
 v:["a 11. és a 14. század között","a 3. és a 6. század között","a 6. századi pestis éveiben","közvetlenül 1347 és 1352 között"],
 tamp:"Az ezredforduló után.",magy:"Az ezredfordulótól a népesség gyorsan nőtt. A 14. század elején már túlnépesedés jelei mutatkoztak, majd éhínségek és a pestis következtek.",fun:"A kora középkor első századaiban a népesség még csökkent."}),
q("gz09","plusz","Forrás + ismeret","egy","Egy korabeli beszámoló a pestisről","Minek tulajdonítja a csapást végül maga a szerző?",{
 forrasSzoveg:["A szerző leírja, hogy elterjedt a hír: bűnözők, különösen zsidók mérgezték meg a vizeket.","„mindez a csapás a csillagok állásából vagy isteni bosszúból eredt”"],forrasJel:[OSSZ("VI. Kelemen pápa életrajza, 1348"),EREDETI("ugyanaz a beszámoló. A szerző a rémhír ismertetése után fogalmaz így.")],
 v:["égi okoknak, nem a hírbe hozott mérgezőknek","a zsidók által elkövetett, bizonyított kútmérgezésnek","a genovai hajósok tudatos hadi cselekményének","a háromnyomásos gazdálkodás elterjedésének"],
 tamp:"Különítsd el a hírt és a szerző saját magyarázatát!",magy:"A szerző beszámol a rémhírről, de a bajt a csillagoknak vagy Isten büntetésének tulajdonítja. A mai tudomány szerint a pestist baktérium okozza; a mérgezés vádja alaptalan volt.",fun:"VI. Kelemen pápa bullában is felszólalt a zsidók üldözése ellen."}),
q("gz10","plusz","Gondolkodtató","egy","Bűnbakképzés járvány idején","Miért válhattak a zsidók a járvány idején az indulatok célpontjává?",{
 v:["Vallásilag elkülönült kisebbség voltak, előítéletek éltek ellenük, és a félelem bűnbakot keresett.","Orvosi vizsgálatok bizonyították, hogy a betegséget az ő közösségeik terjesztették szándékosan.","Ők alkották a lakosság többségét, ezért a város vezetése és bíróságai mind az ő kezükben voltak.","A járvány kizárólag olyan városokban tört ki, ahol zsidó kereskedők korábban megfordultak."],
 tamp:"Az ok nem a betegségben, hanem a társadalomban keresendő.",magy:"A vallási zsidóellenesség (antijudaizmus), a kirekesztettség és olykor az anyagi érdekek együtt vezettek pogromokhoz.",fun:"A „pogrom” orosz eredetű szó, pusztítást jelent."}),
q("gz11","plusz","Ábra + ismeret","egy","A közös használatú területek","Melyik terület szolgálta jellemzően a falu közös használatát?",{...FALU,
 v:["a közös legelő","az udvarház","a plébánia","a szántóparcella"],
 tamp:"A neve is elárulja.",magy:"A legelő, az erdő és a vizek közös használatban voltak; a szántóparcellákat családok művelték.",fun:"Az erdő tűzifát, építőfát, makkot adott a sertéseknek, és a gyűjtögetés helye is volt."}),
q("gz12","plusz","Lexika","egy","Nyomáskényszer","Mit jelentett a nyomáskényszer?",{
 v:["Egy dűlőben a faluközösség szabta meg, mit és mikor termeljenek.","A földesúr minden évben új lakóhelyre kényszerítette a családokat.","A malomban kötelező volt a gabonát kézi nyomással megőrölni.","A jobbágy a robot idejét tetszése szerint oszthatta be egész évre."],
 tamp:"A szétszórt parcellák együtt művelése közös szabályokat kívánt.",magy:"Mivel a parcellák egymás mellett feküdtek, a vetés és aratás rendjét közösen kellett meghatározni.",fun:"A tagosítás, a szétszórt földek egyesítése csak sokkal később szüntette meg ezt a rendszert."}),
q("gz13","nehez","Gondolkodtató","egy","A váltógazdálkodás előnye számításban","Egy falunak 90 hold szántója van. Hány holddal vethetnek be többet évente, ha a kétnyomásos rendszerről a háromnyomásosra térnek át?",{
 v:["15 holddal","30 holddal","45 holddal","60 holddal"],
 tamp:"Számold ki, mennyi a bevetett terület az egyik és a másik rendszerben.",magy:"Kétnyomásos: a fele, 45 hold terem. Háromnyomásos: kétharmad, 60 hold. A különbség 15 hold. Az őszi és tavaszi vetés a kockázatot is megosztotta.",fun:"Az Alpoktól délre az éghajlat miatt inkább a kétnyomásos rendszer maradt jellemző."}),
q("gz14","nehez","Gondolkodtató","sorrend","A 14. századi válság láncolata","Rakd ok-okozati sorrendbe a válsághoz vezető folyamatot!",{
 elemek:["Az ezredforduló után gyorsan nő a népesség.","A megművelhető föld elfogy, kevés lesz a legelő.","Az 1300-as évek elején romlik az éghajlat, gyakoribb az éhínség.","A legyengült népességen végigsöpör a nagy pestisjárvány."],
 tamp:"Növekedés → korlát → éhínség → járvány.",magy:"A válság több ok együttes hatása volt. A pestis kitörését nem az éhínség okozta, de a legyengült népességet sújtotta.",fun:"A munkaerőhiány a járvány után sok helyen javította a túlélő parasztok alkupozícióját."}),
q("gz15","nehez","Helyzet + ismeret","egy","A járvány gazdasági következménye","Melyik következmény várható leginkább a leírt helyzetben?",{
 forrasSzoveg:"Egy vidéken a járványban a parasztok jelentős része meghal. A megművelendő föld nagysága nem változik.",forrasJel:KITALALT,
 v:["Értékesebbé válik a munkáskéz, a túlélő parasztok jobb feltételeket remélhetnek.","Munkaerő-felesleg keletkezik, ezért a földesurak könnyen elküldik a parasztokat.","A termőföld mennyisége megduplázódik, ezért minden birtokos gazdagabb lesz.","A földesuraknak ezután semmilyen okuk nincs a parasztok helyben tartására."],
 tamp:"Kereslet és kínálat.",magy:"Kevesebb munkás ugyanannyi földre: nő a munka értéke. A földesurak erre sokszor kedvezményekkel, máshol korlátozásokkal válaszoltak, ami feszültséghez és felkelésekhez vezethetett.",fun:"Angliában 1381-ben nagy parasztfelkelés tört ki."})
]});
})();
