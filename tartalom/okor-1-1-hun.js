/* A sztyeppei állam: a Hun Birodalom (1.1). Az e nélküli kérdések a középszintesek eredményébe is beszámítanak. */
(()=>{
const OSSZ=s=>"Összefoglalás, nem szó szerinti idézet – "+s;
const EREDETI=s=>"Eredeti részlet – "+s;
const TERKEP={kep:"img/hun-terkep.jpg",kepAlt:"Térkép: a Hun Birodalom és a Római Birodalom 450 körül",kepFelirat:"A Hun Birodalom és a Római Birodalom 450 körül (9. évf. tankönyv, 51. o.)"};
const USTOK={kep:"img/hun-ustok.jpg",kepAlt:"Két hun kori bronzüst",kepFelirat:"Hun kori bronzüstök Törtelről és Hőgyészről, 5. század első fele (9. évf. tankönyv, 51. o.)"};
const q=(id,szint,fajta,tipus,tudas,k,x)=>({id,szint,fajta,tipus,tudas,k,...x,...(x.forrasSzoveg&&fajta.startsWith("Forrás")?{forrasKell:true}:{})});
MODULOK.push({id:"hun-a",tema:"1.1-hun",cim:"A hunok: nomád birodalom és népvándorlás",forras:"9. évf. tankönyv, 51–52. o.",kerdesek:[
q("h01","alap","Lexika","egy","A sztyeppe fogalma","Mi a sztyeppe, amelyen a hunok és más nomád népek éltek?",{
 v:["Mandzsúriától a Kárpát-medencéig húzódó füves síkság","a Duna és a Rajna mentén húzódó, őrtornyokkal védett római határsáv","a Földközi-tenger keleti partvidékének öntözött, termékeny földműves területe","az Észak-Európát borító, vadászatra alkalmas összefüggő erdőség"],
 tamp:"Nagyállattartáshoz legelő kell.",
 magy:"Az eurázsiai sztyeppe füves síkság, ahol nagyállattartó nomád népek éltek.",
 fun:"A ló háziasítása tette lehetővé, hogy a sztyeppei népek hatalmas távolságokat járjanak be."}),
q("h02","alap","Gondolkodtató","egy","A nomád életmód jellemzői","Hogyan vándoroltak jellemzően a sztyeppei nomádok?",{
 v:["Évszakok szerint váltottak a téli és a nyári szállások között.","Minden évben új, korábban soha nem látott vidékre költöztek tovább.","Egész évben egy megerősített városban éltek, és csak a hadsereg mozgott.","Csak háborúk idején mozdultak, békében állandó falvakban földet műveltek."],
 tamp:"A vándorlás nem céltalan: az időjárás és a legelő irányítja.",
 magy:"A nomádok az évszakok és a növénytakaró változásait követve vándoroltak a mélyebben fekvő téli és a magasabban fekvő nyári szállások között.",
 fun:"Ez a rendszeres, kétirányú vándorlás ma is él néhány ázsiai pásztornépnél."}),
q("h03","alap","Gondolkodtató","sorrend","Miért keresték a nomádok a letelepültek javait","Rakd logikus láncba, hogyan jöhetett létre nomád birodalom!",{
 elemek:["Életmódjuk miatt a nomádok bizonyos termékeket (pl. gabonát, textilt) nem állítanak elő.","Ezeket a letelepült szomszédoktól szerzik be: kereskedéssel vagy rablóhadjárattal.","A sikeres vezérek és katonai kíséretük megerősödik.","Törzsszövetség, majd nomád állam és birodalom szerveződik."],
 tamp:"A kiindulópont egy hiány.",
 magy:"A hiányzó javak megszerzése (kereskedelem, zsákmány) kiemelte a sikeres vezéreket, akik törzsszövetségeket, majd birodalmakat hoztak létre.",
 fun:"A nomád népeknél a lakosság jóval nagyobb része volt hadra fogható, mint a földművelőknél."}),
q("h04","alap","Lexika","egy","A Hun Birodalom népessége","Milyen volt a Hun Birodalom népességének összetétele?",{
 v:["Iráni, török és germán nyelvű népcsoportok laza szövetsége lehetett.","Egyetlen, közös nyelvet beszélő és egységes származástudatú nép alkotta.","Kizárólag a meghódított római tartományok latinul beszélő lakosságából állt.","Török nyelvű törzsekből állt, amelyek más népeket nem fogadtak be."],
 tamp:"A tankönyv óvatosan fogalmaz: a vezetőréteg nyelvéről is csak feltevések vannak.",
 magy:"A birodalom soknépű, laza szövetség lehetett. A hun vezetőréteg nyelvéről és eredetéről csak feltevések léteznek.",
 fun:"Az érettségin érdemes jelezni, ha valami feltevés: ez is a történészi gondolkodás része."}),
q("h05","alap","Lexika","tobb","Attila uralma és a birodalom sorsa","Melyik állítás igaz Attiláról és birodalmáról? Több jó válasz is van!",{
 jo:["Uralkodása alatt jutott a birodalom a hatalma csúcsára.","A birodalom központja a Kárpát-medencében volt.","Halála után a birodalom felbomlott."],
 rossz:["Elfoglalta Konstantinápolyt, és ott rendezte be a székhelyét.","Uralkodása a Kr. u. 9. századra esett."],
 tamp:"Három jó válasz van. Gondold meg, melyik században élt!",
 magy:"Attila 434 és 453 között uralkodott, központja a Kárpát-medence volt. Halála után a birodalom felbomlott. Konstantinápolyt nem foglalta el.",
 fun:"Attila neve ma is népszerű magyar férfinév."}),
q("h06","alap","Térkép + ismeret","egy","A Hun Birodalom helye és a római provinciák","A térkép és ismereteid alapján melyik római provincia területére terjedt ki a hun hatalom a Dunántúlon?",{...TERKEP,
 v:["Pannonia","Gallia","Hispania","Aegyptus"],
 tamp:"Keresd Aquincum környékét. Melyik provinciához tartozott Óbuda?",
 magy:"A Dunántúl Pannonia provinciához tartozott. A tankönyv szerint a Nyugatrómai Birodalom kénytelen volt feladni.",
 fun:"A térképen látod Aquincumot (Óbudát), Pannonia egyik fontos városát."}),
q("h07","alap","Lexika","beir","A Nyugatrómai Birodalom bukásának éve (476)","Melyik évhez kötjük a Nyugatrómai Birodalom bukását és az ókor végét?",{
 valasz:["476"],minta:"476",szam:true,
 tamp:"Ekkor mondatták le a gyermek Romulus Augustulus császárt. Az 5. század utolsó negyede.",
 magy:"476-ban egy germán hadvezér lemondatta Romulus Augustulust. A hagyomány ehhez köti a Nyugatrómai Birodalom végét.",
 fun:"Az utolsó nyugati császár neve egyszerre idézi Róma alapítóját és az első császárt: Romulus Augustulus."}),
q("h08","alap","Gondolkodtató","sorrend","A hunok és a népvándorlás ok-okozati láncolata","Rakd ok-okozati sorrendbe a folyamatot!",{
 elemek:["A sztyeppén hatalmas hun nomád állam szerveződik.","A germán törzsek egy része behódol, más részük menekülni próbál.","A menekülők átlépik a római határt, megindul a népvándorlás.","A római hatalom germán királyok uralmát ismeri el egyes provinciák felett."],
 tamp:"A germánok két birodalom közé szorultak.",
 magy:"A hun terjeszkedés elől a germánok egy része a Római Birodalomba menekült. A császárok, mivel feltartóztatni nem tudták, befogadták és a hunok ellen is felhasználták őket.",
 fun:"A „népvándorlás” utólagos elnevezés: a kortársak nem így hívták."}),
q("h09","plusz","Forrás + ismeret","egy","Priszkosz beszámolója: a nomád életmód árnyaltsága","Priszkosz Attila fából épült, kerítéssel övezett, díszes palotáját is leírja. Mit cáfol ez?",{
 forrasSzoveg:"Priszkosz keletrómai történetíró egy olyan palotánál járt, amelyről azt mondták, hogy Attila minden más lakóhelyénél különb. Fából és gyalult deszkákból épült, a kerítése inkább díszül, mint védelmül szolgált.",
 forrasJel:OSSZ("Priszkosz (2025. őszi emelt szintű feladatsor alapján)"),
 v:["Azt az elképzelést, hogy a nomád élet szüntelen vándorlást jelentett, állandó épületek nélkül.","Azt, hogy a hunok állattartással is foglalkoztak, és sokat jelentett nekik a ló.","Azt, hogy Attilának voltak főemberei, akik követeket fogadtak és ügyeket intéztek.","Azt, hogy a Keletrómai Birodalom követeket küldött a hunok vezetőjéhez."],
 tamp:"Mit gondolnak sokan a „nomád” szó hallatán? A palota ennek mond ellent.",
 magy:"A palota léte azt mutatja, hogy a nomád állam nem jelentett folyamatos vándorlást. A többi állítást a palota leírása nem cáfolja. Ez szerepelt a 2025. őszi emelt szintű írásbelin is.",
 fun:"A leírás szerint a vendégeket a küszöbnél serleggel fogadták, hogy áldomást ihassanak."}),
q("h10","plusz","Forrás + ismeret","egy","Attila életmódja Priszkosz leírásában","Mit akar érzékeltetni a szerző a részlettel és a hozzá tartozó leírással?",{
 forrasSzoveg:["„Attilának azonban csak húst hoztak fatálon, semmi egyebet.”","A leírás szerint a vendégek ezüsttálcát, arany- és ezüstserleget kaptak. Attila fakupából ivott, ruhája egyszerű, de tiszta volt."],
 forrasJel:[EREDETI("Priszkosz keletrómai történetíró (érettségi feladatsor fordításában)"),OSSZ("a leírás további része")],
 v:["Attila a pompát a vendégeinek adta, ő maga feltűnően egyszerűen élt.","Attila udvara olyan szegény volt, hogy nemesfém edényekre sem tellett.","Attila a vendégeit lenézte, ezért náluk jobb ételeket fogyasztott.","A hunok vallása mindenkinek megtiltotta a fémedények használatát."],
 tamp:"Hasonlítsd össze, mit kapnak a vendégek és mit a házigazda!",
 magy:"A vendégek nemesfémből esznek-isznak, tehát van miből. Attila egyszerűsége tudatos kontraszt, amely a római uralkodói fényűzéssel is szembeállítható.",
 fun:"Priszkosz személyesen járt Attila udvarában, ezért beszámolója a hunok egyik legfontosabb írott forrása."}),
q("h11","plusz","Lexika","egy","A catalaunumi csata (451)","Mi történt 451-ben a catalaunumi csatában?",{e:true,
 v:["A Nyugatrómai Birodalom és germán szövetségesei megállították a hun támadást Galliában.","Attila döntő győzelmet aratott a nyugatrómai sereg és a szövetségesei felett, majd megszerezte egész Galliát.","A Keletrómai Birodalom Konstantinápoly előtt verte vissza a hunok ostromát.","Attila fiai legyőzték egymást, és a birodalom emiatt szétesett Itáliában."],
 tamp:"Keresd meg a csata helyét a „kard” jellel a térképen: Gallia.",
 magy:"451-ben a nyugatrómaiak germán szövetségeseikkel megállították a hunokat és a nekik behódolt germánokat. Germánok tehát mindkét oldalon harcoltak.",
 fun:"A következő évben (452) Attila Itáliába vonult, majd visszafordult. A hagyomány ebben I. Leó pápa fellépésének is szerepet tulajdonít."}),
q("h12","plusz","Térkép + ismeret","egy","A hun hódítás irányai","Melyik sorrend írja le helyesen a hun terjeszkedés és hadjáratok fő irányait?",{...TERKEP,
 v:["keletről a sztyeppén a Kárpát-medence felé, innen a Balkánra, majd nyugatra Galliába és Itáliába","nyugatról Galliából a Kárpát-medence felé, innen keletre a sztyeppére, végül Észak-Afrikába","északról Britanniából Galliába, onnan Hispánián át Észak-Afrikába, majd onnan Egyiptomba","délről Egyiptomból Kis-Ázsiába, onnan a Balkánon át Itáliába, végül a keleti sztyeppére"],
 tamp:"A hunok a keleti sztyeppéről érkeztek. A catalaunumi csata helyét a térképen is megtalálod.",
 magy:"A hunok kelet felől érkeztek, birodalmuk központja a Kárpát-medence lett. Innen a Keletrómai Birodalom balkáni területei, majd 451-ben Gallia, 452-ben Itália ellen indultak hadjáratok.",
 fun:"A térkép három árnyalata arra utal, hogy a birodalom pontos kiterjedéséről több elképzelés van."}),
q("h13","nehez","Forrás + ismeret","csoport","A térkép forráskritikája: biztos és bizonytalan adatok","Mit olvashatsz ki a térképből és jelmagyarázatából, és mit nem?",{...TERKEP,
 csoportok:["kiolvasható","nem olvasható ki"],
 elemek:[["A birodalom kiterjedéséről több eltérő elképzelés létezik.",0],["A jelölt hun terület legbelső sávja a Kárpát-medencét is magában foglalja.",0],["A külső sávokban élők pontosan ugyanúgy függtek Attilától, mint a központban lakók.",1],["A hunok eredetileg milyen nyelvet beszéltek.",1],["450 körül a Római Birodalom keleti és nyugati területeit külön árnyalat jelzi.",0]],
 tamp:"Olvasd el a jelmagyarázat első sorát (nagyítsd ki). Csak azt fogadd el, amit a térkép valóban mutat.",
 magy:"A jelmagyarázat szerint a hun terület árnyalatai elképzeléseket jelölnek. A térkép nem mond semmit a függés szorosságáról vagy a nyelvről. Ezek eldöntéséhez más források kellenének.",
 fun:"Egy nomád birodalom határait azért is nehéz megrajzolni, mert nem voltak a mai értelemben vett határai."}),
q("h14","nehez","Forrás + ismeret","egy","Régészeti lelet mint forrás: mit bizonyít","Egy diák ezt írja: „Ahol hun kori üstöt találtak, ott biztosan a hunok uralkodtak.” Melyik a legerősebb ellenérv?",{...USTOK,
 forrasSzoveg:"A régészek hun kori üstökről beszélnek. A tankönyv térképe szerint közép-európai lelőhelyeik sokszor a római határ közelében vannak.",forrasJel:OSSZ("9. évf. tankönyv, 51. o."),
 v:["Egy értékes tárgy kereskedelemmel, ajándékként vagy zsákmányként is eljuthatott egy helyre, ezért egymagában nem bizonyít uralmat.","A régészeti leletek semmire sem használhatók, történelmi következtetést kizárólag írott forrásokból szabad levonni.","Az üstök biztosan római műhelyben készült tárgyak, ezért a hunokhoz és koruk történetéhez semmi közük sincs.","A fémtárgyak nem maradhattak fenn ilyen hosszú ideig, ezért ezek az üstök csak sokkal későbbi korban készülhettek."],
 tamp:"Hányféleképpen kerülhet egy tárgy a lelőhelyére?",
 magy:"A lelet fontos forrás, de a tárgy vándorolhat, és nehéz néphez kötni. Ezért beszélnek a régészek „hun kori” és nem biztosan „hun” üstökről.",
 fun:"Az üstök rendeltetése is vitatott: szokás áldozati üstnek nevezni őket, de ezt nehéz bizonyítani."}),
q("h15","nehez","Gondolkodtató","egy","A hunok szerepe a Nyugatrómai Birodalom bukásában","Melyik magyarázat a legárnyaltabb arra, milyen szerepet játszottak a hunok a Nyugatrómai Birodalom bukásában?",{
 v:["A hunok elindították és gyorsították a germánok beáramlását egy már válságban lévő birodalomba; a fenyegetés megszűnte pedig a germán–római érdekközösséget is felbontotta.","A bukást egyedül Attila okozta, mert 476-ban a hun sereg elfoglalta Rómát, a lemondatott császár helyére pedig maga Attila ült a nyugati birodalom trónjára.","A hunoknak semmi szerepük nem volt, mivel a birodalom a 2. század óta változatlanul erős volt, és csak egy váratlan belső összeesküvés döntötte meg 476-ban.","A hunok megmentették a birodalmat, hiszen Attila halála után a germán királyok mind lemondtak, és visszaadták a provinciák irányítását a római császárnak."],
 tamp:"Figyelj az évszámokra: Attila 453-ban meghalt. Gondolj a belső válságra is!",
 magy:"A birodalom hanyatlásának több, egymást erősítő oka volt (gazdaság, éghajlat, járványok, belharcok). A népvándorlás egyszerre volt következmény és gyorsító tényező. A hun veszély megszűnésével a germán szövetségesek már kevésbé szorultak rá a császárra.",
 fun:"A „több ok egymást erősítette” típusú érvelés az érettségi esszékben többet ér, mint egyetlen ok megnevezése."})
]});
})();
