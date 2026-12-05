(()=>{
const OSSZ=s=>"Összefoglalás, nem szó szerinti idézet – "+s;
const EREDETI=s=>"Eredeti részlet – "+s;
const q=(id,szint,fajta,tipus,tudas,k,x)=>({id,szint,fajta,tipus,tudas,k,e:true,...x,...(x.forrasSzoveg&&fajta.startsWith("Forrás")?{forrasKell:true}:{})});

MODULOK.push({id:"gyarm",tema:"3.1-gyarm",cim:"Gyarmatosítás és világkereskedelem a 16–17. században",forras:"10. évf. tankönyv, 9–13. o. és 15–16. o.; 12. évf. tankönyv, 166. o.",kerdesek:[
q("gc01","alap","Lexika","par","a gyarmatosítás fogalmai","Párosítsd a fogalmat a jelentésével!",{
parok:[["ültetvény","egy terményre szakosodott, az európai piacra termelő nagygazdaság"],["monopólium","kizárólagos kereskedelmi jog"],["Potosí","a 16–17. századi ezüsttermelés központja Bolíviában"],["Lisszabon","az atlanti kereskedelem központja"]],
tamp:"Az ültetvényeken dohányt, kakaót, gyapotot, cukornádat és kávét termeltek.",
magy:"Az ültetvény egy-egy terményre szakosodott gazdaság volt. A monopólium kizárólagos jogot adott egy területtel vagy áruval való kereskedésre. Potosí a világ ezüsttermelésének harmadát adta.",
fun:"Potosí Amerika legnagyobb városává nőtt."}),
q("gc02","alap","Lexika","beir","az őslakosság pusztulása","Az európaiak érkezését követő évszázadban az őslakosság legalább hány százaléka pusztult el?",{
valasz:["90","90%","90 százalék"],minta:"90",szam:true,
tamp:"Szinte az egész lakosság.",
magy:"Az európaiak érkezését követő évszázad során az őslakosság legalább 90 százaléka elpusztult.",
fun:"Az amerikai őslakosságot tizedelő járványok halálos áldozatainak számát csak becsülni tudjuk."}),
q("gc03","alap","Lexika","egy","a pusztulás oka","Mi okozta elsősorban az indiánok pusztulását?",{
v:["Az európaiak által behurcolt betegségek, amelyek ellen nem voltak védettek", "Az európai hadseregekkel vívott nyílt csaták nagy veszteségei az indiánok között", "Az éghajlat megváltozása, az aszályok és az éhínségek az amerikai földrészen", "A spanyol hódítók tudatos kitelepítési programja Afrikába és Európába"],
tamp:"Az amerikai civilizációk nem ismerték a vasat és a lovat, de az újabb kutatások szerint nem ez volt a döntő.",
magy:"A fekete himlő, a kanyaró és más betegségek pusztítottak, mert az indiánok nem rendelkeztek védettséggel ellenük. A pusztulás tette lehetővé, hogy Cortez legyőzze az aztékokat, Pizarro pedig az inkákat.",
fun:"Amerikából Európába csak a szifilisz érkezett."}),
q("gc04","alap","Lexika","csoport","a világkereskedelem áruforgalma","Amerikából szállították Európába vagy Amerikába szállították?",{csoportok:["Amerikából szállították","Amerikába szállították"],
elemek:[["ezüst",0],["dohány",0],["cukornád",0],["fémeszközök és fegyverek",1],["gyapjúszövet",1],["rabszolgák Afrikából",1]],
tamp:"Az európaiak iparcikkeket vittek Amerikába és Afrikába.",
magy:"Amerikából nemesfémet és ültetvényi termékeket (például dohány, kakaó, gyapot) vittek Európába. Amerikába iparcikket és Afrikából vásárolt rabszolgát szállítottak.",
fun:"Ázsiából fűszereket, selymet, porcelánt és később pamutszöveteket hoztak."}),
q("gc05","alap","Forrás + ismeret","egy","a kegyetlen bánásmód","Las Casas püspök 1542-ben ezt írta a szigetlakókról. Mire utal a részlet?",{forrasSzoveg:"kezdtek kihalni, mint bármely nép, mellyel ily kegyetlenül bánnak",forrasJel:EREDETI("Las Casas domonkos szerzetes és püspök, 1542"),
v:["Az őslakosokat kényszermunkára fogták, és sokan belepusztultak","Az őslakosok önként költöztek el a szigetekről a szárazföldre","Az őslakosokat a spanyolok szabad bérmunkásként foglalkoztatták","A szigetlakók elvándoroltak, mert a sziget termékeny földjei kimerültek"],
tamp:"A szerző maga is a gyarmatosítókkal szemben védte az őslakókat.",
magy:"Las Casas leírja, hogy a bennszülötteket szétosztották a győztesek között, bányákba és földekre fogták, és a kegyetlen bánásmód miatt kezdtek kihalni. Az egyházi szerzetesek gyakran védték az őslakosokat.",
fun:"A tankönyv szerint a legnagyobb pusztulást nem a kegyetlenség, hanem a behurcolt betegségek okozták."}),
q("gc06","alap","Lexika","egy","Potosí jelentősége","Mekkora részt adott Potosí a világ ezüsttermeléséből a 16–17. században?",{
v:["Egyharmadát","Egytizedét","Felét","Egyötödét"],
tamp:"Nagyságrendileg egyharmad.",
magy:"A világ ezüsttermelésének harmadát a 16–17. században a mai Bolíviában fekvő Potosí adta.",
fun:"Potosíban több ember élt, mint a legtöbb európai városban: Európában csak Konstantinápolyban, Párizsban és Londonban éltek többen."}),
q("gc07","alap","Ábra + ismeret","egy","a rabszolga-kereskedelem","A táblázat az Afrikából Amerikába hurcolt rabszolgák számát mutatja. Melyik fél évszázadban hurcolták a legtöbbet?",{tabla:[["Időszak","Rabszolgák száma (fő)"],["1501–1550","64 126"],["1551–1600","213 380"],["1601–1650","667 893"],["1651–1700","1 207 738"],["1701–1750","5 560 634"],["1751–1800","3 933 984"]],
v:["1701–1750","1651–1700","1751–1800","1601–1650"],
tamp:"A legnagyobb szám a táblázatban 5 560 634.",
magy:"A rabszolgák száma a 16. századtól fokozatosan nőtt, a legnagyobb a 18. század első felében volt (5 560 634 fő).",
fun:"A 16. század első felében alig több mint 64 ezer rabszolgát szállítottak."}),
q("gc08","alap","Lexika","egy","a rabszolgák szükségessége","Miért hoztak egyre nagyobb számban afrikai rabszolgákat Amerikába?",{
v:["Az indián őslakosság pusztulása miatt hiányzott a munkaerő","Mert az indiánok tömegesen elköltöztek Afrikába","Mert Spanyolország megtiltotta az indiánok foglalkoztatását","Mert Afrikában az európai gyarmatosítók nem találtak munkaerőt a part menti erődökben"],
tamp:"A bányákban és az ültetvényeken sok munkáskéz kellett.",
magy:"Az indián őslakosság pusztulása miatt egyre nagyobb számban hoztak afrikai rabszolgákat. Afrikában rabszolgákat vásároltak, Amerikában adták el őket.",
fun:"A tankönyvben egy 1788-as brit hajó rabszolga-elhelyezési terve is látható."}),

q("gc09","plusz","Gondolkodtató","egy","Európa központi szerepe","Miért volt a 16. században Európa a világkereskedelem központja?",{
v:["Az áruforgalom nagy része az európai kereskedőkön keresztül ment, itt futottak össze a szálak","Európa termelte a világ nemesfémének többségét, ezért nem volt szüksége kereskedelemre","Ázsia államai minden kereskedelmet betiltottak, így csak Európa maradt","Az európai gyapjúszövet verhetetlen volt minden ázsiai piacon"],
tamp:"A világkereskedelem sémáján Európa minden más kontinenssel kapcsolatban állt.",
magy:"Az amerikai nemesfém és ültetvényi áru, az afrikai rabszolga, az ázsiai luxuscikk áramlása Európán át, európai kereskedők szervezésében zajlott.",
fun:"A világkereskedelem addig inkább egymással összekapcsolt gazdasági térségekből állt."}),
q("gc10","plusz","Gondolkodtató","egy","az indiai pamut","Miért nem volt versenyképes Ázsiában az európai gyapjúszövet?",{
v:["Az olcsóbb és kényelmesebb indiai pamuttal szemben alulmaradt","Az ázsiai uralkodók betiltották az európai textilek behozatalát","Az európaiak nem tudtak szállítani oda, mert nem volt tengeri út","Az európai textil túl drága volt, mert minden szálat kézzel készítettek"],
tamp:"Az indiai kelmék egyre nagyobb mértékben kerültek Európába.",
magy:"Ázsiában az európai gyapjúszövet nem volt versenyképes az olcsóbb és kényelmesebb indiai pamuttal szemben. Ezért Indiában az európaiak is egyre inkább pamutszöveteket vásároltak.",
fun:"Az európaiak Kínában fűszereket, selymet és porcelánt vásároltak."}),
q("gc11","plusz","Gondolkodtató","tobb","a hittérítés","Melyik állítások igazak a gyarmatosítás és a hittérítés kapcsolatára?",{
jo:["A kortársak a hódítást a hit terjesztésének szükségességével magyarázták","A spanyol uralkodók „katolikus királyoknak” címezték magukat","A térítő szerzetesek sokszor megvédték az őslakókat a gyarmatosítókkal szemben"],
rossz:["A gyarmatosítók mindig a szerzetesek utasításait követték","A portugálok nagy tömegeket tettek kereszténnyé, a spanyolok viszont nem"],
tamp:"A muszlimokkal vívott küzdelem és a reformáció is felértékelte a katolikus hit terjesztését.",
magy:"A gyarmatosítás egyben hittérítés is volt. A portugálok sikerei mérsékeltek maradtak, a spanyolok viszont az indiánok tömegeit tették kereszténnyé.",
fun:"Az érvelés szerint a többi kontinens lakóihoz is el kell juttatni a megváltás örömhírét."}),
q("gc12","plusz","Forrás + ismeret","egy","Spanyolország hanyatlása","Egy spanyol szerző 1724-ben ezt írta hazája helyzetéről. Mit tartott a hanyatlás okának?",{forrasSzoveg:"Spanyolország hanyatlásának egyedüli oka az, hogy elhanyagolja a kereskedelmet",forrasJel:EREDETI("Jerónimo de Uztáriz: A kereskedelem és tengerhajózás elmélete és gyakorlata, 1724"),
v:["A kereskedelem és a manufaktúrák elhanyagolását","A túl magas adókat, amelyek elriasztották a kereskedőket","A felfedezések leállítását, amely miatt nem kaptak új gyarmatot","Az amerikai nemesfém elapadását, amely miatt nem volt pénz"],
tamp:"A szerző szerint az ország a gyarmati nemesfémet külföldi áruk vásárlására költötte.",
magy:"A szerző szerint Spanyolország nem létesített elég manufaktúrát, így iparcikkeket külföldről vásárolt, és évente nagy mennyiségű arany és ezüst hagyta el az országot.",
fun:"A szerző a spanyol ezüstpénzről, a piaszterről beszélt: évente átlag 15 milliót vittek ki az országból."}),

q("gc13","nehez","Forrás + ismeret","egy","az azték áldozat leírása","Egy ferences szerzetes 1577-ben az azték emberáldozatot írta le. Miért lehetett fontos a keresztény spanyoloknak az azték vallás kegyetlenségét leírni?",{forrasSzoveg:"Felvitték őket a templom lépcsőin",forrasJel:EREDETI("Bernardino de Sahagún ferences szerzetes, 1577"),
v:["Igazolhatta a hódítást és a hittérítést a keresztény olvasók előtt","Bizonyította, hogy az aztékok nem ismerték a tűzfegyvereket","Azt akarták elérni, hogy a pápa megtiltsa a gyarmatosítást","Az aztékok és a spanyolok közti kereskedelmet akarták ezzel megszüntetni"],
tamp:"A kortársak a hittérítéssel magyarázták a hódítás szükségességét.",
magy:"A kegyetlen szertartások leírása a keresztény olvasók számára indokolta a hódítást és a pogány vallás felszámolását. Mások szerint viszont az áldozattá válás megtiszteltetésnek számított.",
fun:"Az áldozatok zömmel hadifoglyok voltak, ezért az Azték Birodalomnak állandó háborúra volt szüksége."}),
q("gc14","nehez","Gondolkodtató","egy","az árforradalom Spanyolországban","Miért ártott Spanyolország gazdaságának az árforradalom?",{
v:["Az árak és bérek itt nőttek a legjobban, a spanyol áru drága, a külföldi olcsóbb lett","Az árak csökkentek, ezért a spanyol manufaktúrák nem tudtak profitot termelni","A bérek csökkentek, ezért a spanyol munkások Amerikába vándoroltak","Az infláció csak Angliában jelentkezett, Spanyolországban nem volt hatása"],
tamp:"Az árforradalom Spanyolországból gyűrűzött tovább.",
magy:"A spanyol áru a külföldinél drágább lett, a helyi ipar és kereskedelem megakadt. A tönkrement földművesek és iparosok Amerikába vándoroltak, vagy zsoldosnak álltak a király seregébe.",
fun:"A felfedezések kezdeti haszonélvezői főleg a spanyol és portugál uralkodók voltak."}),
q("gc15","nehez","Gondolkodtató","sorrend","az atlanti áruforgalom","Állítsd sorrendbe egy áruszállítási kör lépéseit!",{
elemek:["Európai iparcikkek (például fegyverek, fémeszközök) érkeznek Afrikába","Az afrikai rabszolgákat Amerikába szállítják, és eladják","Az amerikai ültetvényeken és bányákban dolgoztatják őket","Az amerikai nemesfém és ültetvényi termékek Európába kerülnek"],
tamp:"A kör Európából indul és oda tér vissza.",
magy:"Az európaiak iparcikkeket szállítottak Afrikába, onnan rabszolgákat Amerikába, majd az amerikai nemesfémet és ültetvényi termékeket Európába vitték.",
fun:"A tankönyv a 16. századi világkereskedelem áruforgalmának ábráján mutatja a köröket."})
]});
})();
