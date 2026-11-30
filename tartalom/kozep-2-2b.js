/* 2.2 A középkori város (9. évf. tankönyv, 100–104. o.) és az uralkodói hatalom korlátai (94–99. o.) */
(()=>{
const OSSZ=s=>"Összefoglalás, nem szó szerinti idézet – "+s;
const EREDETI=s=>"Eredeti részlet – "+s;
const KITALALT="Gyakorlásra írt élethelyzet (nem történeti forrás)";
const kep=(f,alt,fel)=>({kep:"img/"+f+".jpg",kepAlt:alt,kepFelirat:fel});
const q=(id,szint,fajta,tipus,tudas,k,x)=>({id,szint,fajta,tipus,tudas,k,...x,...(x.forrasSzoveg&&fajta.startsWith("Forrás")?{forrasKell:true}:{})});
const KER=kep("kereskedelem","Térkép Európa 13. századi kereskedelmi útvonalairól: zöld jelölés az Északi- és Balti-tengeren (Lübeck, Hamburg, Brügge), piros a Földközi-tengeren (Velence, Genova); külön jel mutatja a textilipari központokat és a Champagne grófságot.","Európa főbb kereskedelmi útvonalai a 13. században (9. évf. tankönyv, 102. o.)");
const HUB=kep("huberiseg","Ábra a hűbéri láncról: felül korona, alatta nagyhűbéresek, majd kishűbéresek; oldalt nyilak jelzik, mit ad a hűbérúr a hűbéresnek, és mit a hűbéres a hűbérúrnak.","A hűbériség rendszere (9. évf. tankönyv, 94. o.)");

MODULOK.push({id:"varos-a",tema:"2.2-varos",cim:"A város és kiváltságai",forras:"9. évf. tankönyv, 100–101. o.",kerdesek:[
q("va01","alap","Lexika","tobb","A városok kialakulásának feltételei","Mi segítette a középkori városok kialakulását? Több jó válasz is van!",{
 jo:["a mezőgazdasági felesleg és a helyi kereskedelem","várak és egyházi központok védelme","kedvező fekvés, például folyó vagy öböl"],
 rossz:["a pénzforgalom teljes megszűnése","az, hogy a kézművesek visszatértek az önellátáshoz"],
 tamp:"Három jó válasz van.",magy:"A felesleg piacot teremtett; a kereskedők és kézművesek védett, forgalmas helyeken telepedtek meg.",fun:"Dél-Európában sok város egykori római város helyén élt tovább."}),
q("va02","alap","Lexika","par","Városi kiváltságok","Párosítsd a jogot a tartalmával!",{
 parok:[["árumegállító jog","az átutazó idegen kereskedőnek árulnia kell a városban"],["vásártartás joga","a város piacot tarthat"],["vámmentesség","a város kereskedői nem fizetnek bizonyos vámokat"],["önkormányzat","a polgárok saját vezetőket választanak és ügyeiket intézik"]],
 tamp:"Az elsőnek a neve is elárulja a lényeget.",magy:"A város kiváltságai közé tartozott még a városfal építése, a saját bíráskodás és (a szabad királyi városoknál) az egy összegben való adózás.",fun:"Az árumegállító jog a magyar városok, például Buda történetében is fontos volt."}),
q("va03","alap","Forrás + ismeret","egy","„A városi levegő szabaddá tesz”","Melyik mondás elvét tükrözi a kiváltságlevél feltétele?",{
 forrasSzoveg:"„egy évet és egy napot háborítatlanul eltöltött”",forrasJel:EREDETI("Bréma kiváltságlevele, 1164. A szöveg szerint aki így él a városban, megtarthatja szabadságát."),
 v:["a városi levegő szabaddá tesz","a király mindenben az első nemes","akié a föld, azé a vallás","adót csak a rendek vethetnek ki"],
 tamp:"Mit nyer, aki ennyi ideig a városban marad?",magy:"Aki egy évet és egy napot zavartalanul a városban töltött, azt már nem kényszeríthették vissza az uradalomba.",fun:"Az „év és nap” több középkori jogi határidőnél is előfordul."}),
q("va04","alap","Lexika","egy","Szabad királyi város","Ki volt a szabad királyi város földesura?",{
 v:["maga a király","a helyi püspök","a városi céhek közössége","a szomszédos nemes"],
 tamp:"A neve is segít.",magy:"A legnagyobb szabadságú városok ura a király volt, aki a kiváltságokért pénzt és katonát kért.",fun:"Magyarországon Buda a legfontosabb királyi városok egyike lett."}),
q("va05","alap","Lexika","csoport","A városi társadalom rétegei","Ki tartozott a polgárjoggal bírók, és ki a nélküliek közé?",{
 csoportok:["polgárjoga volt","jellemzően nem volt polgárjoga"],
 elemek:[["gazdag távolsági kereskedő (patrícius)",0],["saját műhellyel bíró mester",0],["napszámos",1],["cseléd",1]],
 tamp:"Az önálló gazdasági tevékenység számított.",magy:"A polgárok a vagyonos kereskedők és a műhellyel bíró kézművesek voltak. A többség, a plebejusok, nem vehettek részt az önkormányzatban.",fun:"A középkori „polgár” szűkebb csoport volt, mint a mai „állampolgár”."}),
q("va06","alap","Lexika","egy","A polgár fogalma","Mi különböztette meg a polgár helyzetét a jobbágyétól?",{
 v:["Kiváltságos városi jogállása volt, és nem a földhöz való viszonya határozta meg az életét.","Teljes adómentességet élvezett: sem a városnak, sem az uralkodónak nem kellett semmilyen terhet viselnie.","Születésétől nemesi címet viselt, és földbirtokos lovagként katonáskodott a király seregében.","A város falain belül is ugyanazokkal a robot- és terményszolgáltatásokkal tartozott egy földesúrnak."],
 tamp:"Mi az alapja a megélhetésének?",magy:"A polgár más jogterületen élt: megszabadult a jobbágyi kötelezettségektől, de a városi közösség terheit viselte.",fun:"A magyar „polgár” szó a német Bürger (várlakó, városlakó) rokona."}),
q("va07","alap","Forrás + ismeret","egy","A városi önkormányzat: a kommuna","Mire utal a beauvais-i szabály?",{
 forrasSzoveg:"A kommuna tagjai tizenhárom tanácsbelit választanak, majd közülük egy vagy két elöljárót. Mindnyájan esküt tesznek, hogy senkit sem részesítenek előnyben barátság miatt.",forrasJel:OSSZ("a beauvais-i kommuna szokásjogának királyi megerősítése, 1182"),
 v:["a választott testületekre épülő önkormányzatra","a földesúr által kinevezett egyszemélyi vezetésre","a céhen kívüli iparosok teljes egyenjogúságára","a király napi, személyes városirányítására"],
 tamp:"Ki választ kit?",magy:"A kommuna választott vezetőkkel intézte ügyeit. A királyi megerősítés a jogot elismerte, nem a mindennapi irányítást vette át.",fun:"A „kommuna” a latin „közös” szóból ered."}),
q("va08","alap","Gondolkodtató","egy","Az egy összegben való adózás haszna","Miért volt előnyös a városnak, ha egy összegben adózhatott?",{
 v:["A város maga oszthatta szét a terhet, és nem a földesúri tisztek vetették ki egyenként a polgárokra.","Így a város lakóinak egyetlen fillért sem kellett fizetniük, mert az összeget a király előlegezte.","Az egy összeg azt jelentette, hogy minden polgár vagyonától függetlenül ugyanannyit fizetett az egyháznak.","Ezzel a város lemondott minden más kiváltságáról, ezért az uralkodó nem szólhatott a polgárok ügyeibe."],
 tamp:"Ki dönti el, ki mennyit ad a városon belül?",magy:"A közös adózás az önkormányzat része: a város egységként állt szemben urával.",fun:"A magyar történelemben is a szabad királyi városok jellemző joga volt."}),
q("va09","plusz","Forrás + ismeret","egy","A joghatóság védelme","Mit tilt a városlakóknak a részlet?",{
 forrasSzoveg:"Aki a kommunára felesküdött, vitás ügyeivel ne forduljon a város falain kívüli elöljárósághoz.",forrasJel:OSSZ("a beauvais-i kommuna szokásjoga, 1182"),
 v:["hogy vitáikkal városon kívüli bírói hatósághoz forduljanak","hogy a város falain kívül kereskedjenek","hogy tanácsbelit válasszanak a polgárok közül","hogy a királytól a kiváltságok megerősítését kérjék"],
 tamp:"„Ne menjen pereskedni …”",magy:"A rendelkezés a város saját bíráskodását védi.",fun:"A jogszolgáltatás Európa városaiban nem volt egységes: sokféle városjog élt egymás mellett."}),
q("va10","plusz","Lexika","par","Magyarországi városok és térségek (emelt topográfia)","Melyik városra vagy vidékre illik a meghatározás?",{e:true,
 parok:[["Sopron","nyugati határszéli város az osztrák területek közelében"],["Kassa","jelentős kereskedőváros a mai Kelet-Szlovákiában"],["Nagyszeben","az erdélyi szászok egyik központja"]],
 tamp:"A mai országhatárok segítenek az elhelyezésben.",magy:"Sopron, Kassa, Szászföld és Nagyszeben az emelt szintű topográfia része. Keresd meg őket térképen is!",fun:"Nagyszeben mai román neve Sibiu."}),
q("va11","plusz","Gondolkodtató","egy","Városok és földesurak megegyezése","Miért érte meg sok földesúrnak békésen megegyezni a várossal?",{
 v:["A virágzó város adója és piaca neki is gazdasági hasznot hozott.","A városi kiváltságok mind a földesúr jövedelmét növelő robotot írtak elő.","A király törvényben tiltotta, hogy bárki vitába kerüljön egy várossal.","A városlakók egyike sem tudta volna megvédeni a saját falait."],
 tamp:"Kölcsönös …",magy:"Ritkán nyílt összecsapás is volt, de általában a kölcsönös gazdasági előny békés megegyezést hozott.",fun:"A kiváltságokat oklevélben rögzítették; ezeket a városok féltve őrizték."}),
q("va12","plusz","Gondolkodtató","egy","Mondás és jogi valóság","Miért túlzás azt mondani: a középkori városban mindenki egyenlő és szabad volt?",{
 v:["A jobbágyi kötöttség megszűnhetett, de a polgárjog és a hatalom nem illetett meg mindenkit.","A városokban mindenki rabszolga volt, hiszen a polgármester minden lakó ura lett.","A városfalon belül ugyanúgy mindenki robottal tartozott, mint az uradalomban.","A városoknak egyetlen kiváltságuk sem volt, ezért szabadságról szó sem lehetett."],
 tamp:"Szabad ≠ egyenlő.",magy:"A személyes szabadság nem jelentett egyenlőséget: a plebejusok, a zsidók és más csoportok jogai korlátozottak voltak.",fun:"A városi tanács tagjai gyakran néhány tehetős család köréből kerültek ki."}),
q("va13","nehez","Forrás + ismeret","tobb","A zsidók helyzete: kiváltság és kiszolgáltatottság","Mi következik megalapozottan? Több jó válasz is van!",{
 forrasSzoveg:["Egy 1238-as császári kiváltságlevél szerint a bécsi zsidókat átutazás közben nem szabad zaklatni, és árujuk után csak annyi vámot fizessenek, mint a polgárok.","A tankönyv szerint a zsidók nem birtokolhattak földet, sok városban elkülönített negyedben éltek, és több országból kiűzték őket."],forrasJel:[OSSZ("II. Frigyes császár kiváltságlevele, 1238"),OSSZ("9. évf. tankönyv, 103. o.")],
 jo:["Az uralkodó védelmet nyújthatott a zsidóknak.","A védelem szükségessége arra utal, hogy zaklatás fenyegethette őket.","A helyzetük koronként és államonként eltért."],
 rossz:["A zsidók a középkorban mindenütt a polgárokkal teljesen egyenlők voltak.","A kiváltságlevél bizonyítja, hogy 1238 után sehol nem üldöztek zsidókat."],
 tamp:"Egyetlen oklevél nem érvényes mindenhol és mindenkor. Három jó válasz van.",magy:"A kiváltság egyszerre jelez védelmet és kiszolgáltatottságot: az uralkodó akarata adta, és vissza is vonhatta.",fun:"Az uralkodók számára a zsidó közösségek adói fontos bevételt jelentettek."}),
q("va14","nehez","Forrás + ismeret","egy","Hatalmi érvelés egy kirekesztő határozatban","Hogyan indokolja a határozat a kitiltást, és hogyan kell ezt kezelni?",{
 forrasSzoveg:"A német birodalmi gyűlés 1500-ban megtiltotta, hogy a cigányokat a birodalom területén vándorolni engedjék, mert a határozat szerint a török kémei.",forrasJel:OSSZ("a birodalmi gyűlés határozata, 1500"),
 v:["Kémkedéssel vádol; ez a döntéshozók állítása, amely önmagában nem bizonyítja a vádat.","Kémkedéssel vádol; mivel hivatalos szerv mondta ki, ezért biztosan bizonyított tény.","Járvány terjesztésével vádol; ezt a korabeli orvosi vizsgálatok minden kétséget kizáróan igazolták.","Céhes versennyel indokol; a szöveg szerint a cigány mesterek olcsóbb posztót árultak."],
 tamp:"Mi a különbség a vád és a bizonyítás között?",magy:"A forrás megbízhatóan mutatja, mit gondolt és döntött a hatalom, de nem azt, hogy igaza volt. A török fenyegetés korában a gyanakvás kirekesztéshez vezetett.",fun:"Ilyen rendelkezés ma az emberi jogokba, többek között a megkülönböztetés tilalmába ütközne."}),
q("va15","nehez","Gondolkodtató","sorrend","Uradalomból városba: egy folyamat logikája","Rakd ok-okozati sorrendbe!",{
 elemek:["Az uradalmak árutermelésbe kezdenek.","Védett, forgalmas helyeken kereskedők és kézművesek telepednek meg.","Közösségük testületbe szerveződik.","Kiváltságokat és önkormányzatot vívnak ki."],
 tamp:"Gazdaság → település → közösség → jogok.",magy:"A gazdasági súly alapozta meg a jogok kivívását.",fun:"A 11–13. század a városalapítások nagy korszaka."})
]});

MODULOK.push({id:"varos-b",tema:"2.2-varos",cim:"Céhek és kereskedelem",forras:"9. évf. tankönyv, 101–104. o.",kerdesek:[
q("ce01","alap","Lexika","egy","A céh fogalma","Mi volt a céh?",{
 v:["az azonos mesterséget űző iparosok érdekvédelmi és közösségi szervezete","a távolsági kereskedelmet irányító városok katonai és gazdasági szövetsége","a polgármestert segítő, választott tagokból álló városi törvénykező testület","a földesúr majorságában robotoló kézművesek kötelező munkacsoportja"],
 tamp:"Azonos mesterség.",magy:"A céhek városonként szerveződtek, céhszabályzat szerint működtek, és védték tagjaik megélhetését.",fun:"A céhek betegség és haláleset idején segítették tagjaikat."}),
q("ce02","alap","Lexika","sorrend","A mesterré válás útja","Rakd sorrendbe!",{
 elemek:["inasként tanul","legényként érdemi munkát végez","vándorúton, távoli városokban tapasztalatot szerez","remekművet készít, és a mesterek felveszik maguk közé"],
 tamp:"Inas → legény → …",magy:"A felvételhez a remekmű mellett saját műhely és költséges lakoma is kellett; sok iparosból sosem lett mester.",fun:"A „remekel” szavunk a mestermunka emlékét őrzi."}),
q("ce03","alap","Forrás + ismeret","egy","A céh szabályozza a termelés mennyiségét","Mit akartak korlátozni ezzel a szabállyal?",{
 forrasSzoveg:"„kettőnél több szövőszéken dolgozik”",forrasJel:EREDETI("a frankfurti posztókészítő mesterek szabályzata, 1345. Aki ezt teszi, bírságot fizet."),
 v:["a termelés mennyiségét","a posztó színét","a mesterek vallását","a vásárlók számát a piacon"],
 tamp:"Több szövőszéken több …",magy:"A szűk piac miatt a céh korlátozta, ki mennyit termelhet, így senki sem szoríthatta ki a többieket.",fun:"Ugyanez a szabályzat az elrejtett szövőszéket is büntette."}),
q("ce04","alap","Lexika","tobb","A céhes ipar jellemzői","Mi jellemezte a céheket? Több jó válasz is van!",{
 jo:["szabályozták a termékek minőségét","korlátozták a reklámot és a versenyt","felléptek a céhen kívüli iparosok, a kontárok ellen"],
 rossz:["futószalagszerű munkamegosztásban gyártottak","bárki szabadon, felvétel nélkül nyithatott műhelyt"],
 tamp:"Három jó válasz van.",magy:"A céhes iparban nem volt munkamegosztás; a termelést és az értékesítést a műhelyben végezték.",fun:"A „kontár” ma is a rosszul dolgozó, hozzá nem értő embert jelenti."}),
q("ce05","alap","Térkép + ismeret","csoport","Levantei és Hanza-kereskedelem","Melyik kereskedelmi hálózatra jellemző?",{...KER,
 csoportok:["levantei kereskedelem","Hanza-kereskedelem"],
 elemek:[["Velence és Genova hajói irányították.",0],["Az Északi- és a Balti-tenger térségét kötötte össze.",1],["Keleti fűszereket és selymet hozott.",0],["Egyik fő központja Lübeck volt.",1],["Gabonát, prémet, faanyagot, sózott halat szállított.",1]],
 tamp:"Dél: luxuscikkek. Észak: tömegáru.",magy:"A levantei kereskedelem főleg luxuscikkeket, a Hanza főleg tömegárut és nyersanyagot forgalmazott.",fun:"A Hanzához a 14. században több mint hetven város tartozott."}),
q("ce06","alap","Lexika","egy","Champagne-i vásárok","Miért lett Champagne a nagy vásárok színhelye?",{
 v:["a déli és az északi kereskedelmet összekötő szárazföldi utak csomópontja volt","itt volt Európa legnagyobb tengeri kikötője a Földközi-tenger partján","a Hanza innen irányította a hadiflottáját a Balti-tenger felé","csak itt volt szabad Európában pénzzel fizetni az árukért"],
 tamp:"Franciaország belsejében fekszik.",magy:"Champagne-ban cseréltek gazdát a levantei és a Hanza-kereskedelem árui.",fun:"A térség ma leginkább a pezsgőjéről híres."}),
q("ce07","alap","Térkép + ismeret","tobb","A textilipar központjai","Mely vidékek voltak a gyapjúfeldolgozás fő központjai a tankönyv és a térkép alapján? Több jó válasz is van!",{...KER,
 jo:["Flandria","Észak-Itália"],
 rossz:["a Skandináv-félsziget északi része","a Kijevi Fejedelemség","az Arany Horda"],
 tamp:"Két jó válasz van. Keresd a textilipart jelző jelet!",magy:"Flandria (Gent, Brügge) és Észak-Itália (Firenze, Lucca, Milánó) volt a legvárosiasodottabb és a textiliparban élenjáró. A gyapjú jelentős részét Anglia adta.",fun:"Firenze gazdagsága a posztó mellett a bankügyleteken is alapult."}),
q("ce08","alap","Lexika","egy","A Hanza","Mi volt a Hanza?",{
 v:["északi kereskedővárosok szövetsége","itáliai bankárcsaládok társulata","francia posztókészítők céhe","a bécsi zsidó kereskedők testülete"],
 tamp:"Lübeck volt egyik fő központja.",magy:"A Hanza városszövetség volt erős hajóflottával.",fun:"A német Lufthansa nevében is a „Hansa” szó szerepel."}),
q("ce09","plusz","Forrás + ismeret","egy","A Hanza együttműködésének célja","Mi volt az együttműködés egyik célja?",{
 forrasSzoveg:"„tisztítsa meg a tengert a kalózoktól és más gonosztevőktől”",forrasJel:EREDETI("a Hanza közös határozataiból, 1260 körül: minden város lehetőségei szerint köteles erre"),
 v:["a tengeri kereskedelem biztonsága","a tengeri halászat betiltása","a városfalak lebontása","a pápai tized közös beszedése"],
 tamp:"Mit akadályoz a kalóz?",magy:"A közös fellépés a kereskedők biztonságát szolgálta.",fun:"Ugyanezek a határozatok arról is rendelkeztek, hogy az egyik városból elűzött bűnöst más város ne fogadja be."}),
q("ce10","plusz","Forrás + ismeret","csoport","A frankfurti céhszabályzat pontjai","Milyen célt szolgál elsősorban a szabály?",{
 forrasSzoveg:["Ha valahol hulladék gyapjúból készült vagy világos fonallal megjavított posztót találnak, azt el kell kobozni, és a mester bírságot fizet.","A céhen kívüliek, akik nem élnek a városban, nem használhatják a céh posztópecsétjét.","Aki éjszaka dolgozik, bírságot fizet."],forrasJel:[OSSZ("a frankfurti posztókészítők szabályzata, 1345"),OSSZ("ugyanaz a szabályzat"),OSSZ("ugyanaz a szabályzat")],
 csoportok:["a minőség védelme","a kívülállók kizárása","a termelés korlátozása"],
 elemek:[["a hibás posztó elkobzása",0],["a céhpecsét használatának tilalma idegeneknek",1],["az éjszakai munka büntetése",2]],
 tamp:"Mindhárom csoportba egy elem tartozik.",magy:"A céh egyszerre védte a vásárlók bizalmát és a mesterek megélhetését. Egy szabály több célt is szolgálhatott: a pecsét a minőséget is szavatolta.",fun:"A posztó végére tett ólompecsét a mai védjegy elődjének is tekinthető."}),
q("ce11","plusz","Gondolkodtató","egy","A céh előnye és hátránya","Melyik állítás mutatja be egyszerre a céhrendszer előnyét és korlátját?",{
 v:["Biztosította a minőséget és a mesterek megélhetését, de a versennyel együtt az újítást és a bővülést is fékezhette.","Növelte a versenyt és korlátlan termelésre ösztönzött, de teljesen lemondott a termékek minőségének ellenőrzéséről.","Minden iparost gyorsan mesterré tett, de nem engedte, hogy a tagok vallási vagy segélyező közösséget alkossanak.","Fejlett gépi nagyüzemet teremtett, de emiatt a városokban megszűnt a kézművesség és a piaci árusítás."],
 tamp:"Ami véd, az korlátoz is.",magy:"Kétoldalú értékelés: a stabilitás ára a korlátozás volt.",fun:"A céhek a városfal egy-egy szakaszának védelmét is ellátták."}),
q("ce12","plusz","Térkép + ismeret","egy","A távolsági kereskedelem iránya","Mit vittek jellemzően Nyugatról a keleti piacokra a levantei kereskedelemben?",{...KER,
 v:["nemesfémet, fegyvert, később posztót","selymet, porcelánt, borsot és más fűszereket","prémet, viaszt és borostyánt","kizárólag élő állatot"],
 tamp:"A fűszer és selyem az ellenkező irányba ment.",magy:"Keletről luxuscikkek jöttek, nyugatról arany, ezüst, acélfegyver, majd posztó ment.",fun:"A térképen nyilak is jelzik néhány árucikk útját."}),
q("ce13","nehez","Forrás + ismeret","egy","Az igazságos ár gondolata","Melyik helyzetet bírálná a leírt felfogás?",{
 forrasSzoveg:["Aquinói Szent Tamás szerint az ár akkor igazságos, ha a dolog értékének felel meg. A kereskedő haszna elfogadható, ha a szállítás költségét és munkáját fizeti meg.","Egy kereskedő éhínség idején a többszörösére emeli a gabona árát, bár a költségei nem nőttek."],forrasJel:[OSSZ("9. évf. tankönyv, 105. o."),KITALALT],
 v:["a másodikként leírt áremelést, mert a mások szükségét kihasználva aránytalan hasznot hoz","azt, hogy a kereskedő egyáltalán bármilyen hasznot vár a munkájáért és a szállítás költségeiért","azt, hogy a gabona értékét a piacon egyáltalán pénzben meghatározott árral fejezik ki","azt, hogy éhínség idején egy kereskedő messziről gabonát szállít a rászorulók lakta vidékre"],
 tamp:"Mi indokolja a hasznot a leírás szerint, és mi nem?",magy:"A haszon jogos lehet, de az ár nem szakadhat el az értéktől. A középkorban a gazdasági kérdések erkölcsi kérdések is voltak.",fun:"Aquinói Szent Tamás a kamatszedést is elítélte."}),
q("ce14","nehez","Térkép + ismeret","tobb","Következtetés kereskedelmi térképről","Mit lehet megállapítani a térkép alapján? Több jó válasz is van!",{...KER,
 jo:["Tengeri és szárazföldi útvonalak is összekötötték a térségeket.","Az itáliai kikötőktől a Földközi-tenger keleti partjaihoz is vezetett útvonal.","Textilipari jel több nyugat-európai vidéken is látható."],
 rossz:["A térkép szerint Velence a Hanza északi központja volt.","A térkép megadja az egyes áruk pontos éves forgalmát."],
 tamp:"Ellenőrizd mindegyiket a térképen! Három jó válasz van.",magy:"A térkép útvonalakat és helyeket mutat, mennyiségeket nem.",fun:"A „levantei” szó a napkelte, vagyis Kelet irányára utal."}),
q("ce15","nehez","Gondolkodtató","egy","Miért szabályozott a céh? Gazdasági gondolkodás","Egy városban kevés a vásárló. Miért tarthatta ésszerűnek egy céhmester, hogy tilos legyen több segéddel és eszközzel dolgozni?",{
 v:["Korlátozott kereslet mellett az egyik műhely nagy bővülése a többi mester megélhetését veszélyeztette volna.","Minél több posztót készít egy mester, annál több vásárló születik, így mindenki jövedelme biztosan nő.","A korlátozás célja az volt, hogy a városban minél hamarabb elfogyjanak a mesterek és a műhelyek.","A céhmester így akarta elérni, hogy a vásárlók inkább a céhen kívüli kontároktól vásároljanak."],
 tamp:"Ha a torta nem nő, mit jelent az egyik nagyobb szelete?",magy:"A céh a szűk piacot osztotta el. Ezt a logikát a korabeli viszonyokból kell megérteni, nem a mai piacgazdaságból.",fun:"A későbbi manufaktúrák épp a munkamegosztással és a nagyobb mennyiséggel versenyeztek a céhekkel."})
]});

MODULOK.push({id:"hatalom-a",tema:"2.2-hatalom",cim:"Hűbériség és rendiség",forras:"9. évf. tankönyv, 94–99. o.",kerdesek:[
q("ha01","alap","Lexika","egy","Hűbériség","Mi volt a hűbériség?",{
 v:["a nagybirtokos és fegyveres embere közti személyes, birtokadománnyal és szolgálattal járó kapcsolat","a jobbágy és a földje között fennálló, munkajáradékkal és terményjáradékkal járó gazdálkodási rend","a város polgárainak kölcsönös esküje, amellyel önkormányzatot és saját bíráskodást hoztak létre","a király és a rendek közös törvényhozása a rendszeresen összehívott országos gyűléseken"],
 tamp:"Esküvel erősítették meg.",magy:"A hűbéres a birtok fejében fegyveres szolgálattal, tanáccsal és hűséggel tartozott. A rendszer a Frank Birodalom utódállamaiban virágzott leginkább.",fun:"Az eskü végén a felek baráti ölelése germán hagyományra utal."}),
q("ha02","alap","Lexika","egy","Feudalizmus","Mit nevez a tankönyv feudalizmusnak?",{
 v:["a földhöz való viszony által meghatározott gazdasági-társadalmi rendet","a választott tisztviselőkre és népgyűlésre épülő ókori államformát","a pénzgazdálkodásra, bérmunkára és gyáriparra épülő újkori rendszert","a keresztény egyház papi tisztségeinek szigorú belső rangsorát"],
 tamp:"A kulcsszó: föld.",magy:"A feudalizmusban a földhöz való viszony határozta meg az emberek helyét. A hűbériség ennek a kiváltságosok közti kapcsolatrendszere.",fun:"A szó a hűbérbirtok latin nevéből (feudum) ered."}),
q("ha03","alap","Ábra + ismeret","sorrend","A hűbéri lánc","Rakd sorba a hűbéri lánc szintjeit felülről lefelé!",{...HUB,
 elemek:["király","nagyhűbéresek","kishűbéresek"],
 tamp:"Ki áll a lánc csúcsán?",magy:"A legfőbb hűbérúr a király volt; a nagyhűbéresek a kapott földek egy részét továbbadták.",fun:"Egy nagyhűbéres egyszerre volt hűbéres (a királlyal szemben) és hűbérúr (a saját embereivel szemben)."}),
q("ha04","alap","Forrás + ismeret","egy","A hűbéri eskü","Mit ígér az esküt tevő?",{
 forrasSzoveg:"„Nem veszem el sem városaidat, sem hűbérbirtokaidat”",forrasJel:EREDETI("hűbéri eskü, 1068"),
 v:["hogy nem támad a másik fél birtokaira","hogy lemond a saját birtokairól","hogy robotot teljesít a majorságban","hogy adót fizet a városi tanácsnak"],
 tamp:"Kinek a birtokairól van szó?",magy:"Az eskü a hűség egyik elemét rögzíti: a hűbéres nem károsítja urát.",fun:"Az eskü szövege a testi épség és a szabadság sérelmének tilalmát is tartalmazza."}),
q("ha05","alap","Lexika","egy","Rendiség","Mik voltak a rendek?",{
 v:["azonos jogállású, örökletes vagy testületi kiváltságokkal bíró csoportok, amelyek politikai érdekeiket érvényesíteni tudták","a király által minden évben újra kinevezett hivatalnoki osztályok, amelyeknek semmilyen saját kiváltságuk és joguk nem lehetett","a falu szántóhatárának három nagy része, amelyeket a parasztközösség évről évre váltakozó rendben vetett be és hagyott ugaron","a lovagi tornákon egymás ellen küzdő, csak az adott alkalomra összeállított és utána azonnal feloszló fegyveres csapatok"],
 tamp:"Kiváltság és politikai képviselet.",magy:"Rend lehetett az egyháziak, a főurak, a köznemesek és a városi polgárok csoportja. A jobbágyok jellemzően nem alkottak politikai rendet.",fun:"A „rend” szó a rendi gyűlés, rendi állam kifejezésekben is ezt jelenti."}),
q("ha06","alap","Lexika","beir","Rendi monarchia","Hogyan nevezzük azt a kormányzati formát, amelyben a király és a rendek együtt gyakorolják a hatalmat?",{
 valasz:["rendi monarchia","rendi monarchiának","rendi királyság"],minta:"rendi monarchia",
 tamp:"Két szó: az egyik a „rend” melléknévi alakja.",magy:"A rendi monarchiában a rendi gyűlés a törvényhozás és az adómegajánlás jogán korlátozta a királyt.",fun:"A monarchia görög eredetű szó: egyeduralom."}),
q("ha07","alap","Gondolkodtató","egy","Miért volt szüksége a királynak a rendekre?","Mi késztette a leginkább az uralkodókat arra, hogy képviseletet adjanak a rendeknek?",{
 v:["a háborúk költségei, amelyekhez a rendek által megajánlott adóra volt szükség","az, hogy a király birtokjövedelme minden kiadását bőségesen fedezte","a pápa törvénye, amely minden országban kötelezővé tette a választást","a jobbágyok kérése, akik a rendi gyűlés többségét alkották"],
 tamp:"Mi kerül sokba?",magy:"A földből származó jövedelem nem fedezte a hadjáratokat; az új adókhoz a rendek egyetértése kellett.",fun:"Az angol parlament története is szorosan kötődik az adómegajánláshoz."}),
q("ha08","alap","Forrás + ismeret","egy","Az első francia rendi gyűlés","Milyen eseményre hívja meg a király a rendeket?",{
 forrasSzoveg:["„tárgyalni és dönteni óhajtunk számos súlyos ügyben”","A meghívás a főpapoknak, a főnemeseknek és a városok teljhatalmú követeinek szól."],forrasJel:[EREDETI("IV. Fülöp francia király meghívója, 1302"),OSSZ("ugyanaz a meghívó")],
 v:["rendi gyűlésre","egyetemes zsinatra","lovagi tornára","céhgyűlésre"],
 tamp:"Papok, nemesek, városi követek együtt.",magy:"1302: az első francia rendi gyűlés. A városokat választott követek képviselték.",fun:"Ugyanez a gyűlés a király és a pápa vitájának idején ült össze."}),
q("ha09","plusz","Lexika","par","Hűbérúr és vazallus","Párosítsd!",{e:true,
 parok:[["hűbérúr (senior)","birtokot ad és védelmet nyújt"],["vazallus","hűségesküt tesz és fegyveres szolgálatot vállal"],["hűbérbirtok","a szolgálat fejében átengedett föld"]],
 tamp:"A „senior” az idősebb, az úr.",magy:"A viszony kölcsönös volt, mindkét félnek voltak kötelességei.",fun:"A magyar „vazallus” ma átvitt értelemben függő helyzetű szövetségest is jelent."}),
q("ha10","plusz","Forrás + ismeret","egy","Magna Charta Libertatum","Mit korlátoz ez a rendelkezés?",{e:true,
 forrasSzoveg:"„Hadmegváltási és más adót csakis királyságunk közös tanácsával lehet kivetni.”",forrasJel:EREDETI("Magna Charta Libertatum, 1215, 12. pont (a kivételeket tartalmazó rész kihagyásával)"),
 v:["a király önkényes adóztatását","a bárók birtokainak öröklését","a londoni kereskedők utazását","a pápa jogát a püspökök kinevezésére"],
 tamp:"Mihez kell a közös tanács?",magy:"1215-ben Földnélküli János angol királyt a bárók és londoni polgárok kényszerítették az oklevél elfogadására. Adót a közös tanács hozzájárulásával vethetett ki.",fun:"A hadmegváltás a katonai szolgálat pénzben való teljesítése volt."}),
q("ha11","plusz","Forrás + ismeret","tobb","A Magna Charta jogi garanciái","Mi következik a leírt pontokból? Több jó válasz is van!",{e:true,
 forrasSzoveg:["Szabad embert csak a vele egyenrangúak törvényes ítélete és az ország törvényei alapján lehet elfogni vagy javaitól megfosztani.","Ha a király sérelmet okoz, és nem orvosolja, a bárók választott huszonöt tagja az ország közösségével együtt kényszerítheti, de személyét nem bánthatja."],forrasJel:[OSSZ("Magna Charta, 39. pont"),OSSZ("Magna Charta, 61. pont")],
 jo:["A király hatalma törvényi korlátok alá került.","Az oklevél a betartás kikényszerítésére is adott eszközt."],
 rossz:["Az oklevél minden angliai lakosnak, a jobbágyoknak is egyenlő jogokat adott.","A bárók az oklevéllel eltörölték a királyságot.","A király személyét bárki szabadon megtámadhatta."],
 tamp:"Figyeld: „szabad ember”. Két jó válasz van.",magy:"A garanciák elsősorban a szabadokra, főleg a kiváltságosokra vonatkoztak. A 61. pont ellenállási jogot adott.",fun:"A magyar Aranybullát hét évvel később, 1222-ben adták ki, és ellenállási záradéka is volt."}),
q("ha12","plusz","Lexika","egy","Lovag és lovagi eszmény","Melyik NEM tartozott a lovagi eszményekhez?",{
 v:["az adott szó szükség szerinti megszegése","a keresztény egyház védelme","a gyöngék és elesettek oltalmazása","a bátorság és a hősiesség a harcban"],
 tamp:"A tagadásra figyelj!",magy:"A lovagi eszmény része az adott szó megtartása. Az eszmény és a valóság azonban gyakran eltért.",fun:"A lovaggá válás útja: apród → fegyverhordozó → lovag."}),
q("ha13","nehez","Gondolkodtató","egy","A hűbéri lánc hatása a királyi hatalomra","Miért gyengíthette a királyt a hűbéri lánc, holott ő volt a legfőbb hűbérúr?",{
 v:["A nagyhűbéresek saját bíróságot, igazgatást és sereget szereztek, a kisebb hűbéresek pedig elsősorban hozzájuk kötődtek.","A király senkinek sem adhatott földet, ezért a nagyhűbéresek soha nem kerültek vele semmilyen kapcsolatba.","A lánc minden tagja közvetlenül a királynak szolgált, a nagybirtokosoknak pedig egyetlen saját emberük sem lehetett.","A hűbérbirtok sosem vált örökölhetővé, ezért a király évente minden birtokot visszavett és személyesen igazgatott."],
 tamp:"Kinek tartozott hűséggel a kishűbéres?",magy:"A felségjogok átengedése hűbéri széttagoltsághoz vezethetett. Angliában, ahol a hódító király minden előkelőt magához kötött, erősebb maradt a központ.",fun:"A széttagolt országok sebezhetőbbek voltak a portyázó támadásokkal szemben."}),
q("ha14","nehez","Gondolkodtató","csoport","Három hatalmi modell elkülönítése","Melyik uralmi helyzetre illik?",{
 csoportok:["patrimoniális királyság","hűbéri széttagoltság","rendi monarchia"],
 elemek:[["Az uralkodó az ország földjeinek jelentős részét saját földesúri hatalma alatt tartja.",0],["A nagyurak a felségjogok többségét gyakorolják, a központ gyenge.",1],["Új adóhoz a képviselettel bíró csoportok hozzájárulása kell.",2],["A kiváltságosok testületileg, gyűlésen vesznek részt a hatalomban.",2]],
 tamp:"A „patrimonium” örökölt birtokot jelent.",magy:"A tankönyv fejlődési íve: patrimoniális királyság → hűbéri viszonyok és széttagoltság → rendiség. Országonként eltérő ütemben.",fun:"Magyarországon az Árpád-kor királyi hatalma sokáig a nagy királyi birtokokra épült."}),
q("ha15","nehez","Forrás + ismeret","egy","Eszmény és korlát: királytükör és rendi korlát","Miben tér el a két forrásból kiolvasható „korlát” természete?",{
 forrasSzoveg:["„őrizkedj a keresztények közti háborúskodástól”","1215-ben az angol király írásban vállalta, hogy bizonyos adót csak a közös tanács hozzájárulásával vet ki, és a bárók a vállalás megsértése ellen felléphetnek."],forrasJel:[EREDETI("IX. Lajos francia király intelmei fiához, 13. század"),OSSZ("Magna Charta, 1215")],
 v:["Az első erkölcsi tanács az utódnak, a második jogilag rögzített és kikényszeríthetőnek szánt kötelezettség.","Az első a rendi gyűlés törvénye, a második csupán egy apa magánjellegű, következmény nélküli tanácsa.","Mindkettő a rendek által kikényszerített törvény, amelynek megsértése esetén a királyt le kellett váltani.","Egyik sem korlátoz semmit, mert a középkorban az uralkodótól semmiféle magatartást nem vártak el."],
 tamp:"Mi történik, ha a király nem tartja be?",magy:"A királytükör a jó uralkodó eszményét rajzolja meg; a Magna Charta intézményes korlát. Az uralkodói hatalom elemzésénél érdemes a kettőt megkülönböztetni.",fun:"A magyar irodalom híres királytükre Szent István Intelmei Imre herceghez."})
]});
})();
