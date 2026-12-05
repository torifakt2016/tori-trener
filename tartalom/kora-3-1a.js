(()=>{
const OSSZ=s=>"Összefoglalás, nem szó szerinti idézet – "+s;
const EREDETI=s=>"Eredeti részlet – "+s;
const q=(id,szint,fajta,tipus,tudas,k,x)=>({id,szint,fajta,tipus,tudas,k,...x,...(x.forrasSzoveg&&fajta.startsWith("Forrás")?{forrasKell:true}:{})});

MODULOK.push({id:"felf-a",tema:"3.1-felf",cim:"A nagy földrajzi felfedezések",forras:"12. évf. tankönyv (érettségi felkészítő), 165–166. o.",kerdesek:[
q("fa01","alap","Lexika","par","a felfedezők","Párosítsd a felfedezőt a tettével!",{
parok:[["Vasco da Gama","Afrikát megkerülve 1498-ban eljutott Indiába"],["Kolumbusz Kristóf","nyugatra hajózva 1492-ben elérte Amerikát"],["Magellán","expedíciója elsőként megkerülte a Földet"],["Amerigo Vespucci","felismerte, hogy új kontinenst találtak"]],
tamp:"Az egyik felfedező még a haláláig sem tudta, hogy új kontinenst fedezett fel.",
magy:"Vasco da Gama portugál volt, a keleti utat kereste. Kolumbusz spanyol megbízásból nyugatra indult. Magellán útitársai kerülték meg először a Földet. Vespuccit a névadás őrzi: róla nevezték el Amerikát.",
fun:"Magellán nem érte meg a Föld körüli út végét: a Fülöp-szigeteken meghalt."}),
q("fa02","alap","Lexika","beir","Amerika felfedezése","Melyik évben érte el Kolumbusz Amerikát?",{
valasz:["1492"],minta:"1492",szam:true,
tamp:"Ettől az évtől számítjuk az újkort.",
magy:"Kolumbusz 1492-ben a Karib-tengeri szigeteket érte el. Ettől az évtől számítjuk az újkort.",
fun:"Kolumbusz összesen négyszer kelt útra, de sosem jött rá, hogy új kontinensen járt."}),
q("fa03","alap","Térkép + ismeret","egy","a felfedezők útjai","A térkép a legjelentősebb spanyol és portugál felfedezők útjait mutatja. Melyik útvonalat követte Vasco da Gama?",{kep:"img/felfedezok-utjai.jpg",kepAlt:"Világtérkép színes vonalakkal: Kolumbusz 1492 és 1493 útja nyugatra az Atlanti-óceánon, Vasco da Gama útja Afrikát megkerülve a Jóreménység fokánál az Indiai-óceánra, Magellán útja a dél-amerikai szoroson át a Csendes-óceánra, a Fülöp-szigetekre és vissza.",kepFelirat:"A legjelentősebb spanyol és portugál felfedezők útjai (10. évf. tankönyv, 8. o.)",
v:["Afrikát megkerülve, Indiába", "Nyugatra az Atlanti-óceánon át Amerikába", "A Magellán-szoroson át a Csendes-óceánra", "Az Északi-sarkvidéken át Kína partjaihoz"],
tamp:"Indiába keletre, Afrika déli csúcsa mellett jutott el.",
magy:"Vasco da Gama Afrikát megkerülve, a Jóreménység fokán át érte el Indiát (1498). Kolumbusz nyugatra hajózva jutott Amerikába (1492), Magellán expedíciója a dél-amerikai szoroson át a Csendes-óceánra, majd a Fülöp-szigetekre jutott.",
fun:"Magellán maga a Fülöp-szigeteken halt meg; hajói közül egy tért haza."}),
q("fa04","alap","Lexika","csoport","a felfedezések szereplői","Portugál vagy spanyol vállalkozás volt?",{csoportok:["Portugál","Spanyol"],
elemek:[["Vasco da Gama útja Indiába",0],["az Afrika körülhajózása",0],["erődített kereskedelmi telepek Ázsia partjain",0],["Kolumbusz utazásai",1],["Magellán Föld körüli expedíciója",1],["az Azték és az Inka Birodalom meghódítása",1]],
tamp:"A portugálok Afrika megkerülésével Ázsiába akartak jutni, a spanyolok nyugat felé indultak.",
magy:"A portugálok kelet felé, Afrika körül hajóztak, és part menti erődöket építettek. A spanyolok nyugat felől értek el Amerikát, és ott hódítottak.",
fun:"Magellán portugál születésű volt, de spanyol szolgálatban hajózott."}),
q("fa05","alap","Lexika","egy","az indián név","Miért nevezte Kolumbusz az őslakosokat indiánoknak?",{
v:["Azt hitte, hogy Ázsiában jár, amelyet akkoriban Indiának neveztek", "Mert az őslakosok maguk is így nevezték magukat a spanyol hajósoknak", "Mert a spanyol királyi pár ezt a nevet adta nekik az indulás előtt", "Mert Vasco da Gama hajósaitól vette át ezt a szót Indiából jövet"],
tamp:"Mit gondolt Kolumbusz, hová érkezett?",
magy:"Kolumbusz azt hitte, hogy Ázsiát érte el. Akkoriban egész Ázsiát Indiának nevezték, ezért kapták az őslakosok az indián nevet.",
fun:"Az Amerika név Amerigo Vespucci keresztnevéből származik."}),
q("fa06","alap","Lexika","egy","az árforradalom","Mi az árforradalom?",{
v:["Az amerikai nemesfém beáramlása miatti áremelkedés a 16. századi Európában","A termékek árának tervszerű, állami leszállítása a 16. században","A parasztok felkelése a földesurak által megemelt árak miatt","A fűszerek árának hirtelen csökkenése az új tengeri utak megnyitása után"],
tamp:"A sok nemesfém csökkentette a pénz értékét.",
magy:"Az Amerikából beáramló nemesfém csökkentette a pénz értékét, ezért Európában általános áremelkedés (infláció) következett be. Ezt nevezzük árforradalomnak.",
fun:"Az áremelkedés a mezőgazdasági termékeknél nagyobb volt, mint az ipariaknál."}),
q("fa07","alap","Forrás + ismeret","egy","Kolumbusz célja","Kolumbusz a spanyol királyi párnak szóló naplójában ezt jelölte meg útja céljának. Mit ért el vele a hittérítés említése?",{forrasSzoveg:"szent hitünkre megtéríteni",forrasJel:EREDETI("Kolumbusz naplója, 1492"),
v:["Az utat vallási küldetésként tüntette fel, ami a királyi pár számára tetszetős érv volt","Az igazi cél a hittérítés volt, ezért a spanyol király nem adott pénzt aranykeresésre","A pápa kérésére vállalta az utat, ezért a spanyol királyi párnak nem kellett fizetnie","A hittérítés említése bizonyítja, hogy a hajósok az új világba telepedni akartak"],
tamp:"A napló megbízóinak, a királyi párnak szólt. Hol kereste Kolumbusz az aranyat és a fűszereket?",
magy:"Kolumbusz a hittérítést is megjelölte célként, de a naplóban az aranyat és fűszert is keresi. A katolikus királyi pár számára a vallási érv fontos volt, a nemesi rang és az alkirályi cím pedig jutalmat jelentett.",
fun:"A napló szerint a királyi pár Kolumbuszt az óceán admirálisává és a felfedezett földek alkirályává nevezte ki."}),
q("fa08","alap","Lexika","sorrend","a kora újkor kezdete","Állítsd időrendbe!",{
elemek:["Kolumbusz eléri Amerikát","Vasco da Gama Indiába ér","Luther fellépése, a reformáció kezdete","A tridenti zsinat megnyitása"],
tamp:"1492 az újkor kezdete, 1517 a reformáció kezdete.",
magy:"1492 – 1498 – 1517 – 1545.",
fun:"Az újkor kezdetét általában Amerika felfedezésétől (1492) számítjuk."}),

q("fa09","plusz","Lexika","par","a hódítók","Párosítsd a nevet a megfelelő tettel vagy hellyel!",{
parok:[["Cortez","az Azték Birodalom meghódítása"],["Pizarro","az Inka Birodalom meghódítása"],["Magellán-szoros","átjáró az Atlanti- és a Csendes-óceán között"],["Fülöp-szigetek","itt halt meg Magellán"]],
tamp:"Középső-Amerika és az Andok térsége.",
magy:"Cortez az Azték, Pizarro az Inka Birodalmat igázta le. Magellán a később róla elnevezett szoroson jutott át a Csendes-óceánra.",
fun:"Maroknyi spanyol csapat győzött le hatalmas indián hadseregeket."}),
q("fa10","plusz","Gondolkodtató","egy","a spanyol hódítás sikere","Miért győzhettek maroknyi spanyol csapatok óriási indián hadseregeken?",{
v:["Az indiánok nem ismerték a vasat, a tűzfegyvereket és a lovat, és sok őket a betegség","Az indiánok önként átadták az országukat a spanyoloknak, harc nélkül","A spanyol seregek létszámban sokszorosan felülmúlták az indián hadseregeket","Az indián birodalmak hadserege tűzfegyverekkel volt felszerelve, de nem tudott bánni velük"],
tamp:"Gondolj a fegyverekre és az európaiak által behurcolt betegségekre!",
magy:"Az indiánok nem ismerték a vasat, a tűzfegyvereket és a lovat. A legnagyobb veszteséget az európaiak által behurcolt fertőző betegségek okozták.",
fun:"Az európaiak érkezését követő évszázadban az őslakosság legalább 90%-a elpusztult."}),
q("fa11","plusz","Gondolkodtató","tobb","a portugál gyarmatosítás","Melyik állítások igazak a portugál gyarmatbirodalomra?",{
jo:["Ázsiában erődített kereskedelmi telepeket hoztak létre a partvidéken","Tűzfegyveres hajóikkal kiszorították az ázsiai kereskedőket","Afrikában a part menti erődökre szorítkoztak"],
rossz:["Ázsiában meghódították a szárazföld belsejét is, a fejlett államokat leigázva","Afrika belsejében hatalmas ültetvényeket létesítettek"],
tamp:"A kis Portugália a szárazföldön nem vehette fel a versenyt a fejlett ázsiai államokkal.",
magy:"A portugálok kis államként nem tudták meghódítani Ázsia fejlett országait, ezért part menti erődökből kereskedtek. Afrikában természeti akadályok tették lehetetlenné a behatolást.",
fun:"A portugálok az erődökben megállhattak Ázsiába tartó hajóikkal."}),
q("fa12","plusz","Forrás + ismeret","egy","a levantei kereskedelem hanyatlása","Egy velencei kereskedő naplója szerint Portugália királya az indiai árukat Lisszabonba szállítja. Mi lett ennek a következménye Velence számára?",{forrasSzoveg:"Portugália királya mindezeket az árukat Lisszabonba fogja szállíttatni",forrasJel:EREDETI("Girolamo Priuli velencei kereskedő és bankár naplója, 1501"),
v:["A kereskedők Lisszabonba mentek vásárolni, Velence elveszítette vezető szerepét", "Velence átvette a lisszaboni kereskedelmet, mert hajói gyorsabbak voltak a portugáloknál", "A fűszerek ára Velencében a duplájára nőtt, ezért a város még gazdagabb lett", "Az egyiptomi szultán átadta Velencének az indiai kereskedelem teljes irányítását"],
tamp:"Az új tengeri útvonalon olcsóbban lehetett szállítani, mint a levantei szárazföldi úton.",
magy:"A velencei kereskedő félte, hogy a vásárlók Lisszabonba költöznek, hiszen a portugál útvonalon olcsóbb volt az áru, mint a sokszoros vám és illeték terhelte levantei úton. Észak-Itália gazdasági szerepe csökkent.",
fun:"A kereskedő szerint 13 portugál hajóból hét elpusztult, de a hat hazatért hajó rakománya így is óriási értéket képviselt."}),
q("fa13","nehez","Forrás + ismeret","egy","a portugál fölény","Egy indiai kikötő hírmondója így írt a portugál hajókról 1499-ben. Mi adta a kis Portugália fölényét az ázsiai kereskedőkkel szemben?",{forrasSzoveg:"Hajóik ágyúkkal voltak felszerelve",forrasJel:EREDETI("jelentés Vasco da Gama útjáról, 1499"),
v:["A tűzfegyverekkel felszerelt hajók, amelyekkel kiszorították az ázsiai kereskedőket","A portugál hajók számbeli fölénye, amelyekkel elözönlötték az óceánt","A portugál hadsereg szárazföldi hódításai Indiában és Kínában","Az ázsiai uralkodók által adott kereskedelmi monopólium minden portugál kereskedőnek"],
tamp:"A portugálok szárazföldön nem tudtak versenyezni az ázsiai államokkal, a tengeren viszont igen.",
magy:"A portugálok szárazföldön nem vehették fel a versenyt a nagy ázsiai államokkal, de ágyús hajóikkal kiszorították az ázsiai kereskedőket, és erődített kereskedelmi telepeket hoztak létre.",
fun:"A forrás szerint a portugálok kétévente tértek vissza húsz-huszonöt hajóval."}),
q("fa14","nehez","Térkép + ismeret","egy","a kereskedelmi útvonalak áthelyeződése","A térkép az európai kereskedelmi útvonalakat mutatja a 15. században. Mit jelzi a 15. századtól fellendülő atlanti útvonal megjelenése?",{kep:"img/kereskedelmi-utak-15sz.jpg",kepAlt:"Európa térképe: a levantei hálózat útjai a Földközi-tengertől Velencén át Észak felé, a Hanza hálózata az Északi- és Balti-tenger partján, szárazföldi utak, valamint a Lisszabonból és Genovából az Atlanti-óceánon át Londonig, Hamburgig vezető atlanti útvonal.",kepFelirat:"Európai kereskedelmi útvonalak a 15. században (10. évf. tankönyv, 8. o.)",
v:["A kereskedelem súlypontja fokozatosan az Atlanti-óceán partvidékére tolódott","A földközi-tengeri kereskedelem teljesen megszűnt, mert a Levante kiürült","A Hanza hálózata a levantei kereskedelmet teljesen felváltotta","A kereskedelem csak szárazföldi útvonalakon maradt meg Európában"],
tamp:"Az atlanti útvonal a nyugati partvidéket kötötte össze.",
magy:"A 15. századtól az iránytű és a karavella lehetővé tette a rendszeres atlanti hajózást, így Lisszabon és az atlanti kikötők jelentősége nőtt, és később a Földközi-tenger kereskedelmi súlya csökkent.",
fun:"Az atlanti kereskedelem központja a kis Portugál Királyság fővárosa, Lisszabon lett."}),
q("fa15","nehez","Gondolkodtató","egy","a gyarmatosítás két arca","Miben tért el az amerikai és az ázsiai európai terjeszkedés?",{
v:["Amerikában fejlett civilizációkat igáztak le, Ázsiában part menti telepek maradtak","Mindkét helyen ugyanúgy a szárazföld belsejét hódították meg a spanyolok","Amerikában csak kereskedelmi telepeket létesítettek, Ázsiában hódítottak","Amerikában az őslakosok ellenálltak a betegségeknek, Ázsiában nem"],
tamp:"Ázsiában nagy lélekszámú, fejlett államok voltak, Amerikában a hódítók leigázták az Azték és az Inka Birodalmat.",
magy:"Ázsiában a portugálok part menti erődökre szorítkoztak, Amerikában pedig a spanyolok leigázták az Azték és az Inka Birodalmat, és ültetvényeket hoztak létre.",
fun:"Az őslakosság pusztulása miatt egyre több afrikai rabszolgát hoztak Amerikába."})
]});
})();
