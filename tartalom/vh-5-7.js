(()=>{
const OSSZ=s=>"Összefoglalás, nem szó szerinti idézet – "+s;
const EREDETI=s=>"Eredeti részlet – "+s;
const q=(id,szint,fajta,tipus,tudas,k,x)=>({id,szint,fajta,tipus,tudas,k,e:true,...x,...(x.forrasSzoveg&&fajta.startsWith("Forrás")?{forrasKell:true}:{})});

MODULOK.push({id:"valsag-hu",tema:"5.5-30as",cim:"A világgazdasági válság Magyarországon",forras:"11. évf. tankönyv, 119–122. o.",kerdesek:[
q("hv01","alap","Lexika","par","a válságkezelés fogalmai","Párosítsd a fogalmakat a jelentésükkel!",{
parok:[["agrárválság","a mezőgazdasági termékek, főleg a búza árának összeomlása"],["devizagazdálkodás","külföldi pénzt csak külön engedéllyel lehetett kereskedelemre venni"],["költségvetési hiány","az állam kiadásai meghaladják a bevételeit"],["Győri program","az 1938-as fegyverkezési és fejlesztési állami program"]],
tamp:"A „deviza” külföldi pénznemet jelent.",
magy:"A magyar kormány a válságban szigorú takarékossági és kereskedelmi korlátozó intézkedéseket vezetett be.",
fun:"A Győri programot 1938-ban hirdették meg Győrben."}),
q("hv02","alap","Lexika","egy","a válság fő csapása","Mi sújtotta elsősorban Magyarországot a világválság idején?",{
v:["Az exportpiacok összeomlása","A belföldi fogyasztás emelkedése","A külföldi tőke tömeges beáramlása","A pengő értékének gyors emelkedése"],
tamp:"Magyarország exportra termelő ország volt.",
magy:"A nyugati országok fogyasztása csökkent, és saját termelésük védelmében a vámokat is megemelték. Az exportpiacok összeomlottak.",
fun:"A belső piacra termelő ágazatokat kevésbé érintette a válság."}),
q("hv03","alap","Ábra + ismeret","egy","az ipar visszaesése","A táblázat az ipari termelést mutatja 1929-ben és 1933-ban (1913 = 100%). Melyik ágazat esett vissza a legnagyobb mértékben?",{tabla:[["Ágazat","1929","1933"],["bőripar","132","130"],["élelmiszeripar","95","61"],["gépipar","83","33"],["textilipar","315","358"],["vegyipar","108","103"],["villamosenergia-termelés","254","264"]],
v:["A gépipar","A textilipar","A vegyipar","A villamosenergia-termelés"],
tamp:"Hasonlítsd össze a két oszlopot!",
magy:"A gépipar termelése 83%-ról 33%-ra, az élelmiszeripar 95%-ról 61%-ra esett. A textilipar és a villamosenergia-termelés nőtt.",
fun:"A nehézipar és a belső piacra termelő ágazatok különbözően érintettek: a könnyűipar kevésbé szenvedett."}),
q("hv04","alap","Forrás + ismeret","egy","a munkások tüntetése","Mit mutat a Népszava-részlet a válság politikai hatásáról?",{forrasSzoveg:"a fegyelmezetten viselkedő, csöndesen vonuló munkásokba",forrasJel:EREDETI("A Népszava beszámolója az 1930. szeptemberi budapesti tüntetésről"),
v:["A válság miatt tömegek tüntettek, a rendőrség erővel lépett fel ellenük","A kormány tárgyalt a tüntetőkkel, és teljesítette a követeléseiket","A tüntetés erőszakos volt, a rendőrség csak védekezett","A tüntetők a kormányzó lemondását követelték, és a hadsereg csatlakozott hozzájuk"],
tamp:"A részlet a vonuló munkásokról szól.",
magy:"A válság miatt a munkanélküliség és a nyomor növekedett, a munkásmozgalom utcai tüntetéseket szervezett, a rendőrség erélyesen lépett fel velük szemben.",
fun:"A tüntetést a Bethlen–Peyer-paktum ellenére szervezték."}),
q("hv05","alap","Forrás + ismeret","egy","az agrárválság","Mit mutat a részlet a gazdák helyzetéről?",{forrasSzoveg:"hitelhez voltak kénytelenek fordulni",forrasJel:EREDETI("Korabeli beszámoló az agrárválságról, az alacsony búzaárak idejéből"),
v:["Az alacsony búzaár miatt eladósodtak: földjük volt a fedezet, a bevételük összeomlott", "A gazdák a magas búzaár miatt befektetésekbe kezdtek, és emiatt vettek fel hitelt", "A hitelfelvétel az állam kötelezése volt, minden gazdának tartoznia kellett", "A gazdák a hitelt a népszövetségi kölcsönből kapták, kamatmentesen és kötelezettség nélkül"],
tamp:"A hitel és a gabona ára kapcsolódott.",
magy:"Az alacsony búzaár miatt a gazdák hitelhez fordultak, a hitelek fedezete a föld volt, az ingatlanok ára pedig lecsökkent.",
fun:"Sokan részletre vásárolt gazdasági gépek miatt is tönkrementek."}),
q("hv06","alap","Lexika","egy","a költségvetés rendbetétele","Hogyan mérsékelte az állam a költségvetési hiányt?",{
v:["Adóemeléssel és az állami alkalmazottak béreinek, nyugdíjának csökkentésével", "A hadsereg létszámának növelésével és új hitelek felvételével a külföldi bankoktól", "A népszövetségi kölcsön elengedésével és új pénz nyomtatásával a jegybankban", "Az exportvámok eltörlésével és a közmunkák bővítésével a munkanélküliek számára"],
tamp:"Csökkentek az adóbevételek, ezért takarékoskodtak.",
magy:"A kormány a csökkenő adóbevételek miatt kiadáscsökkentésekkel, az állami alkalmazottak fizetésének és nyugdíjának csökkentésével mérsékelte a hiányt.",
fun:"A külföldi adósság fizetését a válságban lényegében felfüggesztették."}),
q("hv07","alap","Forrás + ismeret","egy","a borászok válsága","Egy 1931-es parlamenti felszólalás a borvidékek helyzetéről szólt. Mit mutat a részlet a válság hatásáról?",{forrasSzoveg:"a bornak 99%-a pincékben áll, nyomja a piacot",forrasJel:EREDETI("Parlamenti felszólalás, 1931"),
v:["A termelők eladatlan készletei és a piac összeomlása miatt nehéz helyzetbe kerültek","A bor iránti kereslet a válság idején megnőtt, ezért a termelők meggazdagodtak","A borvidékek termelése leállt, mert nem volt elegendő termés","Az állam felvásárolta a készleteket magas áron, ezért nem volt gond"],
tamp:"Az agrárolló miatt a mezőgazdasági termékek ára nagyon alacsony volt.",
magy:"A felszólaló szerint a bor nagy része a pincékben maradt, ez nyomta a piacot és a borvidékek munkásait koldusbotra juttatta. A válságban a mezőgazdasági termények ára a legjobban esett.",
fun:"A felszólaló szerint legalább 4–500 000 hektoliter bor felhasználhatóvá tétele könnyítene a helyzeten."}),
q("hv08","alap","Lexika","csoport","a válság láncolata","Okként vagy következményként jelent meg?",{csoportok:["A válság oka","A válság következménye"],
elemek:[["az exportpiacok összeomlása",0],["a nyugati vámemelések",0],["tömeges munkanélküliség",1],["a hitelek visszafizethetetlensége",1],["költségvetési hiány",1]],
tamp:"A hiány az adóbevételek csökkenéséből jött.",
magy:"Magyarországot a külső piacok összeomlása sújtotta, ennek belső következményei a munkanélküliség, az eladósodás és a költségvetési hiány voltak.",
fun:"A hitelválság miatt megszűnt a külföldi kölcsönfelvétel lehetősége."}),

q("hv09","plusz","Gondolkodtató","egy","a német orientáció","Miért lett Németország Magyarország legfőbb külkereskedelmi partnere?",{
v:["A német gazdaság talpra állása újraindította az agrárexportot, de politikai ára lett", "Mert a Szovjetunió bezárta határait, és Németország lett az egyetlen szomszédja", "Mert a trianoni béke Németországot jelölte ki kizárólagos kereskedelmi partnernek", "Mert Hitler átvette Magyarország adósságait, és ezért cserébe a gabonát kapta"],
tamp:"A német piac a válság után újra vásárolt.",
magy:"Németország látványos talpra állása újraindította a mezőgazdasági exportot. Ennek súlyos politikai ára lett: Magyarország egyre jobban elköteleződött legfőbb partnere mellett.",
fun:"A magyar kormányok egyre inkább Hitler kegyeit keresték."}),
q("hv10","plusz","Lexika","egy","a Győri program","Mi volt a Győri program?",{
v:["Az 1938-as állami program, mintegy egymilliárd pengővel, fegyverkezésre és fejlesztésre", "A munkanélküliek közmunkára hívása, amelyet a népszövetségi kölcsön fedezett", "A pengő bevezetését előkészítő pénzügyi terv, amelyet Győrben fogadtak el", "A földreform terve, amely a nagybirtokok szétosztását írta elő"],
tamp:"Fegyverkezési és fejlesztési program volt.",
magy:"A program nemcsak modern fegyverek gyártását, hanem a vasút fejlesztését, utak, hidak építését és más beruházásokat is magában foglalta. Összesen mintegy egymilliárd pengőt fordítottak rá.",
fun:"A program költségeit többek között hitelből és az egyszeri beruházási hozzájárulásból fedezték."}),
q("hv11","plusz","Gondolkodtató","egy","a trianoni korlátok megszegése","Miért jelentette a Győri program a trianoni békeszerződés megszegését?",{
v:["Mert modern fegyverek gyártását is tartalmazta, a béke pedig korlátozta a hadsereget", "Mert a program a határok megváltoztatását követelte a nemzetközi fórumokon", "Mert a program magyar csapatokat küldött a szomszédos országokba", "Mert a program a Népszövetség ellen irányult, és kilépéshez vezetett"],
tamp:"A békeszerződés a hadsereget korlátozta.",
magy:"A trianoni béke korlátozta a hadsereget. A kisantant a megváltozott erőviszonyok miatt nem lépett fel ellene.",
fun:"A program részeként a gumigyártás és a vasút is fejlődött."}),
q("hv12","plusz","Forrás + ismeret","egy","a Győri program költségei","Mit mutat a törvény részlete a program méretéről?",{forrasSzoveg:"mintegy egyezer millió pengőt fordítson",forrasJel:EREDETI("A győri programról szóló törvény, 1938"),
v:["Hogy az állam a költségvetésen felül nagy összeget fordított beruházásra", "Hogy az állam minden kiadását a pengő leértékelésével finanszírozta", "Hogy a program csak jelképes összeget, néhány millió pengőt tartalmazott", "Hogy a kormány a programot külföldi hitelből tervezte, a költségvetés nélkül"],
tamp:"Az „egyezer millió” egymilliárd.",
magy:"A törvény szerint az államnak a költségvetésben megállapított összegeken felül mintegy egymilliárd pengőt kellett fordítania a beruházásokra.",
fun:"A költségeket a hitelből és az egyszeri beruházási hozzájárulásból fedezték."}),

q("hv13","nehez","Gondolkodtató","egy","az önálló út hiánya","Miért nem létezett a magyar gazdaságnak önálló útja a válság megoldására?",{
v:["Kis, exportra és külföldi hitelezésre támaszkodó gazdaságként a világgazdasági folyamatoktól függött","Mert a trianoni béke megtiltotta bármilyen állami beavatkozást a gazdaságba","Mert a pengő az aranyalaphoz volt kötve, ezért semmilyen intézkedést nem lehetett hozni","Mert a mezőgazdaság teljes egészében külföldi tulajdonban volt, az állam nem szólhatott bele"],
tamp:"Kis nyitott gazdaság: az export és a hitel döntött.",
magy:"A magyar gazdaság más kis országokhoz hasonlóan az exportpiacoktól és a külföldi hitelezéstől függött, ezért a válság megoldása a világgazdasági folyamatokon múlott.",
fun:"A válság megoldását nagyrészt a német gazdaság talpra állása hozta."}),
q("hv14","nehez","Gondolkodtató","egy","a válságkezelés összehasonlítása","Miben különbözött a magyar és az amerikai válságkezelés?",{
v:["A magyar állam takarékoskodott és devizát korlátozott, az USA költekezett és közmunkát szervezett", "A magyar állam közmunkaprogramot indított, az USA a kiadásait és a béreket csökkentette", "Mindkettő ugyanazt tette: leértékelte a pénzét, és állami közmunkákat szervezett", "Magyarország a szabadkereskedelmet erősítette, az USA a vámokat tovább emelte, elzárkózva"],
tamp:"A kis ország hitel nélkül maradt.",
magy:"A magyar kormány takarékoskodott, korlátozta az importot és a devizát, az USA a New Deal keretében közmunkákkal és állami költekezéssel lépett fel.",
fun:"A magyar gazdaság talpra állását a német piac és a fegyverkezés segítette."}),
q("hv15","nehez","Gondolkodtató","sorrend","a válság és következményei","Állítsd időrendbe!",{
elemek:["A világgazdasági válság kitörése","Bethlen lemondása","Gömbös miniszterelnöksége kezdődik","A Győri program meghirdetése","Az első bécsi döntés"],
tamp:"Az első bécsi döntés 1938 őszén született.",
magy:"1929 – 1931 – 1932 – 1938. március – 1938. november.",
fun:"Az első bécsi döntés a revízió első nagy sikere volt."})
]});

MODULOK.push({id:"gombos",tema:"5.5-30as",cim:"Gömbös, a szélsőjobb és a revízió első sikerei",forras:"11. évf. tankönyv, 114–118. o.",kerdesek:[
q("hp01","alap","Lexika","par","a korszak politikusai","Párosítsd a politikusokat a szerepükkel!",{
parok:[["Bethlen István","1921–31 között miniszterelnök, a konszolidáció vezetője"],["Gömbös Gyula","1932-től miniszterelnök, a kormánypártot fasiszta mintára átalakítani akaró politikus"],["Szálasi Ferenc","a Nyilaskeresztes Párt vezetője"],["Teleki Pál","1939-ben Horthy által kinevezett miniszterelnök"]],
tamp:"A kerettanterv személyei között mind szerepel.",
magy:"A válság után a miniszterelnöki tisztség Gömböshöz került, a szélsőjobboldal Szálasi vezetésével megerősödött.",
fun:"Teleki Pál rövid ideig már Bethlen előtt is miniszterelnök volt."}),
q("hp02","alap","Lexika","egy","Gömbös kinevezése","Kit nevezett ki Horthy miniszterelnöknek 1932-ben, nem sokkal Bethlen lemondása után?",{
v:["Gömbös Gyulát","Teleki Pált","Klebelsberg Kunót","Szálasi Ferencet"],
tamp:"A korábbi szélsőjobboldali politikus visszalépett a kormánypártba.",
magy:"A válság miatt lemondó Bethlen után nem sokkal Horthy Gömbös Gyulát nevezte ki miniszterelnöknek.",
fun:"Gömbös korábban az antiszemita radikális jobboldal vezetője volt."}),
q("hp03","alap","Lexika","egy","Gömbös programja","Mit akart Gömbös a kormánypárttal?",{
v:["Az olasz fasizmus példája alapján tömegmozgalommá alakítani","Megszüntetni, és a többpártrendszert visszaállítani","Beolvasztani a szociáldemokrata pártba, és közös listán indulni","Átadni a legitimistáknak, és helyreállítani a királyságot"],
tamp:"Mussolini példáját követte.",
magy:"Gömbös az olasz fasizmus mintájára akarta tömegmozgalommá átalakítani a kormánypártot, ez a szélsőjobboldal térnyeréséhez vezetett.",
fun:"Gömbös halála után Horthy mérsékelt miniszterelnököket nevezett ki."}),
q("hp04","alap","Lexika","egy","Horthy válasza","Mit tett Horthy Gömbös halála után a radikalizálódással szemben?",{
v:["Mérsékelt konzervatívnak tartott miniszterelnököket nevezett ki","Szálasit nevezte ki miniszterelnöknek a béke megőrzése érdekében","Feloszlatta az országgyűlést, és egyedül kormányzott","Átadta a hatalmat a baloldali ellenzéknek a szélsőjobb ellen"],
tamp:"Horthy mérsékelt politikusokban bízott.",
magy:"Horthy mérsékelt konzervatívnak tartott miniszterelnökökkel akarta megfékezni a folyamatot, de szándéka sorra kudarcot vallott.",
fun:"Horthy végül Teleki Pált nevezte ki miniszterelnöknek."}),
q("hp05","alap","Forrás + ismeret","egy","a kisgazdák programja","Melyik politikai irányzat programját mutatja a részlet?",{forrasSzoveg:"egy nemzeti agrárdemokrácia alapjára fektetése",forrasJel:EREDETI("Az újjáalakult Független Kisgazdapárt programja, 1930"),
v:["A kisgazdákét, vagyis a parasztságot képviselő baloldali ellenzékét", "A nyilasokét, vagyis a Szálasi vezette szélsőjobboldali mozgalomét", "A kormánypárt konzervatív vezetőiét, akik Bethlen köréhez tartoztak", "A kommunista pártét, amely az egész korszakban illegálisan működött"],
tamp:"Az agrárdemokrácia a falu népét állítja előtérbe.",
magy:"A kisgazdák a parasztságot képviselték, és nagyszabású földreformot követeltek. A baloldali ellenzék közös követelése a rendszer demokratizálása volt.",
fun:"Nagyatádi Szabó István a földreform előterjesztője volt 1920-ban."}),
q("hp06","alap","Lexika","csoport","a politikai irányzatok","Melyik irányzathoz tartozik?",{csoportok:["Kormánypárti, konzervatív","Szélsőjobboldal","Baloldali ellenzék"],
elemek:[["Egységes Párt",0],["Bethlen István",0],["Nyilaskeresztes Párt",1],["hungarizmus",1],["MSZDP",2],["kisgazdák",2]],
tamp:"A kisgazdák és a szociáldemokraták demokratizálást követeltek.",
magy:"A kormánypártot konzervatívok vezették, a szélsőjobb a nyilasokból állt, a baloldali ellenzék a szociáldemokratákat és kisgazdákat jelentette.",
fun:"Az MSZDP és a kisgazdák nem azonos társadalmi elképzelést képviseltek."}),
q("hp07","alap","Forrás + ismeret","egy","a müncheni nyilatkozat","Mihez kapcsolódik a müncheni nyilatkozat részlete, és mi lett belőle?",{forrasSzoveg:"a csehszlovákiai lengyel és magyar kisebbségek kérdése",forrasJel:EREDETI("A müncheni egyezmény kiegészítő nyilatkozata, 1938"),
v:["A magyar követeléshez; a bécsi döntés a magyarlakta felvidéki sávot juttatta", "Az erdélyi magyarokhoz, mert Románia ekkor visszaadta Észak-Erdélyt Magyarországnak", "A délvidéki magyarokhoz, mert Jugoszlávia ekkor visszaadta a Bácskát Magyarországnak", "Az ausztriai magyarokhoz, mert Burgenland ekkor visszatért Magyarországhoz"],
tamp:"Csehszlovákia területéről volt szó.",
magy:"A nagyhatalmak a magyar kisebbség kérdését megegyezéshez kötötték, ennek hiányában az első bécsi döntés (1938. nov.) a magyarlakta felvidéki sávot juttatta Magyarországnak.",
fun:"A döntést Hitler és Mussolini külügyminiszterei hozták Bécsben."}),
q("hp08","alap","Lexika","egy","Kárpátalja","Melyik terület tért vissza Magyarországhoz 1939 márciusában?",{
v:["Kárpátalja","Erdély","Bácska","Burgenland"],
tamp:"A kerettanterv kronológiájában is szerepel.",
magy:"1939 márciusában Kárpátalját csatolták vissza Magyarországhoz, miután a németek megszállták Csehszlovákiát.",
fun:"A kerettanterv a két évszámot külön említi: 1938 az első bécsi döntés, 1939 Kárpátalja visszacsatolása."}),

q("hp09","plusz","Forrás + ismeret","egy","a gazdaságpolitika irányai","A Gömbös-kormány 1932-es Nemzeti Munkaterve az iparfejlesztésről szólt. Mire irányult elsősorban az iparfejlesztés?",{forrasSzoveg:"Minden eszközzel elősegíteni kívánjuk az eddig külföldre exportált nyersanyagok belföldi feldolgozását",forrasJel:EREDETI("Nemzeti Munkaterv, 1932"),
v:["A hazai nyersanyagok feldolgozására és a belső fogyasztás kiszolgálására","A nehézipari termékek exportjának növelésére a nyugati piacokon","A külföldi tőke kizárólagos bevonására a hazai nyersanyag helyett","A mezőgazdasági termelés visszafogására az ipar javára"],
tamp:"A program az import és az exportált nyersanyagok helyett a belföldi feldolgozást sürgette.",
magy:"A Nemzeti Munkaterv az ipar támogatásában a hazai nyersanyagot feldolgozó iparágakat és a tömegfogyasztás érdekeit szolgáló ágazatokat helyezte előtérbe. A programban a nyersanyagok belföldi feldolgozása szerepelt célként.",
fun:"A Gömbös-kormány a Nemzeti Munkaterv programmal próbált új irányt adni a válságból kilábaló gazdaságnak."}),
q("hp10","plusz","Gondolkodtató","egy","a kormányzói jogkör bővítése","Hogyan változott a kormányzó jogköre a világválság után?",{
v:["Kiterjesztették halasztó vétóját, utódját ő ajánlhatta, a felsőház valódi vétójogot kapott", "A kormányzó lemondott a vétójogáról, és az országgyűlés választotta az utódját is", "A kormányzót az országgyűlés bármikor felelősségre vonhatta, és leválthatta a tisztségéből", "A kormányzó jogkörét megszüntették, és a hatalom teljesen a miniszterelnökre szállt át"],
tamp:"A szélsőjobb ellen a kormányzó szerepe nőtt.",
magy:"A világválság után megerősödő szélsőjobboldali mozgalmakkal szemben a kormányzó szerepe növekedett: halasztó vétója kiterjedt, utódját ajánlhatta, a felsőház valódi vétójogot kapott.",
fun:"A kormányzót többé nem vonhatta felelősségre az országgyűlés."}),
q("hp11","plusz","Gondolkodtató","egy","a titkos szavazás következménye","Mi lett a titkos szavazás háború előtti bevezetésének következménye?",{
v:["A szélsőjobboldali pártok előretörése","A kormánypárt azonnali bukása és a szociáldemokraták győzelme","A kommunisták törvényessé válása és kormányba lépése","A választójog újabb szűkítése és az ellenzék kizárása"],
tamp:"A nyílt szavazás addig akadályozta az ellenzék erősödését.",
magy:"A nyílt szavazás sokáig sikeresen akadályozta az ellenzéki erők megerősödését. A háború előtti titkos szavazás bevezetése a szélsőjobb előretörését eredményezte.",
fun:"A titkos szavazást többszöri ígéret után vezették be."}),
q("hp12","plusz","Forrás + ismeret","egy","a rendtörvény","Kik ellen irányult elsősorban a rendtörvény?",{forrasSzoveg:"az állam és társadalom törvényes rendjének erőszakos felforgatására",forrasJel:EREDETI("Az 1921-es rendtörvény első paragrafusa"),
v:["A kommunisták és a rend erőszakos megdöntését hirdető mozgalmak ellen","A liberális polgári pártok ellen, akik szabad választást követeltek","A nemesség és a legitimisták ellen, akik a királyt akarták visszahozni","A parasztság ellen, mert a földosztást kívánták"],
tamp:"A kommunista párt illegális volt.",
magy:"A törvény a fennálló rend erőszakos megdöntésére irányuló szervezkedést büntette, ezt a kommunisták ellen folyamatosan alkalmazták.",
fun:"A szélsőjobboldali pártokat is feloszlathatták a rendtörvény alapján."}),

q("hp13","nehez","Forrás + ismeret","egy","Gömbös társadalomképe","Gömbös Gyula 1930-ban a „történelmi osztály” utánpótlásáról beszélt. Mit mutat a részlet az elképzeléséről?",{e:true,forrasSzoveg:"a polgári osztály és a parasztság folytonos nevelésével, oktatásával, fegyelmezésével",forrasJel:EREDETI("Gömbös Gyula, 1930"),
v:["Az elit mellé a polgárságból és a parasztságból akart új vezető réteget nevelni", "A hagyományos földbirtokos elitet teljesen fel akarta számolni az egész országban", "A társadalmi mobilitást megakadályozva a rendi tagozódást akarta fenntartani továbbra is", "A parasztságot és a polgárságot kizárta az állami irányításból és a közéletből is"],
tamp:"A „történelmi osztály” a hagyományos, nemesi eredetű vezető réteg.",
magy:"Gömbös szerint a történelmi osztály nem a mai életre nevelte gyermekeit, ezért a polgári osztály és a parasztság nevelésével kellett új utánpótlást teremteni. Beszéde a hagyományos elit kritikáját és új, fegyelmezett vezető réteg igényét mutatja.",
fun:"Gömbös a hagyományos politikai elittel szemben a „nemzeti egység” gondolatát hirdette."}),
q("hp14","nehez","Forrás + ismeret","egy","a szélsőjobb programja","Mit mutat a részlet a szélsőjobboldal elképzeléseiről?",{forrasSzoveg:"a Hungária Egyesült Földek államrendszerében",forrasJel:EREDETI("A Nemzet Akaratának Pártja (a Nyilaskeresztes Párt elődje) programja, 1935"),
v:["Magyar vezetésű, a történelmi területre épülő államot, a nemzetiségek önkormányzatával", "A trianoni határok békés, nemzetközi elismerését, minden nemzet egyenjogúságával", "Magyarország beolvasztását egy dunai köztársasági szövetségbe, magyar vezetés nélkül", "A trianoni béke megtartását és a kisantanttal való szövetséget"],
tamp:"A „Magyarföld” szó a magyar vezető szerepre utal.",
magy:"A szélsőjobboldal a teljes revíziót és egy magyar vezette „Hungária Egyesült Földek” létrehozását követelte, szemben a kormány hivatalos etnikai revíziós vonalával.",
fun:"A nyilasok programját hungarizmusnak nevezték."}),
q("hp15","nehez","Gondolkodtató","sorrend","a revízió lépései","Állítsd időrendbe!",{
elemek:["Gömbös Gyula miniszterelnöksége kezdődik","Gömbös halála","A Győri program meghirdetése","Az első bécsi döntés","Kárpátalja visszacsatolása"],
tamp:"Az első bécsi döntés és Kárpátalja két egymás utáni lépés.",
magy:"1932 – 1936 – 1938. március – 1938. november – 1939. március.",
fun:"A revíziós sikerek a német támogatásnak és a nyugati hatalmak engedékenységének köszönhetők."})
]});
})();
