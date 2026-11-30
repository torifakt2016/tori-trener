/* 2.1 Az iszlám világ – 9. évf. tankönyv, 72–76. o. */
(()=>{
const OSSZ=s=>"Összefoglalás, nem szó szerinti idézet – "+s;
const EREDETI=s=>"Eredeti részlet – "+s;
const KITALALT="Gyakorlásra írt élethelyzet (nem történeti forrás)";
const kep=(f,alt,fel)=>({kep:"img/"+f+".jpg",kepAlt:alt,kepFelirat:fel});
const q=(id,szint,fajta,tipus,tudas,k,x)=>({id,szint,fajta,tipus,tudas,k,...x,...(x.forrasSzoveg&&fajta.startsWith("Forrás")?{forrasKell:true}:{})});
const TERKEP=kep("arab-hodit","Térkép az arab hódításokról: különböző árnyalatok jelölik a Mohamed haláláig, az első négy kalifa és az Omajjádok idején elfoglalt területeket; jelölve Mekka, Medina, Damaszkusz, Bagdad, Konstantinápoly és Poitiers.","Arab hódítás a 7–10. században (9. évf. tankönyv, 76. o.)");

MODULOK.push({id:"iszlam-a",tema:"2.1-iszlam",cim:"Mohamed tanításai és a Korán",forras:"9. évf. tankönyv, 72–75. o.",kerdesek:[
q("is01","alap","Lexika","egy","Mohamed fellépésének helye és ideje","Hol és mikor lépett fel Mohamed próféta?",{
 v:["a 7. század elején Mekkában","a 4. század elején Rómában","a 7. század végén Damaszkuszban","a 9. század elején Bagdadban"],
 tamp:"A muszlimok ebbe a városba zarándokolnak.",magy:"Mohamed a 7. század elején lépett fel Mekkában. Tanításaira hatottak az arab törzsi hagyományok és a kereskedelem során megismert zsidó és keresztény tanok.",fun:"Mohamedet hívei a próféták pecsétjének, Isten utolsó küldöttének tartják."}),
q("is02","alap","Forrás + ismeret","egy","Az iszlám egyistenhite","A Korán alábbi sora melyik keresztény tanítással áll közvetlenül szemben?",{
 forrasSzoveg:"„Nem szült és nem született”",forrasJel:EREDETI("Korán, 112. szúra (a 9. évf. tankönyvben közölt fordítás). A sor Allahról szól."),
 v:["Jézus Isten Fia","Isten a világ teremtője","lesz végítélet","léteznek angyalok"],
 tamp:"Három válasz olyasmi, amit a muszlimok is vallanak.",magy:"Az iszlám szigorú egyistenhit: Istennek nincs fia. Jézust prófétaként tisztelik, de istenségét nem fogadják el. A teremtésben, az angyalokban és a végítéletben a muszlimok is hisznek.",fun:"A Korán 114 fejezetből, vagyis szúrából áll."}),
q("is03","alap","Lexika","tobb","Az iszlám öt pillére","Melyek tartoznak az iszlám öt pillére közé? Több jó válasz is van!",{
 jo:["tanúságtétel Allahról és prófétájáról","a napi ötszöri ima","a kötelező alamizsna","a ramadáni böjt","a mekkai zarándoklat"],
 rossz:["a keresztség felvétele","a szombati pihenőnap megtartása"],
 tamp:"Pontosan ötöt kell megjelölnöd.",magy:"Hitvallás, ima, alamizsna, böjt és zarándoklat. A zarándoklat annak kötelező, aki megteheti, életében egyszer.",fun:"A ramadán az iszlám holdév kilencedik hónapja, ezért a mi naptárunkhoz képest évről évre korábbra kerül."}),
q("is04","alap","Lexika","beir","Korán","Mi az iszlám vallás szent könyvének neve?",{
 valasz:["korán","a korán","quran","kurán"],minta:"Korán",
 tamp:"K betűvel kezdődik.",magy:"A muszlimok hite szerint a Korán Allah kinyilatkoztatásait tartalmazza. Egységes, hivatalos szövege a 7. század közepén, Oszmán kalifa idején született meg.",fun:"A muszlimok szerint a Korán lefordíthatatlan: a fordítás csak értelmezés."}),
q("is05","alap","Lexika","par","Iszlám fogalmak","Párosítsd a fogalmat a jelentésével!",{
 parok:[["muszlim","az iszlám vallás híve"],["kalifa","Mohamed utóda, a közösség vezetője"],["mecset","az istentisztelet helyszíne"],["minaret","torony, ahonnan imára hívnak"],["szúra","a Korán fejezete"]],
 tamp:"Az imára hívó müezzin egy toronyban áll.",magy:"A kalifa kerettantervi fogalom: a muszlim közösség világi és vallási vezetője volt.",fun:"A „mecset” szó a meghajlást jelentő kifejezésből ered."}),
q("is06","alap","Lexika","beir","A hidzsra éve (622)","Melyik évben költözött Mohamed Mekkából Medinába (ez a muszlim időszámítás kezdete)?",{
 valasz:["622"],minta:"622",szam:true,
 tamp:"A 7. század első negyede.",magy:"622: a hidzsra. A gazdag mekkai kereskedők elűzték Mohamedet; Medinában sikeres volt, majd 630-ban elfoglalta Mekkát.",fun:"A muszlim időszámítás holdévekkel számol, ezért nem elég 622-t kivonni egy mai évszámból."}),
q("is07","alap","Forrás + ismeret","egy","A kinyilatkoztatás","Mit nevez meg a hagyomány szerint ez a korai Korán-részlet?",{
 forrasSzoveg:"„Hirdess, Urad nevében, aki teremtett!”",forrasJel:EREDETI("Korán, 96. szúra. A hagyomány szerint Mohamed első kinyilatkoztatása."),
 v:["Mohamed prófétai küldetésének kezdetét","a mekkai zarándoklat pontos rendjét","a kalifa megválasztásának módját","az Arab Birodalom tartományi beosztását"],
 tamp:"Mire szólítja fel a mondat a megszólítottat?",magy:"A felszólítás a hirdetésre a prófétai küldetés kezdete. A muszlimok hite szerint Gábriel angyal közvetítette a kinyilatkoztatást.",fun:"Gábriel angyal a Bibliában is hírhozó: ő jelenti be Máriának Jézus születését."}),
q("is08","alap","Gondolkodtató","csoport","A három egyistenhívő vallás közös és sajátos vonásai","Sorold be!",{
 csoportok:["mindháromra igaz","csak az iszlámra"],
 elemek:[["Egyetlen Istenben hisz.",0],["Mohamedet tartja Isten utolsó küldöttének.",1],["Ábrahámot jelentős alakként tiszteli.",0],["Szent könyve a Korán.",1],["Prófétákon keresztül közölt üzenetben hisz.",0]],
 tamp:"A harmadik a zsidó, a másik a keresztény vallás.",magy:"A zsidó, a keresztény és az iszlám vallást együtt ábrahámi vallásoknak is nevezik. A monoteista vallások összehasonlítása gyakori feladat.",fun:"A muszlim hagyomány az arabokat Ábrahám fiától, Izmaeltől származtatja."}),
q("is09","plusz","Lexika","egy","Dzsihád","Mit jelentett a tankönyv szerint a dzsihád előírása a korai iszlámban?",{e:true,
 v:["a hit terjesztését","a ramadáni böjtöt","a zarándoklat teljesítését","a kötelező alamizsnát"],
 tamp:"A hódításokkal is összefüggött.",magy:"A tankönyv a dzsihádot a hit terjesztésének előírásaként határozza meg. A szó jelentése tágabb (erőfeszítés Allah útján): nem csak fegyveres harcot jelenthet.",fun:"A hétköznapi szóhasználatban a dzsihádot sokszor leszűkítik a „szent háborúra”."}),
q("is10","plusz","Forrás + ismeret","egy","A Korán a harc korlátairól","Milyen harcról szól a részlet?",{
 forrasSzoveg:"„ne támadjatok rájuk, Allah nem szereti a bántalmazókat”",forrasJel:EREDETI("Korán, 2. szúra. Közvetlenül előtte: azok ellen kell harcolni, akik a hívők ellen harcolnak."),
 v:["a támadókkal szembeni, korlátok közé szorított harcról","bármely idegen nép bármikor indítható, korlátlan megtámadásáról","a kalifa személye elleni, törvényesnek tartott lázadásról","a fegyverviselés minden körülmények közötti, teljes tilalmáról"],
 tamp:"Olvasd el a forrás címkéjét is: ki ellen szabad harcolni?",magy:"A részlet a harcot a támadókkal szemben engedi, és a támadást tiltja. A kommentár szerint a mekkaiakkal való konfliktushoz kapcsolódik. Egyetlen idézetből nem lehet az egész történelmi gyakorlatra következtetni.",fun:"A szövegkörnyezet vizsgálata minden vallási és politikai forrásnál a forráselemzés alapja."}),
q("is11","plusz","Lexika","csoport","Szunniták és síiták","Melyik irányzatra jellemző?",{
 csoportok:["szunniták","síiták"],
 elemek:[["Ők alkotják a muszlimok többségét.",0],["Csak Alit és utódait fogadják el vezetőnek.",1],["Elfogadják a közösség választott kalifáit.",0],["Nevük Ali pártjára utal.",1]],
 tamp:"Ali a negyedik kalifa volt.",magy:"A negyedik kalifa, Ali meggyilkolása után szakadt két ágra az iszlám. A síiták is elfogadják a szunnát, de csak Ali rokonságához kapcsolódó hagyományozókkal.",fun:"A síiták között ma is fontos szerepe van a vallási vezetőknek, az imámoknak."}),
q("is12","plusz","Gondolkodtató","egy","Az arab kultúra közvetítő szerepe","Miért nevezik az arab kultúrát közvetítőnek?",{
 v:["Zsidó, antik, perzsa és keresztény ismereteket vett át, fejlesztett tovább és adott át Európának is.","Az arab tudósok minden idegen művet elutasítottak, és csak saját törzsi hagyományaikat adták tovább.","A muszlim államok megtiltották a kereskedelmet, így az ismeretek csak a követeken keresztül terjedtek.","Az arabok az európai egyetemeken tanulták a tudományt, majd azt változtatás nélkül hazavitték."],
 tamp:"Honnan hova jutottak az ismeretek?",magy:"Arab közvetítéssel jutott Európába sok orvosi, matematikai ismeret, és ókori görög filozófusok, például Arisztotelész műveinek ismerete is.",fun:"Az „arab számok” indiai eredetűek, de Európa arab közvetítéssel ismerte meg őket."}),
q("is13","nehez","Forrás + ismeret","csoport","Egy 20. századi egyházi forrás a keresztény és iszlám hit viszonyáról","A forrás szerint mi közös, és mi a különbség?",{
 forrasSzoveg:["„Jézus istenségét ugyan nem ismerik el, de prófétaként tisztelik”","A nyilatkozat szerint a muszlimok az egy, teremtő Istent imádják, várják az ítélet napját és a feltámadást, becsülik Máriát, és imával, alamizsnával, böjttel tisztelik Istent."],forrasJel:[EREDETI("a II. vatikáni zsinat Nostra aetate nyilatkozata, 1965"),OSSZ("ugyanaz a nyilatkozat")],
 csoportok:["közös vonásként szerepel","különbségként szerepel"],
 elemek:[["a végítéletbe vetett hit",0],["Jézus istenségének megítélése",1],["a teremtő egy Istenbe vetett hit",0],["az ima, az alamizsna és a böjt értéke",0]],
 tamp:"Egyetlen elemnél szerepel a „nem ismerik el”.",magy:"A nyilatkozat a közös elemeket hangsúlyozza, de megnevezi a döntő különbséget is. A szerző nézőpontja: a katolikus egyház a párbeszéd szándékával ír.",fun:"A Nostra aetate címe latinul azt jelenti: korunkban."}),
q("is14","nehez","Gondolkodtató","egy","Vallás és politikai egység","Miért segíthette az iszlám az arab törzsek egyesítését?",{
 v:["A törzsi kötelékek fölé közös hitet, szabályokat és közös vezetőt állított, ami tompította a belső viszályokat.","Minden törzsnek külön istent és külön szent könyvet adott, így egyik sem szólhatott bele a másik ügyeibe.","Megtiltotta a hódítást és a kereskedelmet, ezért a törzseknek nem maradt miben versengeniük egymással.","Az egyes törzsek vezetőit egyenrangú kalifává tette, akik egymástól függetlenül kormányozták népüket."],
 tamp:"Mi lehet erősebb a vérségi köteléknél?",magy:"A közös hit és a közösség szabályai a törzsek fölötti összetartozást teremtettek. A sikeres hódítások tovább erősítették az egységet.",fun:"A kalifa egy személyben volt vallási és világi vezető."}),
q("is15","nehez","Helyzet + ismeret","egy","A „könyv népei” helyzete","Melyik leírás illik a meghódított terület keresztény vagy zsidó lakójára a tankönyv szerint?",{
 forrasSzoveg:"Egy család a meghódított városban él, és meg akarja tartani saját vallását.",forrasJel:KITALALT,
 v:["Megtarthatja, de külön adót (fej- és földadót) fizet, és mentesül a katonai szolgálat alól.","Nem tarthatja meg: azonnal fel kell vennie az iszlámot, különben minden vagyonát elveszíti.","Megtarthatja, és ugyanazt az egyetlen kötelezettséget teljesíti, a muszlim alamizsnát.","Megtarthatja, de cserébe a kalifa seregének élén kell teljesítenie katonai szolgálatot."],
 tamp:"A muszlim hívő alamizsnát ad. Mit fizet a nem muszlim?",magy:"A zsidók és a keresztények adó fejében védelmet élveztek. Ez nem jelentett teljes egyenjogúságot.",fun:"A Korán a zsidókat és a keresztényeket a könyv népeinek tekinti."})
]});

MODULOK.push({id:"iszlam-b",tema:"2.1-iszlam",cim:"Az arab hódítás és feltartóztatása",forras:"9. évf. tankönyv, 74–76. o.",kerdesek:[
q("ih01","alap","Térkép + ismeret","egy","Az arab hódítás kiindulópontja","Honnan indult az arab hódítás?",{...TERKEP,
 v:["az Arab-félszigetről","a Pireneusi-félszigetről","az Anatóliai-félszigetről","a Balkán-félszigetről"],
 tamp:"Keresd Mekkát és Medinát!",magy:"A hódítás az Arab-félszigetről indult; Mohamed haláláig (632) a félsziget nyugati része került a muszlimok uralma alá, majd a kalifák idején a terjeszkedés messze túllépett rajta.",fun:"Mekka a karavánkereskedelemből gazdagodott meg."}),
q("ih02","alap","Térkép + ismeret","tobb","Az arab hódítás irányai és területei","Mely területekre terjedt ki az Arab Birodalom a térkép és ismereteid alapján? Több jó válasz is van!",{...TERKEP,
 jo:["Egyiptom és Észak-Afrika","Perzsia","a Pireneusi-félsziget nagy része"],
 rossz:["Konstantinápoly városa","a Frank Királyság egész területe"],
 tamp:"Nézd meg, hol keresztezett kardok jelzik a megállított támadást.",magy:"Az Omajjádok idején a birodalom az Industól Hispániáig terjedt. Konstantinápolyt az arabok nem tudták elfoglalni, a frankok pedig Poitiers-nél megállították őket.",fun:"Gibraltár neve Tarik hadvezér sziklájára utal."}),
q("ih03","alap","Lexika","beir","A poitiers-i csata éve (732)","Melyik évben állították meg a frankok az arabokat Poitiers-nél?",{
 valasz:["732"],minta:"732",szam:true,
 tamp:"110 évvel a hidzsra után.",magy:"732-ben Martell Károly frank serege Poitiers-nél megállította az arab előrenyomulást.",fun:"Martell Károly unokája volt Nagy Károly."}),
q("ih04","alap","Lexika","egy","A frank győztes: Martell Károly","Ki vezette a frankokat a poitiers-i csatában?",{
 v:["Martell Károly","Nagy Károly","I. Ottó","Justinianus"],
 tamp:"Nem a későbbi császár, hanem a nagyapja.",magy:"Martell Károly vezette a frankokat. Nagy Károly az unokája volt.",fun:"A „Martell” melléknév jelentése: pöröly, kalapács."}),
q("ih05","alap","Lexika","egy","Az arab hódítás feltartóztatása keleten","Melyik állam állította meg az arabok előrenyomulását Európa délkeleti kapujában?",{
 v:["a Bizánci Birodalom","a Német-római Császárság","a Hun Birodalom","a Nyugatrómai Birodalom"],
 tamp:"Fővárosa Konstantinápoly.",magy:"Bizánc megvédte Konstantinápolyt; a követelmény két helyszíne: Poitiers és Bizánc.",fun:"Az arabok kétszer is sikertelenül ostromolták Konstantinápolyt."}),
q("ih06","alap","Lexika","sorrend","Az arab terjeszkedés eseményeinek időrendje","Rakd időrendbe!",{
 elemek:["Mohamed Medinába költözik.","Mohamed elfoglalja Mekkát.","Mohamed meghal.","Arab sereg lép Hispánia földjére.","A frankok győznek Poitiers-nél."],
 tamp:"622, 630, 632, 711, 732.",magy:"622 → 630 → 632 → 711 → 732. Mohamed halála után száz évvel az arab seregek már a Frank Királyságban jártak.",fun:"Mohamed halála és Poitiers között pontosan száz év telt el."}),
q("ih07","alap","Lexika","egy","Vallás és állam egysége a kalifátusban","Ki volt az Arab Birodalom feje?",{
 v:["a kalifa, aki vallási és világi vezető is volt","az emír, aki csak a mecsetek ügyeit intézte","a müezzin, akit a hadsereg választott meg","a pápa, aki a muszlim tartományokat is irányította"],
 tamp:"Mohamed utóda.",magy:"A kalifa egy személyben irányította a közösség vallási és világi ügyeit. A tartományok élén emírek álltak.",fun:"A kalifátus központja előbb Damaszkusz, később Bagdad volt."}),
q("ih08","alap","Gondolkodtató","tobb","Az arab hódítás sikerének tényezői","Mi segíthette az arab hódítás sikerét? Több jó válasz is van!",{
 jo:["a törzseket egyesítő új vallás","a hit terjesztésének előírása","a hadjáratokkal járó zsákmányszerzés lehetősége"],
 rossz:["az, hogy Mohamed személyesen vezette a hispániai hadjáratot","az, hogy a zsidókat és keresztényeket kivétel nélkül kiűzték"],
 tamp:"A két rossz válasz tényszerűen sem igaz.",magy:"Vallási lelkesedés, törzsi egység és anyagi érdek együtt hatott. Mohamed 632-ben meghalt, Hispániába csak 711-ben jutottak el.",fun:"A tankönyv szerint az első hadjáratok még inkább zsákmányszerző jellegűek voltak."}),
q("ih09","plusz","Lexika","csoport","A kalifátus igazgatása","Kire vagy mire igaz?",{
 csoportok:["kalifa","emír","saría"],
 elemek:[["A muszlim közösség legfőbb vezetője.",0],["Egy tartomány polgári és katonai irányítója.",1],["A muszlim államok életét meghatározó vallásjog.",2],["Idővel sok helyen csak névleg ismerte el a központot.",1]],
 tamp:"Kettő személy, egy jogrend.",magy:"Az emírek önállósodása gyengítette a központi hatalmat. A saría fő forrása a Korán és a Prófétához kötődő hagyomány.",fun:"A kalifa a kincstár földjeiből szolgálati birtokokat osztott."}),
q("ih10","plusz","Térkép + ismeret","sorrend","A hódítás szakaszai a térkép jelmagyarázata alapján","Rakd sorba, melyik terület melyik szakaszban került arab uralom alá, a legkorábbival kezdve!",{...TERKEP,
 elemek:["Medina környéke","Egyiptom","Hispánia"],
 tamp:"A jelmagyarázat három szakaszt különít el 750-ig.",magy:"Medina vidéke Mohamed életében, Egyiptom az első négy kalifa idején, Hispánia az Omajjádok alatt (711-től) került arab uralom alá.",fun:"Egyiptom elfoglalásával a Római Birodalom egykori fontos gabonaellátója került arab kézre."}),
q("ih11","plusz","Gondolkodtató","egy","A Földközi-tenger szerepének átalakulása","Hogyan változott a Földközi-tenger térsége az arab hódítással a Római Birodalom korához képest?",{
 v:["Egy birodalom belső tengeréből eltérő hatalmak és civilizációk határvidéke lett.","Ettől kezdve a teljes partvidéke a frank uralkodó egységes irányítása alá tartozott.","Minden hajózás és kereskedelem végleg megszűnt rajta egészen az újkorig.","A partjain mindenütt a latin nyelv és a nyugati kereszténység vált egyeduralkodóvá."],
 tamp:"A rómaiak „a mi tengerünknek” hívták.",magy:"A római egység helyén a latin nyugat, Bizánc és az iszlám világ osztozott a térségen. A kapcsolatok azonban nem szűntek meg: a kereskedelem később fellendült.",fun:"A rómaiak a Földközi-tengert így nevezték: mare nostrum."}),
q("ih12","plusz","Helyzet + ismeret","egy","Jeruzsálem mint három vallás szent helye","Melyik városról beszélnek?",{
 forrasSzoveg:["Egy zsidó zarándok a lerombolt Templom helyét keresi fel.","Egy keresztény Jézus keresztre feszítésének városába indul.","Egy muszlim a Sziklamecsethez látogat."],forrasJel:[KITALALT,KITALALT,KITALALT],
 v:["Jeruzsálemről","Mekkáról","Rómáról","Konstantinápolyról"],
 tamp:"Mindhárom vallás szent városa.",magy:"Jeruzsálem mindhárom monoteista vallásnak szent. A muszlimok hite szerint a Templom-hegy sziklájáról szállt a Próféta a mennybe.",fun:"Az arabok Jeruzsálemet már az első kalifák idején elfoglalták."}),
q("ih13","nehez","Térkép + ismeret","tobb","Következtetés a hódítás térképéről","Mely megállapítások igazolhatók a térképpel? Több jó válasz is van!",{...TERKEP,
 jo:["A hódítás nyugati és keleti irányban is haladt.","A 600 körüli keletrómai területek egy része arab uralom alá került.","Konstantinápolynál a térkép arab ostromokat is jelöl."],
 rossz:["A térkép bizonyítja, hogy a meghódítottak mind azonnal muszlimok lettek.","A térkép megmutatja, hány katonával harcoltak az egyes csatákban."],
 tamp:"Mit tud ábrázolni egy ilyen térkép, és mit nem? Három jó válasz van.",magy:"A térkép a területek, határok és helyszínek forrása. A lakosság hitéről és a seregek létszámáról nem mond semmit.",fun:"Érettségin az „igazolható a forrással” típusú kérdésnél a saját tudásod nem helyettesíti a forrást."}),
q("ih14","nehez","Gondolkodtató","egy","A poitiers-i csata jelentőségének óvatos megítélése","Melyik a legmegalapozottabb értékelés a poitiers-i csatáról?",{
 v:["Fontos állomás volt a nyugati arab terjeszkedés megállításában, de önmagában nem vetett véget a muszlim jelenlétnek Európában.","A csata után az arabok Európa egész területéről, így Hispániából is azonnal és végleg kivonultak Afrikába.","A csatának semmi jelentősége nem volt, hiszen a frankok vereséget szenvedtek, és az arabok elfoglalták Párizst.","A csata zárta le a keleti hadjáratokat is, ezért az arabok később sem küzdöttek a Bizánci Birodalom ellen."],
 tamp:"Gondolj arra, meddig voltak muszlim államok Hispániában.",magy:"Hispániában évszázadokig fennmaradt a muszlim uralom: az utolsó muszlim állam 1492-ben bukott el. Keleten Bizánc küzdelme folytatódott.",fun:"1492 a középkor hagyományos záró évszáma is a kerettantervben."}),
q("ih15","nehez","Gondolkodtató","sorrend","Ok-okozati lánc: az iszlám és a birodalomépítés","Rakd logikus ok-okozati láncba!",{
 elemek:["Mohamed tanítása közös hitet ad az arab törzseknek.","Az egyesített törzsek erői kifelé fordulhatnak.","A sikeres hadjáratokkal nagy területek kerülnek arab uralom alá.","A meghódított területek tartós igazgatást és államszervezetet igényelnek."],
 tamp:"Hit → egység → hódítás → kormányzás.",magy:"A zsákmányszerző hadjáratokat idővel államépítés követte: tartományok, emírek, adók.",fun:"Az arab uralom alatt az arab a közigazgatás és a tudomány közös nyelvévé vált nagy területeken."})
]});
})();
