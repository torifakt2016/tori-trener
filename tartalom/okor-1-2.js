/* 1.2 Ókori civilizációk öröksége: építészet, pénz, írások, filozófia, római jog.
   Az e nélküli kérdések a középszintesek eredményébe is beszámítanak. */
(()=>{
const OSSZ=s=>"Összefoglalás, nem szó szerinti idézet – "+s;
const EREDETI=s=>"Eredeti részlet – "+s;
const KITALALT="Gyakorlásra írt élethelyzet (nem történeti forrás)";
const kep=(f,alt,fel)=>({kep:"img/"+f+".jpg",kepAlt:alt,kepFelirat:fel});
const PARTH=kep("parthenon","Egy oszlopsorokkal körülvett, háromszög alakú oromzatú görög templom makettje","Az athéni Parthenón makettje (9. évf. tankönyv, 18. o.)");
const EPID=kep("epidaurosz","Domboldalba épített, félkör alakú lépcsőzetes nézőterű ókori színház","A római korban átépített epidauroszi színház (9. évf. tankönyv, 18. o.)");
const COLOS=kep("colosseum","Hatalmas, több szintes ovális aréna romjai belülről","Egy híres római építmény romjai belülről (9. évf. tankönyv, 25. o.)");
const SEGOVIA=kep("segovia","Magas, egymás fölötti kőívekből álló hosszú építmény egy város fölött","Római építmény Segoviában, a mai Spanyolországban (9. évf. tankönyv, 25. o.)");
const ERME=kep("lud-erme","Szabálytalan alakú ókori érme két oldala, az egyiken oroszlánfej","Lüd pénzérme a Kr. e. 6. századból (9. évf. tankönyv, 15. o.)");
const FUNKCIO=kep("penz-funkcio","Három egyszerű rajz érmékkel: csereáru, mérőléc melletti alak, valamint épületek érmékkel","A pénz három legfontosabb funkciója (9. évf. tankönyv, 15. o.)");
const q=(id,szint,fajta,tipus,tudas,k,x)=>({id,szint,fajta,tipus,tudas,k,...x,...(x.forrasSzoveg&&fajta.startsWith("Forrás")?{forrasKell:true}:{})});

/* ===== Építészet ===== */
MODULOK.push({id:"epiteszet-a",tema:"1.2-epiteszet",cim:"Görög és római építészet",forras:"9. évf. tankönyv, 18. és 24–26. o.",kerdesek:[
q("ep01","alap","Lexika","egy","Az akropolisz","Mi volt az akropolisz a görög poliszban?",{
 v:["magaslatra épített, megerősített fellegvár a városvédő istenség templomával","a gyűlések és a kereskedelem helyszíne, a város nyüzsgő piactere","Dionüszosz kultuszához kapcsolódó, domboldalba épített szabadtéri színház","a város szélén álló, a sportolók felkészülését szolgáló tornacsarnok"],
 tamp:"A görög szó első fele „magasat, csúcsot” jelent.",magy:"Az akropolisz a magaslatra épített, erődített fellegvár volt, itt állt a városvédő istenség temploma. A piactér neve agora.",fun:"Athénban az Akropoliszon áll a Parthenón, Athéné temploma."}),
q("ep02","alap","Kép + ismeret","tobb","A görög templom jellegzetes elemei","Mely elemek figyelhetők meg vagy jellemzők a képen látható görög templomtípuson? Több jó válasz is van!",{...PARTH,
 jo:["oszlopsor veszi körül","háromszög alakú oromzat (timpanon)","domborműsorral (frízzel) díszíthették"],
 rossz:["hatalmas, betonból öntött kupola fedi","egymás fölötti boltívsorok tartják"],
 tamp:"Három jó válasz van. A kupola és a boltív egy másik nép építészetéhez köthető.",magy:"A görög templomot oszlopok vették körül, díszei a timpanon és a fríz. A kupola és a boltívek tömeges alkalmazása a rómaiakra jellemző.",fun:"A Parthenón neve a szűz (parthenosz) Athénére utal."}),
q("ep03","alap","Lexika","par","Görög építészeti fogalmak","Párosítsd a fogalmat a jelentésével!",{
 parok:[["agora","piactér, a gyűlések és a kereskedelem helye"],["timpanon","háromszög alakú oromzat"],["fríz","domborműsor az épületen"],["dór, ión, korinthoszi","oszloptípusok"]],
 tamp:"Az agorán „gyülekeztek”.",magy:"Ezek a fogalmak képleírásnál és esszében is hasznosak.",fun:"A korinthoszi oszlop fejezetét levéldíszek borítják."}),
q("ep04","alap","Gondolkodtató","egy","Miért volt kicsi a görög templom belső tere","Miért volt viszonylag kicsi a görög templomok belső tere?",{
 v:["Nem volt feladatuk, hogy a hívők tömegét befogadják.","A görögök nem tudtak oszlopokkal nagyobb épületet emelni.","A törvény csak a türannoszoknak engedett nagy épületet.","A templomok elsősorban raktárnak és lakóháznak épültek."],
 tamp:"Mire szolgált a templom: összejövetelre vagy valami másra?",magy:"A templom elsősorban az istenség háza volt, a hívők befogadása nem tartozott a feladatai közé. Ebben lényegesen eltér a római Pantheontól és a későbbi keresztény templomoktól.",fun:"Az áldozati oltár gyakran a templomon kívül, a szabad ég alatt állt."}),
q("ep05","alap","Kép + ismeret","egy","A görög színház","Mi jellemzi a képen látható görög eredetű épülettípust?",{...EPID,
 v:["A nézőtér a domboldalra simul, és minden helyről jól lehetett látni és hallani.","Zárt, kupolás csarnok, amelyben a bíróság és a kereskedők működtek.","Ovális küzdőtér, amelyet minden oldalról nézőtér vesz körül, gladiátorok számára.","Hosszú, keskeny versenypálya, amelyet kocsiversenyek céljára alakítottak ki."],
 tamp:"Figyeld a nézőtér alakját: körbeér-e teljesen?",magy:"A görög színház Dionüszosz kultuszához kapcsolódott, a félkörívet meghaladó nézőtér a természetes domboldalt használta ki. Az amfiteátrum ezzel szemben teljesen körbezárja a küzdőteret.",fun:"Az amfiteátrum szó nagyjából „mindkét oldali színházat” jelent."}),
q("ep06","alap","Lexika","tobb","Római építészeti újítások és anyagok","Mely megoldások jellemzik a római építészetet? Több jó válasz is van!",{
 jo:["a boltív alkalmazása","a nagy tereket lefedő kupola","a beton használata","a tégla és a habarcs"],
 rossz:["a lépcsős piramis","a mázas téglákból épült zikkurat"],
 tamp:"Négy jó válasz van. A két rossz az ókori Kelethez tartozik.",magy:"A rómaiak boltíveket és kupolákat építettek, betont, téglát és habarcsot használtak. A piramis egyiptomi, a zikkurat mezopotámiai.",fun:"A „via strata” (burkolt út) kifejezésből ered a német Strasse és az angol street."}),
q("ep07","alap","Kép + ismeret","egy","A római vízvezeték működése","Mi mozgatta a vizet a képen látható építmény tetején futó vezetékben?",{...SEGOVIA,
 v:["a gravitáció: a vezeték enyhén lejtett","rabszolgák által hajtott szivattyúk","a szél erejével működő kerekek","gőzzel hajtott vízemelő szerkezet"],
 tamp:"Nem kellett hozzá gép.",magy:"A vízvezetékek pusztán a gravitáció kihasználásával látták el vízzel a városokat. Az ívsor azt szolgálta, hogy a völgy fölött is egyenletes maradjon a lejtés.",fun:"A városi közkutak vizéhez a bérházakban élő szegények is ingyen hozzájuthattak."}),
q("ep08","alap","Lexika","egy","Az amfiteátrum rendeltetése","Mire szolgált a rómaiaknál az amfiteátrum?",{
 v:["gladiátorviadalok és látványosságok helyszíne volt","a senatus ülésezett benne a törvényjavaslatokról","a polgárok itt fürödtek, sportoltak és olvastak","a császárok győzelmét hirdető diadalkapu volt"],
 tamp:"Ovális küzdőtér, körben lelátó.",magy:"Az amfiteátrum a gladiátorviadalok helye volt. Pannoniában Aquincumban is állt amfiteátrum.",fun:"A küzdőteret homokkal szórták fel; a latin „arena” eredetileg homokot jelent."}),
q("ep09","plusz","Kép + ismeret","egy","A Colosseum azonosítása","Nevezd meg a képen látható épületet! Nevét a közelében állt hatalmas szoborról (Colossus) kapta.",{...COLOS,e:true,
 v:["Colosseum","Circus Maximus","Pantheon","Forum Romanum"],
 tamp:"A név a kérdésben szereplő latin szóhoz hasonlít.",magy:"A Colosseum amfiteátrum, közel ötvenezer néző számára. Gyorsan kiüríthető volt, és ponyvarendszer árnyékolta.",fun:"A nézők jegyei meghatározták, melyik szektorban ülhetnek."}),
q("ep10","plusz","Lexika","par","Róma híres épületei és terei","Párosítsd a helyszínt a leírásával!",{e:true,
 parok:[["Forum Romanum","a politikai élet központja, itt állt a senatus épülete"],["Circus Maximus","hatalmas kocsiversenypálya"],["Colosseum","gladiátorviadalok amfiteátruma"],["bazilika","eredetileg kereskedő- és bíráskodási csarnok"]],
 tamp:"A bazilika szót később a keresztények is átvették.",magy:"Ez a négy az emelt szintű lexika része. A bazilika a 4. századtól egyes keresztény templomok neve is lett.",fun:"A Circus Maximus lelátóin a tankönyv szerint akár több százezer néző is elfért."}),
q("ep11","plusz","Gondolkodtató","csoport","Görög vagy római építészet","Sorold be a jellemzőket!",{
 csoportok:["inkább görög","inkább római"],
 elemek:[["a hívők befogadására nem szánt, oszlopsorral övezett templom",0],["kupolával fedett, tágas belső terű templom",1],["a természetes domboldalra támaszkodó színház",0],["több száz kilométeres vízvezetékrendszer",1],["háromezer vendéget is befogadó fürdőkomplexum",1]],
 tamp:"A rómaiak a mérnöki megoldásokban és a tömegeknek szánt épületekben jeleskedtek.",magy:"A görög építészet fő műfaja a templom és a színház, a római a boltív és a beton segítségével hatalmas középületeket és infrastruktúrát hozott létre.",fun:"A rómaiak sokat átvettek a görögöktől, például az oszlopformákat."}),
q("ep12","plusz","Forrás + ismeret","egy","A piramisépítés és az egyiptomi állam","A forrás Egyiptomról szól. Melyik következtetés a legmegalapozottabb a forrás és ismereteid alapján?",{
 forrasSzoveg:"„minden egyiptomit arra kényszerített, hogy az ő számára dolgozzék”",forrasJel:EREDETI("Hérodotosz, Kr. e. 5. század, Kheopsz fáraóról. A történetíró nagyjából két évezreddel a piramis építése után élt."),
 v:["A hatalmas építkezés erős, szervezett államot feltételez, de a részleteket a késői szerző miatt óvatosan kell kezelni.","A szerző szemtanúként figyelte az építkezést, ezért minden adata pontosnak és ellenőrzöttnek tekinthető.","A forrás bizonyítja, hogy a piramist kizárólag külföldről hozott rabszolgák építették fel húsz év alatt.","Mivel a szerző jóval később élt, a beszámolójából semmilyen történelmi következtetést nem szabad levonni."],
 tamp:"Vedd figyelembe az időbeli távolságot, de ne dobd ki a forrást!",magy:"Egy késői forrás lehet hasznos, de nem szemtanúi beszámoló. A tankönyv szerint a Kheopsz-piramist közrendű szabadok munkaerejével építették.",fun:"A gízai Kheopsz-piramis a tankönyv szerint mintegy 2,5 millió kőtömbből áll."}),
q("ep13","nehez","Gondolkodtató","egy","Építészet és társadalmi igény összefüggése","Miért lehetett a Pantheon belső tere sokkal nagyobb szerepű, mint egy görög templomé?",{
 v:["Kupolája és a beton lehetővé tette a nagy, alátámasztás nélküli teret, amely már a hívőket is befogadta.","A görög templomokban tilos volt oszlopot állítani, ezért ott nem lehetett nagy belső teret kialakítani.","A Pantheon eredetileg gladiátorviadalokra készült, ezért kellett hozzá a hatalmas, ovális küzdőtér.","A rómaiak minden templomot piacnak is használtak, ezért az istenek szobrai a szabadban álltak."],
 tamp:"Két dolog kell: a technikai lehetőség és a más rendeltetés.",magy:"A kupola római újítás volt, anyagához betont is használtak. A Pantheon a korábbi templomokkal ellentétben befogadta a híveket: a technika és a rendeltetés együtt változott.",fun:"A Pantheon neve „minden istenek” templomára utal."}),
q("ep14","nehez","Kép + ismeret","csoport","Építmények azonosítása funkció szerint","Egy kiselőadásban városi igényekhez keresel példát. Melyik építmény melyik igényt szolgálta?",{
 csoportok:["közellátás és közlekedés","szórakoztatás","politika és közélet"],
 elemek:[["vízvezeték",0],["köves burkolatú út",0],["amfiteátrum",1],["görög színház",1],["agora",2],["a senatus épülete",2]],
 tamp:"Az agorán a kereskedelem mellett gyűléseket is tartottak.",magy:"Az ókori város középületei különböző közösségi igényekre válaszoltak. A görög színház vallási ünnepekhez is kapcsolódott, az agora pedig piac is volt: egy épületnek több szerepe lehet.",fun:"A „fórum” szó ma is a nyilvános vita helyét jelenti."}),
q("ep15","nehez","Forrás + ismeret","egy","A római építészet mint a romanizáció bizonyítéka","Mit bizonyít együtt a kép és az alábbi adat?",{...SEGOVIA,
 forrasSzoveg:"Aquincumban amfiteátrum, padlófűtéses villák és fürdők maradványai kerültek elő.",forrasJel:OSSZ("9. évf. tankönyv, 27. o."),
 v:["A római életmód és műszaki tudás a birodalom Itáliától távoli provinciáiban is megjelent.","Aquincumot és Segoviát ugyanaz a császár alapította ugyanabban az évben.","A provinciák lakói a római hódítás előtt is ugyanilyen épületekben éltek.","A birodalom minden provinciájában pontosan ugyanakkora, teljesen egyforma alakú középületek álltak."],
 tamp:"Két, egymástól nagyon távoli helyszín. Mi köti össze őket?",magy:"A romanizáció a római kultúra és életmód elterjedése a provinciákban. A leletek ezt mutatják, de alapítási évről vagy teljes egyformaságról nem árulnak el semmit.",fun:"A segoviai vízvezeték kőtömbjeit nagyrészt kötőanyag nélkül illesztették össze."})
]});

/* ===== Pénz ===== */
MODULOK.push({id:"penz-a",tema:"1.2-penz",cim:"A pénz megjelenése és szerepe",forras:"9. évf. tankönyv, 15. o.",kerdesek:[
q("pz01","alap","Gondolkodtató","egy","A pénz megjelenésének feltétele: a munkamegosztás","Mi tette szükségessé a pénz megjelenését?",{
 v:["a munkamegosztás a foglalkozások és a különböző adottságú vidékek között","az, hogy minden család mindent maga állított elő, amire szüksége volt","a nemesfémbányák bezárása, amely miatt új fizetőeszköz kellett","az írás elfelejtése, amely miatt az adósságokat nem lehetett feljegyezni"],
 tamp:"Mikor kell egyáltalán cserélni?",magy:"Ahol munkamegosztás alakul ki (pl. földművesek és kézművesek, völgy és hegyvidék között), ott cserélni kell, és a cserét a pénz könnyíti meg.",fun:"Ha mindenki mindent maga termelne meg, alig lenne szükség pénzre."}),
q("pz02","alap","Lexika","sorrend","A pénz formáinak kialakulása","Rakd sorrendbe a fejlődés lépéseit!",{
 elemek:["Árut cserélnek közvetlenül másik árura.","Egy fontos termék (pl. gabona, szarvasmarha) lesz az elszámolás eszköze.","Tartós, osztható nemesfém tölti be a pénz szerepét.","Uralkodói pecséttel hitelesített érméket vernek."],
 tamp:"A legfejlettebb forma a hitelesített érme.",magy:"Cserekereskedelem → árupénz → nemesfém → vert pénz. A valóságban ezek sokáig egymás mellett is éltek.",fun:"A latin „pecunia” (pénz) szó a „pecus” (jószág) szóval rokon."}),
q("pz03","alap","Kép + ismeret","par","A pénz három fő funkciója","Párosítsd a példát a pénz funkciójával!",{...FUNKCIO,
 parok:[["Egy kézműves érmékért adja el a korsót, majd gabonát vesz rajtuk.","csereeszköz"],["Egy földműves a rosszabb időkre félreteszi az érméit.","felhalmozás"],["Egy napi munka és egy bárány árát ugyanabban az egységben adják meg.","értékmérő"]],
 tamp:"Csere, félretevés, összehasonlítás.",magy:"A pénz megkönnyíti a kereskedelmet, lehetővé teszi a felhalmozást, és általános értékmérő. A tankönyv összefoglalója a fizetőeszköz szerepet is említi.",fun:"Az elvégzett munka értéke is kifejezhető pénzben: ez a munkabér alapja."}),
q("pz04","alap","Kép + ismeret","egy","Az első pénzérmék: Lüdia","Hol verették a legkorábbi ismert pénzérméket?",{...ERME,
 v:["a kis-ázsiai Lüdiában","az egyiptomi Théba városában","az itáliai Rómában","a föníciai kereskedővárosokban"],
 tamp:"Krőzus király országa.",magy:"A legkorábbi ismert érméket a tankönyv szerint Kroiszosz, a lüd nép királya verette. A lüdöktől vették át a görögök és a rómaiak.",fun:"A „gazdag, mint Krőzus” szólás őrzi a nevét. Egyes kutatók szerint a lüdek már Kroiszosz előtt is vertek pénzt."}),
q("pz05","alap","Kép + ismeret","egy","Az érmén látható jel szerepe","Mi volt a szerepe az érmére vert uralkodói vagy vallási jelnek?",{...ERME,
 v:["A kibocsátó ezzel hitelesítette, hogy az érmék értéke egyforma.","Megmutatta, hogy az érme melyik piacon és melyik napon cserélt gazdát.","Jelezte, hogy az érmét csak templomi adományként szabad felhasználni.","Pusztán díszítés volt, az érme elfogadásában semmilyen szerepe nem volt."],
 tamp:"Miért fogadnád el az érmét méregetés nélkül?",magy:"A pecsét garanciát adott: nem kellett minden fizetésnél megmérni a fémet. A császárok arcképe a hatalmat is hirdette.",fun:"A rómaiak ezüstpénze a dénár volt; több mai pénznem neve (dinár) is ebből ered."}),
q("pz06","alap","Gondolkodtató","tobb","Miért alkalmas a nemesfém pénznek","Mely tulajdonságok tették alkalmassá a nemesfémet pénznek? Több jó válasz is van!",{
 jo:["tartós, nem romlik meg","ritka, ezért kis mennyisége is értékes","egyforma egységekre osztható"],
 rossz:["szükség esetén meg lehet enni","bárki korlátlanul előállíthatja"],
 tamp:"Három jó válasz van. Gondolj a gabona hátrányaira!",magy:"A nemesfém tartós, értékes és osztható. Az árupénz (pl. gabona, jószág) nehezen szállítható, romlandó vagy elfogyasztható.",fun:"Ha a pénzt korlátlanul lehetne előállítani, gyorsan elveszítené az értékét."}),
q("pz07","alap","Lexika","beir","A lüd király neve","Melyik lüd király nevéhez köti a tankönyv a legkorábbi ismert pénzérmét?",{
 valasz:["kroiszosz","krőzus","kroiszos","kroisos"],minta:"Kroiszosz",
 tamp:"Magyarosan a neve a mesés gazdagság jelképe.",magy:"Kroiszosz (Krőzus) a Kr. e. 6. században uralkodott.",fun:"Birodalmát a perzsák hódították meg."}),
q("pz08","alap","Helyzet + ismeret","egy","A cserekereskedelem korlátai","Mi a legfőbb gond a helyzetben, amit a pénz megoldana?",{
 forrasSzoveg:"Egy fazekas gabonát szeretne, de a gabonát kínáló gazdának nincs szüksége korsóra.",forrasJel:KITALALT,
 v:["A csere csak akkor jön létre, ha mindkét fél éppen a másik áruját kéri.","A fazekas nem tudja megállapítani, hogy a gazdának mennyi földje van.","A gabonát az ókorban törvény tiltotta kereskedelmi forgalomba hozni.","A korsó romlandóbb a gabonánál, ezért nem lehet elcserélni semmire."],
 tamp:"Mi hiányzik ahhoz, hogy létrejöjjön az üzlet?",magy:"Közvetlen cserénél a két igénynek egyeznie kell. Pénzzel a fazekas bárkinek eladhatja a korsót, majd bárkitől vehet gabonát.",fun:"A közgazdászok ezt az „igények kettős egybeesése” problémájának hívják."}),
q("pz09","plusz","Lexika","egy","Az árupénz fogalma","Mit nevezünk árupénznek?",{e:true,
 v:["olyan fontos terméket, amely egyben az elszámolás eszköze is","uralkodói pecséttel hitelesített, egyforma súlyú fémérmét","a templomi raktárakból kiadott írásos igazolást a terményről","a kereskedőknek a piac használatáért fizetett vámot"],
 tamp:"Egyszerre áru és pénz.",magy:"Árupénz például a gabona vagy a szarvasmarha, ha ebben számolnak el.",fun:"Különböző népeknél a só, a prém vagy a kagyló is szolgált pénzként."}),
q("pz10","plusz","Lexika","egy","Az újraelosztás","Mit jelent az újraelosztás az ókori gazdaságban?",{e:true,
 v:["A központi hatalom beszedi a javak egy részét, majd saját döntése szerint osztja szét.","A termelők a piacon, pénzért, egymással alkudozva cserélik el minden terméküket.","A földet évente sorsolással újra felosztják a falu minden lakója között egyenlően.","A hadvezér a háború után visszaadja a zsákmányt a legyőzött népeknek."],
 tamp:"Ki gyűjt és ki oszt?",magy:"Az újraelosztás során egy központ (pl. templom, palota, fáraó) begyűjti a terményt és szétosztja, például hivatalnokoknak, munkásoknak. Különösen az ókori Kelet nagy államaira jellemző.",fun:"Rómában az ingyengabona osztása is a központi elosztás egyik formája volt."}),
q("pz11","plusz","Gondolkodtató","csoport","Az árupénz és a vert pénz összehasonlítása","Melyik pénzformára igaz inkább az állítás?",{
 csoportok:["árupénz (pl. gabona)","vert nemesfémpénz"],
 elemek:[["megromolhat a raktárban",0],["kis helyen nagy értéket lehet vele szállítani",1],["végső esetben el lehet fogyasztani",0],["a kibocsátó jele hitelesíti az egységeit",1]],
 tamp:"Gondolj egy zsák gabonára és egy marék érmére!",magy:"A vert pénz előnye a tartósság, a hordozhatóság, az egységesség. Az árupénz viszont önmagában is hasznos.",fun:"Egyiptomban az érmék elterjedése előtt gabonában és fémsúlyban is számoltak."}),
q("pz12","plusz","Forrás + ismeret","egy","Pénzadó és árutermelés a Római Birodalomban","Mi volt a pénzben történő adószedés feltétele a szöveg szerint?",{
 forrasSzoveg:"A tankönyv szerint a Római Birodalomban az adókból fizették a katonák zsoldját. A pénzbeli adószedést a fejlett árutermelés és kereskedelem tette lehetővé.",forrasJel:OSSZ("9. évf. tankönyv, 50. o."),
 v:["Az adózóknak el kellett tudniuk adni a termékeiket, hogy pénzhez jussanak.","Az adózóknak maguknak kellett pénzt verniük a saját műhelyeikben.","A kereskedelmet meg kellett tiltani, hogy a pénz az államnál maradjon.","A katonáknak le kellett mondaniuk a zsoldról és földet kellett művelniük."],
 tamp:"Honnan lesz pénze a parasztnak?",magy:"Pénzben csak az tud adózni, aki a piacon pénzhez jut. Ha a kereskedelem visszaesik, a pénzadó is nehezebben szedhető be: ez a birodalom hanyatlásának egyik eleme.",fun:"Hasonló összefüggéssel a középkori gazdaságnál is találkozol majd."}),
q("pz13","nehez","Gondolkodtató","egy","A pénzrontás következménye","Egy uralkodó kevesebb nemesfémet keveret a régi névértékű érmékbe. Mi a legvalószínűbb hosszabb távú következmény?",{
 v:["A bizalom megrendül, az árak emelkednek, a jobb régi pénzt pedig igyekeznek megtartani.","Az emberek az új érméket értékesebbnek tartják, ezért az árak tartósan csökkenni kezdenek.","Semmi sem változik, mert az érme értékét kizárólag a ráírt szám határozza meg örökre.","A kereskedelem fellendül, mert a gyengébb pénzt a külföldiek szívesebben fogadják el."],
 tamp:"Mit tennél, ha tudnád, hogy az új érme kevesebbet ér?",magy:"A nemesfémpénz értéke a fémtartalmához is kötődött. Rontás után drágulás és bizalomvesztés várható. Ezért volt fontos intézkedés Caesar értékálló aranypénze, és később I. Károly aranyforintja.",fun:"Azt a jelenséget, hogy a rossz pénz kiszorítja a forgalomból a jót, Gresham-törvénynek hívják."}),
q("pz14","nehez","Forrás + ismeret","tobb","Mit bizonyít egy pénzlelet","Egy régész távoli, a birodalmon kívüli sírban római ezüstérmét talál. Mely állítások fogalmazhatók meg felelősen? Több jó válasz is van!",{
 forrasSzoveg:"Az érme a római császár arcképét viseli. A sír a limestől több száz kilométerre, idegen nép területén került elő.",forrasJel:KITALALT,
 jo:["Az érme valamilyen úton (kereskedelem, ajándék, zsákmány, zsold) eljutott oda.","A sír nem lehet régebbi annál, amikor az érmét kiverték.","Az érme egymagában nem mutatja meg, hogyan került a sírba."],
 rossz:["A terület biztosan római provincia volt.","Az eltemetett ember biztosan római polgár volt.","Az érme verésének évében temették el az illetőt."],
 tamp:"Három jó válasz van. Egy érme évtizedekig is forgalomban lehet.",magy:"Az érme keltezési támpont: a temetés nem lehet korábbi a verésnél, de lehet jóval későbbi. A tárgy útja többféle lehetett.",fun:"A régészek ezt a legkorábbi lehetséges időpontot latinul terminus post quemnek nevezik."}),
q("pz15","nehez","Gondolkodtató","egy","A pénzverés mint politikai eszköz","Miért volt a pénzverés a gazdasági szerepén túl politikai eszköz is?",{
 v:["Az érme a birodalom minden részébe eljutott, így a rajta lévő kép és felirat a kibocsátó hatalmát hirdette.","Az érmét csak a senatus tagjai használhatták, ezért a pénz birtoklása egyben a politikai jogot is jelentette.","A pénzverés joga bárkit megillette, ezért az érmék a közemberek politikai véleményét közvetítették.","Az érmékre törvény szerint a teljes törvénykönyvet rávésték, így mindenki megismerhette a jogait."],
 tamp:"Sok kézen megy át, és kép van rajta.",magy:"A vert pénz a hatalom tömegesen terjedő üzenete is volt. Caesar korától Rómában élő uralkodó arcképe is megjelent az érméken.",fun:"Az evangéliumi „adópénz” történetben is az érmén lévő kép és felirat a kérdés kulcsa."})
]});

/* ===== Írások és filozófia ===== */
MODULOK.push({id:"iras-a",tema:"1.2-iras",cim:"Ókori írások és görög filozófia",forras:"9. évf. tankönyv, 14–15. és 19–21. o.",kerdesek:[
q("ir01","alap","Lexika","par","Ókori írásrendszerek és népek","Párosítsd az írást a néppel, amelyhez a leginkább kötődik!",{
 parok:[["ékírás","mezopotámiaiak"],["hieroglif írás","egyiptomiak"],["22 mássalhangzóból álló hangjelölő írás","föníciaiak"],["magánhangzókkal kiegészített ábécé","görögök"]],
 tamp:"A hieroglifa „szent vésetet” jelent.",magy:"Az ékírás Mezopotámiában, a hieroglif írás Egyiptomban alakult ki. A föníciai mássalhangzóírást a görögök magánhangzókkal egészítették ki.",fun:"Az utolsó ismert ékírásos tábla a Kr. u. 1. században készült."}),
q("ir02","alap","Gondolkodtató","egy","Az írás kialakulásának oka","Mi hívhatta életre az írást Mezopotámiában?",{
 v:["a gazdálkodás és az igazgatás igénye: a termékeket számon kellett tartani","a költők vágya, hogy szerelmes verseiket a nagyközönség is olvashassa","a vándorló pásztorok igénye, hogy útközben térképet készítsenek","az a törvény, amely minden lakosnak kötelezővé tette az iskolát"],
 tamp:"Az első táblák nem irodalmi művek voltak.",magy:"Az adminisztráció szükségessége hívhatta életre az írást: a gazdasági termékeket nyilván kellett tartani.",fun:"Az agyag olcsó és mindenütt elérhető íráshordozó volt a folyók vidékén."}),
q("ir03","alap","Lexika","sorrend","A képírástól a betűírásig","Rakd sorrendbe az írás fejlődésének lépéseit!",{
 elemek:["képírás: a rajz magát a tárgyat jelöli","fogalomírás: a rajz kapcsolódó jelentést is kap","szó- és szótagírás: a jel hangsort is jelöl","hangjelölő betűírás: egy jel egy hangot jelöl"],
 tamp:"A jel fokozatosan a tárgytól a hang felé halad.",magy:"A jelek először tárgyat, majd fogalmat, később hangsort, végül egyes hangokat jelöltek. Így egyre kevesebb jelre volt szükség.",fun:"A tankönyv példája: mintha a „napló” szót egy nap és egy ló rajzával írnánk le."}),
q("ir04","alap","Forrás + ismeret","egy","Az írásbeliség és az iskola Mezopotámiában","Mit árul el a forrás Mezopotámiáról a háttérismereteiddel együtt?",{
 forrasSzoveg:"„A tábla házának atyja teleírt táblát tett elém”",forrasJel:EREDETI("sumer nyelvű ékírásos agyagtábla, Kr. e. 2. évezred. A diák a fegyelmezést és a veréseket is leírja."),
 v:["Az írást szervezett iskolában, szigorú fegyelem mellett, sok gyakorlással tanulták.","Mindenki otthon, a szüleitől, játszva és erőfeszítés nélkül sajátította el az írást.","Az írást papirusztekercsen, tintával tanulták, ahogy az egyiptomi írnokok is.","Az iskolában csak a harcra készültek fel, az írás a rabszolgák feladata volt."],
 tamp:"A „tábla háza” kifejezés mire utal?",magy:"A „tábla háza” az iskola, a „tábla házának atyja” a mestere. A sok száz jel elsajátítása hosszú tanulást kívánt, ezért az írástudók szűk réteget alkottak.",fun:"A forrásban a diákot a késésért is megróják."}),
q("ir05","alap","Gondolkodtató","egy","A filozófia sajátossága","Miben jelentett újat a görög filozófia a világ magyarázatában?",{
 v:["Önálló gondolkodással, érvekkel próbálta megérteni a világ, az ember és a társadalom működését.","Minden kérdésben kizárólag a delphoi jósda válaszait fogadta el végső magyarázatnak.","A tudást a papi réteg titkaként őrizte, és megtiltotta, hogy mások is megismerjék.","Lemondott a természet vizsgálatáról, és csak a hadviselés szabályaival foglalkozott."],
 tamp:"A „filozófia” szó jelentése: a bölcsesség szeretete.",magy:"A görög gondolkodók rendszerezték a tudást, és nem papi rétegként, hanem szabadabb légkörben, önállóan kerestek magyarázatot. Eleinte a szaktudományok sem váltak külön.",fun:"Thalész szerint a világ őseleme a víz, Démokritosz szerint a világ oszthatatlan részecskékből, atomokból áll."}),
q("ir06","alap","Lexika","csoport","Platón és Arisztotelész tanai","Melyik gondolkodóhoz kapcsolódik az állítás?",{
 csoportok:["Platón","Arisztotelész"],
 elemek:[["Az Akadémia nevű iskola alapítója.",0],["Szerinte az államot a filozófusoknak kell vezetniük.",0],["Szerinte bármely államforma jó lehet, ha a közérdeket nézi.",1],["Nagy Sándor nevelője volt.",1],["Tanításában a tökéletes ideák világa elsőbbséget élvez.",0]],
 tamp:"Platón a mester, Arisztotelész a tanítványa.",magy:"Platón az idealizmus nagy alakja, az Akadémia alapítója. Tanítványa, Arisztotelész a közérdeket tette mércévé, és a szaktudományok eszmei megalapozójának tartják.",fun:"Raffaello Az athéni iskola című freskójának közepén ők ketten láthatók."}),
q("ir07","alap","Lexika","egy","Hérodotosz","Ki volt az első ismert történetíró, aki a görög–perzsa háborúkról írt?",{
 v:["Hérodotosz","Hippokratész","Püthagorasz","Arkhimédész"],
 tamp:"A „történetírás atyjának” is nevezik.",magy:"Hérodotosz (Kr. e. 5. század) igyekezett ellenőrizni az adatait, de sokszor hallomásra vagy a fantáziájára hagyatkozott.",fun:"Nála valamivel fiatalabb kortársa, Thuküdidész már jobban figyelt az ok-okozati összefüggésekre."}),
q("ir08","alap","Gondolkodtató","egy","A föníciai–görög–latin ábécé útja","Melyik útvonalon jutott el a föníciai eredetű írás a latinokhoz?",{
 v:["föníciaiak → görögök → etruszkok → latinok","föníciaiak → egyiptomiak → perzsák → latinok","sumerok → görögök → föníciaiak → latinok","föníciaiak → latinok → etruszkok → görögök"],
 tamp:"Itáliában a rómaiak előtt egy másik nép közvetített.",magy:"A görögök átvették és magánhangzókkal bővítették, tőlük az itáliai etruszkok, majd a latinok vették át. Ez az európai írások alapja lett.",fun:"A mai magyar ábécé is a latin betűkre épül."}),
q("ir09","plusz","Lexika","egy","Szofisták és Szókratész","Melyik elv fűződik a szofistákhoz?",{e:true,
 v:["„Mindennek mértéke az ember”: az erkölcs is viszonylagos.","Léteznek az emberek döntésétől független, állandó erkölcsi törvények.","A világ oszthatatlan részecskékből épül fel, a halál ezekre való bomlás.","Az államot azoknak kell vezetniük, akik a jó ideáját látják."],
 tamp:"Ők pénzért tanították a meggyőzés művészetét.",magy:"A szofisták szerint mindennek mértéke az ember. Ellenfelük, Szókratész állandó erkölcsi törvényekben hitt.",fun:"A „szofista” szót ma gyakran a ravasz, csűrő-csavaró érvelőre mondják."}),
q("ir10","plusz","Forrás + ismeret","egy","Szókratész célja és módszere","Mire akarta rávenni polgártársait Szókratész, és milyen módszerrel?",{e:true,
 forrasSzoveg:"„hogy a lelkedet a lehető legjobbá tedd”",forrasJel:EREDETI("Platón: Szókratész védőbeszéde. Szókratész azt veti polgártársai szemére, hogy ezzel nem törődnek, csak a vagyonnal és a hírnévvel."),
 v:["Az erényre: kérdésekkel rávezette őket, hogy belássák tudásuk hiányát.","A meggazdagodásra: pénzért tanította őket a hatásos beszéd fogásaira.","A hagyomány követésére: a jóslatok szó szerinti betartását követelte tőlük.","A közélet elkerülésére: azt tanácsolta, hogy ne gondolkodjanak az igazságról."],
 tamp:"A módszerét „bábáskodásnak” nevezték.",magy:"Szókratész kérdezett, cáfolt, és segített „világra hozni” a tudást. Célja az erényes élet volt. Nézetei miatt az athéni bíróság halálra ítélte.",fun:"Szókratész maga nem hagyott hátra írásokat; tanítványaitól, főként Platóntól ismerjük."}),
q("ir11","plusz","Lexika","egy","A betűírás előnye","Mi a hangjelölő betűírás legfontosabb előnye a szóírással szemben?",{e:true,
 v:["Kevés jellel bármely szó leírható, ezért sokkal könnyebben megtanulható.","Minden szónak külön, díszes jele van, ezért a szöveg nem érthető félre.","Csak a papok ismerhetik meg, ezért biztonságosan őrzi a titkos tudást.","Kizárólag kőbe vésve használható, ezért az írásos emlékek tartósabbak."],
 tamp:"Hány jelet kell megtanulni?",magy:"A betűírás kevés jellel dolgozik, ezért szélesebb réteg tanulhatta meg. A fejlett poliszokban, például Athénban a szabad férfiak többsége tudott írni-olvasni.",fun:"A tankönyv szerint egy egyszerűbb hieroglif szöveghez is közel 700 jelet kellett ismerni."}),
q("ir12","plusz","Forrás + ismeret","tobb","A hippokratészi eskü elvei","Mely mai orvosetikai elvek ismerhetők fel a forrásban és az összefoglalásban? Több jó válasz is van!",{
 forrasSzoveg:["„Senkinek sem adok halálos mérget, akkor sem, ha kérik”","Az eskü további részében az orvos megfogadja, hogy a betegek javát szolgálja, és titokként őrzi, amit a kezelés közben megtud."],forrasJel:[EREDETI("a hippokratészi esküből"),OSSZ("a hippokratészi eskü")],
 jo:["orvosi titoktartás","a beteg javának szolgálata","az ártás tilalma"],
 rossz:["az ingyenes orvosi ellátás joga","a beteg szabad orvosválasztása"],
 tamp:"Három jó válasz van. Csak azt jelöld, ami a szövegben is megjelenik!",magy:"A titoktartás, a beteg java és az ártás tilalma olvasható ki. Az ingyenes ellátásról és az orvosválasztásról a szöveg nem szól.",fun:"Hippokratészt az „orvostudomány atyjának” nevezik; a tünetek megfigyeléséből indult ki."}),
q("ir13","nehez","Forrás + ismeret","egy","A hieroglifák megfejtése","Miért lehetett a rosette-i kő a hieroglifák megfejtésének kulcsa?",{
 forrasSzoveg:"A kövön egyiptomi nyelvű szöveg olvasható hieroglif és démotikus írással, valamint görög nyelvű szöveg görög betűkkel. Champollion 1822-ben a görög szövegből ismert uralkodóneveket azonosította a hieroglifák között.",forrasJel:OSSZ("9. évf. tankönyv, 17. o."),
 v:["Az ismert görög szöveg és a nevek összevetése megmutatta, hogy egyes jelek hangokat jelölnek.","A kőre a hieroglifák teljes szótárát és nyelvtanát egy egyiptomi tanító véste fel görögül.","A görög betűk maguk is hieroglifák, ezért a görög szöveg elolvasása elég volt a megfejtéshez.","A kő bebizonyította, hogy a hieroglifák csak díszítések, nincs nyelvi jelentésük."],
 tamp:"Mi volt ismert és mi ismeretlen? A tulajdonnevek hangzása nyelvtől függetlenül hasonló.",magy:"A párhuzamos szöveg és a tulajdonnevek (Ptolemaiosz, Kleopátra) adták a fogódzót. Champollion felismerte, hogy a jelek hangcsoportokat és egyes hangokat is jelölhetnek.",fun:"A követ Napóleon egyiptomi hadjárata idején találták meg."}),
q("ir14","nehez","Gondolkodtató","csoport","Filozófiai nézetek azonosítása új helyzetekben","Mai diákok mondatai. Melyik ókori szemlélethez állnak a legközelebb?",{e:true,
 csoportok:["szofisták","Szókratész","Platón"],
 elemek:[["„Ami neked igazságos, nekem nem az: ez nézőpont kérdése.”",0],["„Nem mondom meg a választ; addig kérdezlek, míg magad rájössz.”",1],["„Az országot azok vezessék, akik filozófusként ismerik a jó ideáját.”",2],["„Van, ami akkor is helytelen, ha a többség megszavazza.”",1],["„A tökéletes kört sosem látod, csak a tökéletlen másait.”",2]],
 tamp:"Viszonylagosság, kérdezés és állandó erkölcs, illetve ideák.",magy:"A viszonylagosság a szofistáké. A kérdező módszer és az állandó erkölcsi törvény Szókratészé. Az ideatan és a filozófus-vezetők elve Platóné.",fun:"Mivel Szókratészt főleg Platón műveiből ismerjük, a kettejük gondolatait nem mindig könnyű szétválasztani."}),
q("ir15","nehez","Gondolkodtató","egy","Írás, tudás és hatalom összefüggése","Egy diák szerint: „Az írás feltalálásával a tudás mindenki számára elérhetővé vált.” Melyik cáfolat a legerősebb?",{
 v:["A bonyolult írásokat hosszan kellett tanulni, ezért Egyiptomban a tudás sokáig a papok és hivatalnokok szűk rétegéé maradt.","Az ókorban egyáltalán nem tanítottak írni senkit, a fennmaradt agyagtáblákat és feliratokat mind későbbi korokban készítették.","Az írást csak a görögök ismerték, Egyiptomban és Mezopotámiában a tudást kizárólag szóban, énekek formájában adták tovább.","A betűírás sokkal nehezebb volt a hieroglifáknál, ezért Athénban a polgárok közül szinte senki sem tanult meg olvasni."],
 tamp:"Ki tudott olvasni? Gondolj a jelek számára!",magy:"Az írás megléte nem jelent általános írástudást. Egyiptomban az ismereteket szűk réteg birtokolta; a könnyebben tanulható betűírás tette szélesebbé az írástudást.",fun:"Egyiptomban a tudományt a templomokhoz tartozó „életházakban” művelték."})
]});

/* ===== Római jog ===== */
MODULOK.push({id:"jog-a",tema:"1.2-iras",cim:"A római jog alapelvei",forras:"9. évf. tankönyv, 26. o.",kerdesek:[
q("jg01","alap","Lexika","egy","Az első római írott törvények","Mi volt Róma első írott jogemléke?",{
 v:["a XII táblás törvények","a Corpus Iuris Civilis","a milánói rendelet","Drakón törvényei"],
 tamp:"A címében egy szám van.",magy:"A Kr. e. 5. századi XII táblás törvények voltak az első római jogemlék. A Corpus Iuris Civilis jóval későbbi gyűjtemény.",fun:"Drakón törvényei Athénban születtek."}),
q("jg02","alap","Gondolkodtató","egy","Miért fontos az írott törvény","Miért jelentett nagyobb jogbiztonságot az írott törvény?",{
 v:["Mindenkire vonatkozott, és nehezebb volt tetszés szerint értelmezni vagy megváltoztatni.","Azonnal minden lakosnak, a rabszolgáknak is ugyanazokat a politikai jogokat adta.","Megszüntette a bíróságokat, mert a vitákat ezután már nem kellett eldönteni.","A patríciusoknak titokban kellett tartaniuk, így a plebejusok nem sérthették meg."],
 tamp:"Ha nincs leírva, ki mondja meg, mi a törvény?",magy:"A leírt, ismert törvény korlátozta az önkényt. Politikai egyenlőséget önmagában nem jelentett.",fun:"A plebejusok ezért is követelték a törvények írásba foglalását."}),
q("jg03","alap","Lexika","par","A római jog alapelvei","Párosítsd az elvet a jelentésével!",{
 parok:[["ártatlanság vélelme","senki sem tekinthető bűnösnek, amíg ezt be nem bizonyítják"],["visszaható hatály tilalma","új törvény nem büntethet korábban elkövetett, akkor még megengedett tettet"],["törvény előtti egyenlőség","a római polgárokat egyenlő bánásmód illeti meg a bíróság előtt"],["fellebbezés joga","az ítélet ellen magasabb fórumhoz lehet fordulni"]],
 tamp:"A „vélelem” azt jelenti: abból indulunk ki.",magy:"Ezek a mai jogrendszerekben is alapelvek. Rómában a törvény előtti egyenlőség a római polgárokra vonatkozott.",fun:"A „kétség esetén a vádlott javára” elv latinul: in dubio pro reo."}),
q("jg04","alap","Helyzet + ismeret","egy","A visszaható hatály tilalma","Melyik elv sérülne?",{
 forrasSzoveg:"Márciusban törvény tiltja meg egy tevékenység végzését. Egy embert azért akarnak megbüntetni, mert ugyanezt januárban tette.",forrasJel:KITALALT,
 v:["a visszaható hatály tilalma","a fellebbezés joga","a kollegialitás elve","a hivatali idő korlátozása"],
 tamp:"Mikor történt a tett, és mikor született a törvény?",magy:"Utólag hozott törvény alapján senki sem büntethető: ez a visszaható hatály tilalma. A kollegialitás és az időkorlát a hivatalviselés elvei.",fun:"Rokon elv: nincs büntetés törvény nélkül."}),
q("jg05","alap","Lexika","tobb","A római polgárjog elemei","Mely jogok tartoztak a római polgárjoghoz? Több jó válasz is van!",{
 jo:["a választás és a választhatóság joga","tulajdonjog","törvényes házasságkötés joga","halálos ítélet ellen fellebbezés a népgyűléshez"],
 rossz:["ingyenes lakhatás Rómában","mentesség minden törvény alól"],
 tamp:"Négy jó válasz van.",magy:"A polgárjog politikai és magánjogi elemekből állt, ide tartozott a kereskedési és a hivatalviselési jog is. A nők nem rendelkeztek politikai jogokkal.",fun:"A birodalom minden szabad lakója Caracalla császár idején (212) kapott polgárjogot."}),
q("jg06","alap","Lexika","beir","Justinianus joggyűjteménye","Melyik keletrómai császár gyűjtette össze és rendszereztette a római jogot a 6. században?",{
 valasz:["justinianus","iustinianus","jusztiniánusz","justinianus császár"],minta:"Justinianus",
 tamp:"Itáliát is megpróbálta visszafoglalni.",magy:"Justinianus idején született meg a Corpus Iuris Civilis. A 11. századtól fokozatosan az európai jogrendszer alapja lett.",fun:"A 2024. őszi emelt szintű írásbelin az ő nevét kérték a római jogról szóló feladat végén."}),
q("jg07","alap","Forrás + ismeret","egy","A fellebbezés joga ma","Melyik római eredetű jogelv él tovább a mai magyar alkotmányos szövegben?",{
 forrasSzoveg:["„Mindenkinek joga van ahhoz, hogy jogorvoslattal éljen”","A mondat folytatása szerint ez a jogát vagy jogos érdekét sértő bírósági, hatósági és más közigazgatási döntések ellen illeti meg."],forrasJel:[EREDETI("Magyarország Alaptörvénye (érettségi feladatsorban idézve)"),OSSZ("a mondat folytatása")],
 v:["a fellebbezés joga","a visszaható hatály tilalma","az ártatlanság vélelme","a kétszeres értékelés tilalma"],
 tamp:"A „jogorvoslat” egy döntés felülvizsgálatának kérése.",magy:"A jogorvoslat joga a fellebbezés jogának felel meg.",fun:"A 2024. őszi emelt szintű feladat éppen ilyen párosításokat kért."}),
q("jg08","alap","Gondolkodtató","egy","A pater familias jogköre","Mi jellemezte a római családapát (pater familias)?",{
 v:["Széles körű joga volt családtagjai élete és vagyona felett.","A családi döntéseket a felesége jóváhagyásához kötötte a törvény.","Csak a házon kívül képviselte a családot, otthon nem volt joga.","A jogait évente a népgyűlés szavazta meg újra számára."],
 tamp:"Gondolj arra, hogy ő dönthetett az újszülött elfogadásáról is.",magy:"A családapa széles körű hatalommal bírt: ő ismerhette el az újszülöttet is sajátjaként.",fun:"A római család (familia) fogalmába a rabszolgák is beletartoztak."}),
q("jg09","plusz","Forrás + ismeret","csoport","Jogelvek felismerése jogszabály-összefoglalásokban","Melyik elvet fejezi ki az egyes (a mai alaptörvény alapján átfogalmazott) szabály?",{
 forrasSzoveg:"A feladat a mai magyar alkotmányos jogelvek tartalmát fogalmazza meg röviden.",forrasJel:OSSZ("Magyarország Alaptörvénye alapján, a 2024. őszi emelt szintű feladat mintájára"),
 csoportok:["ártatlanság vélelme","nincs büntetés törvény nélkül","kétszeres értékelés tilalma"],
 elemek:[["A jogerős ítéletig senkit sem szabad bűnösnek tekinteni.",0],["Nem büntethető olyan tett, amely elkövetésekor nem volt bűncselekmény.",1],["Akit egy tett miatt már jogerősen felmentettek, ugyanazért nem vonható újra eljárás alá.",2],["A vádnak kell bizonyítania a bűnösséget, addig a vádlott ártatlannak számít.",0]],
 tamp:"Három kérdés: bűnösnek számít-e már, volt-e törvény, ítéltek-e már ugyanerről.",magy:"A bizonyítási kényszer a vádlón az ártatlanság vélelméből következik. A jogerősen lezárt ügy nem nyitható meg tetszés szerint újra büntetés céljából.",fun:"A kétszeres eljárás tilalmának latin rövid formája: ne bis in idem."}),
q("jg10","plusz","Forrás + ismeret","egy","A római jog hatása: Grotius értékelése","Mivel magyarázza a szerző a római jog elterjedését?",{
 forrasSzoveg:"„amely népekhez soha nem értek el a római fegyverek”",forrasJel:EREDETI("Hugo Grotius jogász, 17. század. A mondat folytatása szerint a római törvények oda is eljutottak."),
 v:["A jog saját értékei miatt, erőszak nélkül is átvették olyan helyeken, ahol Róma sosem hódított.","A jog csak ott terjedt el, ahol a római légiók fegyverrel kényszerítették rá a lakosságot.","A jog azért terjedt el, mert a római császárok a 17. században is uralkodtak Európa felett.","A jog elterjedése megállt a Római Birodalom határánál, és azon túl senki sem ismerte meg."],
 tamp:"Olvasd el a forrás címkéjében a folytatásról szóló mondatot is!",magy:"Grotius szerint a római jog méltányossága magyarázza, hogy a hódításokon túl is hatott. Ő maga több mint ezer évvel a Nyugatrómai Birodalom bukása után élt.",fun:"Grotiust a modern nemzetközi jog egyik megalapozójaként tartják számon."}),
q("jg11","plusz","Gondolkodtató","sorrend","A római jog története","Rakd időrendbe!",{
 elemek:["A XII táblás törvények születnek.","A birodalom minden szabad lakója polgárjogot kap.","Justinianus összegyűjteti a római jogot.","A gyűjtemény fokozatosan az európai jog alapjává válik."],
 tamp:"Kr. e. 5. század, 212, 6. század, 11. századtól.",magy:"Kr. e. 5. század → Kr. u. 212 → 6. század → a 11. századtól.",fun:"A középkori egyetemeken a római jog a jogi képzés egyik alapja lett."}),
q("jg12","plusz","Gondolkodtató","egy","Divide et impera","Hogyan szolgálta a hódítás megszilárdítását, hogy a birodalom lakói eltérő jogokat kaptak?",{
 v:["Az eltérő helyzetű csoportok kevésbé léptek fel együtt, és a hűséget bővebb joggal lehetett jutalmazni.","Mindenki ugyanazt kapta, ezért a meghódított népek között megszűnt minden érdekellentét.","A jog nélküli népeknek nem kellett adót fizetniük, ezért nem volt okuk a lázadásra.","A bővebb jogot kapó népek ezzel kiléptek a birodalomból, így Rómának kevesebb gondja maradt."],
 tamp:"Az elv neve: oszd meg és uralkodj.",magy:"A különböző jogállás megosztotta az alávetetteket, és ösztönözte a Rómához való lojalitást.",fun:"A „divide et impera” elvet ma is emlegetik a politikában."}),
q("jg13","nehez","Helyzet + ismeret","csoport","Jogelvek alkalmazása esetekre","Melyik elv sérül az egyes esetekben?",{
 forrasSzoveg:"Négy elképzelt eljárás egy mai jogállamban.",forrasJel:KITALALT,
 csoportok:["ártatlanság vélelme","visszaható hatály tilalma","kétszeres értékelés tilalma","fellebbezés joga"],
 elemek:[["Egy törvény kimondja, hogy az ítélet ellen senki sem kérhet felülvizsgálatot.",3],["A bíró azt mondja: „Bizonyítsa be, hogy nem maga volt, különben bűnös.”",0],["A jogerősen felmentett embert ugyanazért a tettért újra bíróság elé állítják büntetés céljából.",2],["Egy ma hozott törvény alapján büntetnek egy tavalyi, akkor még szabad cselekedetet.",1]],
 tamp:"Figyeld, mi a sérelem: nincs felülvizsgálat, rossz helyen a bizonyítás, újabb eljárás vagy utólagos törvény.",magy:"Az elvek külön-külön más veszélytől védik az embert. A bizonyítás terhe a vádé.",fun:"A rendkívüli jogorvoslatnak ma szigorú törvényi feltételei vannak."}),
q("jg14","nehez","Gondolkodtató","egy","Ókori és mai jogegyenlőség különbsége","Mi a leglényegesebb különbség a római és a mai törvény előtti egyenlőség között?",{
 v:["Rómában az egyenlő bánásmód a polgárokat illette meg, ma az elv minden embert megillet.","Rómában minden lakos, a rabszolga is egyenlő volt, ma viszont csak a választópolgárok.","Rómában egyáltalán nem létezett az elv, azt a 19. században találták ki először.","Rómában az elv csak a nőkre vonatkozott, a mai jog viszont csak a férfiakra."],
 tamp:"Kikre terjedt ki?",magy:"Az elv római gyökerű, de a hatóköre szűkebb volt: a rabszolga jogilag tulajdonnak számított, a jogok jogállás szerint különböztek.",fun:"Az „elv öröksége” és az „ókori gyakorlat” szétválasztása jó érettségi érv."}),
q("jg15","nehez","Forrás + ismeret","egy","Jogszabályok folytonossága","Mit mutat a két szabály összevetése a legmegalapozottabban?",{
 forrasSzoveg:["„Ki-ki tartozik a közutakat háza mentén karbantartani”","Egy 2004-es magyar miniszteri rendelet szerint az ingatlan tulajdonosának (használójának) kell gondoskodnia az ingatlan előtti járdaszakasz tisztán tartásáról."],forrasJel:[EREDETI("Justinianus joggyűjteményéből, 529"),OSSZ("5/2004. (I. 28.) miniszteri rendelet (9. évf. tankönyv alapján)")],
 v:["Hasonló együttélési gondra hasonló megoldás született: a ház előtti közterület gondozása a háztulajdonos feladata.","A mai magyar rendeletet Justinianus császár adta ki, és azóta változatlan szöveggel van érvényben.","A két szöveg hasonlósága egymagában bizonyítja, hogy a mai rendelet szóról szóra a római szöveg fordítása.","A hasonlóság véletlen, ezért a római jognak a későbbi európai jogrendszerekre semmilyen hatása nem volt."],
 tamp:"Válaszd azt, amit a két szöveg valóban megmutat, se többet, se kevesebbet.",magy:"A hasonlóság látható; a közvetlen szövegátvételt ebből a két részletből nem lehet bizonyítani. A római jog általános hatását viszont más adatok igazolják.",fun:"Az időbeli távolság közel másfél ezer év."})
]});
})();
