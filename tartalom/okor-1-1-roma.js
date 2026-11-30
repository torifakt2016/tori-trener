/* Róma: a köztársaság működése, Caesar és Augustus (1.1)
   level: alap | plusz | nehez ; e: emelt szintű ; forrasKell: forrás + ismeret ; tudas: a "Mi nem ment?" listába
   Az e nélküli kérdések a középszintesek eredményébe is beszámítanak. */
(()=>{
const TOR="Gyakorlásra írt élethelyzet (nem történeti forrás)";
const OSSZ=s=>"Összefoglalás, nem szó szerinti idézet – "+s;
const EREDETI=s=>"Eredeti részlet – "+s;
const ALLAMKEP={kep:"img/roma-allam.jpg",kepAlt:"Ábra a római köztársaság társadalmáról és államszervezetéről a Kr. e. 4. században: senatus, tisztségviselők és népgyűlések",kepFelirat:"A római köztársaság államszervezete a Kr. e. 4. században (9. évf. tankönyv, 45. o.)"};
const PRINCKEP={kep:"img/principatus.jpg",kepAlt:"Ábra Augustus hatalmi rendszeréről: a princeps, alatta a köztársasági hagyományok és az egyeduralom intézményei",kepFelirat:"Augustus hatalmi rendszere (9. évf. tankönyv, 48. o.)"};
const q=(id,szint,fajta,tipus,tudas,k,x)=>({id,szint,fajta,tipus,tudas,k,...x,...(x.forrasSzoveg&&fajta.startsWith("Forrás")?{forrasKell:true}:{})});

/* ============ 1. modul ============ */
MODULOK.push({id:"roma-a",tema:"1.1-roma",cim:"A köztársaság államszervezete és működése",forras:"9. évf. tankönyv, 44–46. o.",kerdesek:[
q("r01","alap","Lexika","egy","Patríciusok és plebejusok","Kik voltak a patríciusok a köztársaság kezdetén?",{
 v:["az ősi római nemzetségek tagjai","a nemzetségeken kívüli parasztok, kézművesek és kereskedők","a meghódított tartományok szabad lakói","a legfeljebb egy évre választott hivatalnokok"],
 tamp:"A szó a latin „atya” (pater) szóval rokon. Gondolj a származásra!",
 magy:"A patríciusok az ősi római nemzetségek tagjai voltak. A nemzetségekbe nem tartozó köznép, a plebejusok kezdetben nem rendelkeztek politikai jogokkal.",
 fun:"A magyar „patrícius” szót ma is használják előkelő, régi polgárcsaládok tagjaira."}),
q("r02","alap","Lexika","par","A három népgyűlés rendező elve (vérségi, vagyoni, területi)","Melyik népgyűlés milyen elv szerint szerveződött?",{
 parok:[["comitia curiata","vérségi (származási) elv"],["comitia centuriata","vagyoni elv"],["comitia tributa","területi elv"]],
 tamp:"A curiák nemzetségekből álltak. A centuria katonai egység is volt, a katonák pedig vagyonuk szerint szerelték fel magukat. A tribus területi egység lett.",
 magy:"A comitia curiata a nemzetségekre (vérségi elv), a comitia centuriata az öt vagyoni osztályra (vagyoni elv), a comitia tributa a lakóterületekre (területi elv) épült.",
 fun:"A „tribunus” szó is a latin tribus (törzs) szóból származik."}),
q("r03","alap","Ábra + ismeret","egy","A comitia centuriata és a vagyonosak befolyása","Az ábra szerint a consulokat a comitia centuriata választotta. Miért kedvezett ez a leggazdagabbaknak? Az ábra mellé hívd segítségül az ismereteidet!",{...ALLAMKEP,
 v:["Vagyoni osztályok szerinti csoportokban szavaztak, és az első osztálynak több szavazata volt, mint a többi négynek együtt.","A népgyűlésen csak az első vagyoni osztály tagjai szavazhattak, a többi négy osztály polgárai legfeljebb tanácskozási joggal, szavazat nélkül vehettek részt rajta.","Minden polgár egyenként szavazott, de a nem patrícius származású polgárok szavazata a törvény szerint csak feleannyit ért, mint a patríciusoké.","A népgyűlés csak azokra a jelöltekre szavazhatott, akiket a censorok a leggazdagabb családok tagjai közül előzetesen consullá neveztek ki."],
 tamp:"Nem egyenként számolták a szavazatokat, hanem csoportonként (centuriánként).",
 magy:"A comitia centuriata minden polgár gyűlése volt, de centuriánként szavaztak. Az első vagyoni osztálynak több szavazata volt, mint a többi négynek, így a legvagyonosabbak dönthettek.",
 fun:"Mivel először a leggazdagabb csoportok szavaztak, a szegényebbekre sokszor már sor sem került: addigra eldőlt a dolog."}),
q("r04","alap","Lexika","csoport","A főbb római tisztségek: consul, senatus, dictator, néptribunus","Melyik leírás melyik tisztségre vagy testületre illik?",{
 csoportok:["consul","senatus","dictator","néptribunus"],
 elemek:[["Ketten voltak, egyenrangúak; ők az állam és a hadsereg vezetői.",0],["Kezdetben 300 tagú testület; dönt a külügyekben, ellenőrzi a hivatalnokokat.",1],["Végveszélyben nevezik ki, legfeljebb fél évre.",2],["A plebejusok érdekeit védi, vétójoga van.",3]],
 tamp:"Figyelj a számokra: 2, 300, legfeljebb 6 hónap.",
 magy:"A két consul az állam és a hadsereg élén állt. A senatus a külügyeket irányította és ellenőrizte a hivatalnokokat. A dictator rendkívüli, rövid idejű teljhatalmat kapott. A néptribunus vétóval védte a plebejusokat.",
 fun:"A latin „veto” jelentése: tiltom. Ma is így hívják azt a jogot, amellyel egy döntés megakadályozható."}),
q("r05","alap","Forrás + ismeret","egy","A hivatalviselés alapelve: korlátozott időtartam","Melyik köztársasági alapelvet sértette meg Caesar a forrás alapján?",{
 forrasSzoveg:"„nyíltan bevallott zsarnoki uralmat jelentett”",
 forrasJel:EREDETI("Plutarkhosz, a Caesarnak megszavazott hatalomról (érettségi feladatsor fordításában). A történetíró szerint ez a hatalom ráadásul végleges is volt."),
 v:["a tisztség időbeli korlátozását","a vérségi elvet","a censorok vagyonbecslési jogát","a plebejusok és patríciusok házassági tilalmát"],
 tamp:"A jelmagyarázatban szereplő „végleges” szó a kulcs. Mire volt jó a dictatornál a határidő?",
 magy:"A köztársaságban a hivatalokat időben korlátozták (a dictator legfeljebb fél évig volt hivatalban), hogy senki se kaphasson királyi hatalmat. Caesar örökös dictator lett.",
 fun:"Majdnem ugyanez a feladat szerepelt a 2023. őszi középszintű írásbelin."}),
q("r06","alap","Helyzet + ismeret","egy","A néptribunus vétójoga","A senatus olyan határozatot hoz, amely súlyosan sérti a plebejusok érdekeit. Ki akadályozhatja meg jogszerűen, pusztán a tiltakozásával?",{
 forrasSzoveg:"Egy plebejus parasztot fenyeget az új határozat. A határozat még nem lépett életbe.",forrasJel:TOR,
 v:["a néptribunus","a quaestor","a censor","a praetor"],
 tamp:"Melyik tisztséget hozták létre kifejezetten a köznép védelmére?",
 magy:"A néptribunus vétójoggal érvényteleníthette a senatus (sőt a többi tisztségviselő) döntéseit. A quaestor a pénzügyekkel, a censor a vagyonbecsléssel és a senatus névjegyzékével, a praetor az igazságszolgáltatással foglalkozott.",
 fun:"A néptribunus személyét szentnek és sérthetetlennek tekintették: aki bántotta, súlyos vallási bűnt követett el."}),
q("r07","alap","Lexika","beir","Róma alapításának hagyomány szerinti éve (Kr. e. 753)","Melyik évben alapították Rómát a hagyomány szerint?",{
 valasz:["753"],minta:"Kr. e. 753",szam:true,
 tamp:"A Kr. e. 8. század közepén, a hagyomány pontos évet is megad: hétszáz-valahány.",
 magy:"A hagyomány szerint Rómát Kr. e. 753-ban alapították. Ez hagyomány, nem pontosan bizonyítható történelmi adat.",
 fun:"A rómaiak a város alapításától is számolták az éveket. Latin rövidítése: a. u. c. (ab urbe condita)."}),
q("r08","alap","Lexika","beir","A köztársaság kezdete (Kr. e. 510)","Mikor kezdődött Rómában a köztársaság (a királyság bukása)?",{
 valasz:["510"],minta:"Kr. e. 510",szam:true,
 tamp:"Ugyanabban az időben, amikor Athénban az utolsó türannoszt elűzték.",
 magy:"Kr. e. 510-ben elűzték az utolsó királyt, és kezdetét vette a köztársaság. A korlátozott idejű, több személy által viselt tisztségek a királyság visszatérését akarták megakadályozni.",
 fun:"A hagyomány szerint a köztársaság egyik első consulja Lucius Junius Brutus volt. A Caesart meggyilkoló egyik Brutus az ő nemzetségéhez tartozott."}),
q("r09","plusz","Forrás + ismeret","egy","A tekintély elve a köztársaságban (Cicero)","Melyik intézmény működése tükrözi legjobban Cicero gondolatát?",{
 forrasSzoveg:"„A viszonyokat nem a személyek száma, hanem tekintélye alapján kell megítélni.”",
 forrasJel:EREDETI("Cicero, római államférfi, Kr. e. 1. század"),
 v:["a comitia centuriata, ahol a vagyonosak csoportjai kerültek túlsúlyba","az athéni népgyűlés, ahol a megjelent polgárok szavazata vagyonuktól függetlenül egyenlő súllyal esett latba","a néptribunus tisztsége, amelynek tekintélyét a mögötte álló plebejus tömegek nagy létszáma adta","a tisztségviselők sorsolása, amely a vagyontól és a tekintélytől függetlenül juttatott hivatalhoz polgárokat"],
 tamp:"Hol számított többet, hogy KI szavaz, mint az, hogy HÁNYAN?",
 magy:"A comitia centuriatában a kisebb létszámú, de vagyonos első osztály több szavazattal rendelkezett, mint a nagyszámú többi. A tekintély (és a vagyon) tehát felülírta a puszta létszámot.",
 fun:"Cicero maga nem régi előkelő családból származott: „új emberként” (homo novus) jutott el a consuli tisztségig."}),
q("r10","plusz","Gondolkodtató","sorrend","A plebejusok jogegyenlőségének folyamata","Tedd logikus időrendbe a plebejusok küzdelmének állomásait!",{
 elemek:["Létrejön a néptribunus tisztsége.","Írásba foglalják a törvényeket (XII táblás törvények).","Plebejus is lehet consul, sőt az egyik consulnak annak kell lennie.","A plebejus népgyűlés határozatai senatusi jóváhagyás nélkül is érvényesek."],
 tamp:"Először védelmet szereztek, utána jogbiztonságot, majd hozzáférést a hatalomhoz, végül saját törvényhozást.",
 magy:"Néptribunus (Kr. e. 494) → XII táblás törvények (Kr. e. 451–450) → plebejus consul (Kr. e. 367) → a plebejus gyűlés törvényei senatus nélkül is érvényesek (Kr. e. 287). A jogegyenlőség több mint két évszázad alatt alakult ki. Az évszámokat nem kell bemagolni, a folyamat logikája a fontos.",
 fun:"A XII táblás törvényeket a hagyomány szerint nyilvánosan kiállították. Cicero visszaemlékezése szerint gyerekkorában még kívülről tanulták őket."}),
q("r11","plusz","Lexika","egy","A censor feladata","Melyik tisztségviselő törölhetett valakit a senatus névjegyzékéből, és ő sorolta a polgárokat vagyoni osztályokba?",{e:true,
 v:["a censor","a quaestor","a praetor","a dictator"],
 tamp:"A magyar „cenzor” szó is tőle ered.",
 magy:"A censorok vagyonbecslést tartottak, besorolták a polgárokat, és összeállították a senatus névjegyzékét. Ezzel nagy tekintélyük lett az erkölcsök felett is.",
 fun:"Cato censor olyan szigorú volt, hogy a tankönyv szerint kizárt a senatusból egy senatort, aki nyilvánosan megölelte a feleségét."}),
q("r12","plusz","Forrás + ismeret","tobb","Római és athéni politikai eszmény: Cato leírása","Melyik megállapítás igaz a forrás ÉS az ismereteid alapján? Több jó válasz is van!",{
 forrasSzoveg:"„ugyanabból a kenyérből eszik, és ugyanabból a borból iszik”",
 forrasJel:EREDETI("Plutarkhosz Cato censorról: a cselédeivel étkezett így, miután a fórumon mások ügyeit intézte, majd vidéki birtokán egyszerű ruhában dolgozott."),
 jo:["A leírás az egyszerűséget és a munkát erényként mutatja be.","A forrás szerint Cato a közügyek mellett saját birtokán is dolgozott.","A szerző jóval Cato kora után élt, ezért nem lehetett szemtanú."],
 rossz:["A részlet bizonyítja, hogy a cselédek politikai jogokat kaptak.","A részlet szerint Cato fizetést kapott hivataláért, ezért élhetett egyszerűen.","A leírásból kiderül, hogy minden római előkelő így élt."],
 tamp:"Három jó válasz van. Plutarkhosz a Kr. u. 1–2. században írt, Cato a Kr. e. 3–2. században élt. Egy példaképről szóló leírás nem szól mindenkiről.",
 magy:"A közös étkezés a munkát és az egyszerűséget eszményíti, de nem jelent jogegyenlőséget. A római tisztségviselők nem kaptak fizetést. Plutarkhosz nagyjából két és fél évszázaddal Cato után írt, ezért mások beszámolóira támaszkodott.",
 fun:"Cato mezőgazdasági szakkönyvet is írt; ez a legrégebbi ránk maradt latin prózai mű."}),
q("r13","nehez","Gondolkodtató","csoport","A római államszervezet fékei: melyik elv melyik helyzetben érvényesül","Minden helyzetben a köztársaság egyik fékje működik. Melyik?",{
 csoportok:["kollegialitás","időbeli korlát","vétójog","senatusi ellenőrzés"],
 elemek:[["Az egyik consul hadjáratot tervez, a másik érvényteleníti a döntését.",0],["Egy népszerű consul a következő évben is maradna, de nem választhatják újra.",1],["Egy plebejusokat sújtó intézkedést a köznép választott védelmezője egy szóval leállít.",2],["Egy lejárt hivatali idejű magistratusnak a testület előtt kell számot adnia a pénzről, amellyel gazdálkodott.",3]],
 tamp:"A kollegialitásnál AZONOS rangú társ lép fel. A vétó itt a néptribunusé. A senatus a hivatalnokok ellenőrzője.",
 magy:"A kollegialitás: ugyanazt a hivatalt többen viselik, és egymást fékezik. Az időkorlát a hatalom tartóssá válását gátolja. A néptribunusi vétó a plebejusokat védi. A senatus a magistratusokat ellenőrzi.",
 fun:"Fontos árnyalat: a consulok is megtilthatták egymás intézkedését. Az érettségin azonban a „vétó” szó hallatán elsősorban a néptribunusra gondolj."}),
q("r14","nehez","Forrás + ismeret","egy","A néptribunus sérthetetlensége és annak határa","Mi következik a gondolatmenetből?",{
 forrasSzoveg:["„A néptribunus személye szent és sérthetetlen”",
  "A szerző szerint a tribunus azért az, mert a népnek van szentelve. Ha viszont maga fordul a nép ellen, és akadályozza a szavazását, elveszíti méltóságát. Ha nem fordul ellene, akkor még súlyos, az államot károsító tettekkel sem veszítené el."],
 forrasJel:[EREDETI("Plutarkhosz"),OSSZ("Plutarkhosz gondolatmenete tovább (9. évf. tankönyv, 45. o.)")],
 v:["A sérthetetlenség nem a személynek jár, hanem a feladatnak: a nép képviseletének.","A sérthetetlenség a személynek jár: a megválasztott tribunus hivatali ideje alatt a néppel szemben is bármit megtehet.","A tribunus méltóságát a senatus adja, ezért csak a senatus döntheti el, hogy hűtlen lett-e a hivatásához.","A tribunus akkor veszíti el méltóságát, ha az állam épületeit vagy hadi felszereléseit bármilyen módon megkárosítja."],
 tamp:"Mi a feltétele annak, hogy valaki megtartsa a méltóságát? A hivatalnak vagy az embernek jár a védelem?",
 magy:"A gondolatmenet a védelmet a feladathoz köti: a tribunus a népért van. Aki a nép ellen fordul, a saját jogalapját szünteti meg. Hasonló érvvel mozdítottak el a Kr. e. 2. században egy tribunust, ami veszélyes precedens lett.",
 fun:"Tiberius Gracchus Kr. e. 133-ban leváltatta tribunustársát, aki megvétózta a földreformját. Ellenfelei ezt a törvények megsértésének tartották."}),
q("r15","nehez","Gondolkodtató","egy","Róma nem volt mai értelemben vett demokrácia","Egy diák ezt írja: „Rómában demokrácia volt, mert a hivatalnokokat választották.” Melyik a legerősebb cáfolat?",{
 forrasSzoveg:"„a hatalom még sincs a szegények és a tömegek kezében”",
 forrasJel:EREDETI("Cicero, Kr. e. 1. század (arról, hogy a szavazásból egyetlen polgár sincs kizárva)"),
 v:["A választás önmagában kevés: a vagyonosok szavazata többet ért, a gyűlés nem módosíthatta a javaslatokat, a nők és rabszolgák pedig ki voltak zárva.","A választás önmagában valóban elég a demokráciához, de Rómában a consulokat nem választották, hanem a senatus nevezte ki őket saját tagjai közül, a népgyűlés megkérdezése nélkül.","A plebejusok a köztársaság egész ideje alatt ki voltak zárva a népgyűlésekből, ezért a tisztségviselőket kizárólag a patrícius nemzetségek tagjai választhatták meg maguk közül.","Cicero szerint a szegény polgárok egyáltalán nem szavazhattak, a vagyonosok pedig minden javaslatot szabadon átírhattak, tehát a döntés eleve csak egy szűk réteg kezében volt."],
 tamp:"Figyelj: Cicero szerint senki sincs kizárva a szavazásból, a hatalom MÉGSEM a tömegé. Hogyan lehet ez?",
 magy:"A részletből épp az derül ki, hogy a szavazás joga és a tényleges hatalom elvált. A centuriánkénti szavazás a vagyonosoknak kedvezett, a résztvevők csak a beterjesztett javaslatról szavazhattak, nem volt általános választójog és mai értelemben vett népképviselet.",
 fun:"A mai „szenátus” szó római örökség, de a mai szenátorokat a választók küldik, a rómaiak tagságáról a censorok döntöttek."})
]});

/* ============ 2. modul ============ */
MODULOK.push({id:"roma-b",tema:"1.1-roma",cim:"A köztársaság válsága és Caesar",forras:"9. évf. tankönyv, 46–48. o.",kerdesek:[
q("r21","alap","Gondolkodtató","sorrend","A parasztkatonaság válsága és a zsoldoshadsereg","Rakd ok-okozati láncba a hadsereg válságát!",{
 elemek:["Róma hadjáratai egyre hosszabbak és távolibbak lesznek.","A katonáskodó parasztok nem tudják művelni földjüket, sokan tönkremennek.","A vagyontalanná váltakat nem lehet sorozni, csökken a hadsereg létszáma.","Földnélkülieket is felvesznek: zsoldoshadsereg jön létre."],
 tamp:"A kiindulópont a terjeszkedés, a végpont a megoldás.",
 magy:"A régi hadsereg földdel rendelkező, katonaköteles parasztokból állt. A hosszú háborúk tönkretették őket, ezért a létszám csökkent. A megoldás a földnélkülieket is alkalmazó zsoldoshadsereg lett.",
 fun:"Az új típusú katona a hadvezérétől várta a zsoldot és leszereléskor a földet, ezért gyakran hozzá volt hűségesebb, nem a köztársasághoz."}),
q("r22","alap","Gondolkodtató","egy","Miért veszélyeztette a zsoldoshadsereg a köztársaságot","Miért lett politikailag veszélyes a zsoldoshadsereg?",{
 v:["A katonák megélhetése és jutalma a hadvezérüktől függött, így ő a saját céljaira is használhatta őket.","A zsoldosok többsége idegen volt, akinek nem fűződött érdeke Róma sorsához, ezért a katonák rendszeresen átálltak a külső ellenséghez.","A zsoldot a néptribunusok fizették, így a légiók a plebejusok fegyveres erejévé váltak, és a senatus ellen fordították őket.","A zsoldossereg fenntartása a senatus kezébe adta a hadvezérek kinevezését és jutalmazását, így a testület hatalma korlátlanná vált."],
 tamp:"Kitől remélt a nincstelen katona földet és pénzt?",
 magy:"A vagyontalan katona jövője a hadvezérén múlt. A nagy hadvezérek így személyükhöz hű hadsereggel rendelkeztek, és fegyveres erővel is beavatkozhattak a politikába. Ebből polgárháborúk lettek.",
 fun:"Az „imperator” eredetileg győztes hadvezért megillető cím volt; ebből ered több nyelv „császár, uralkodó” jelentésű szava."}),
q("r23","alap","Lexika","egy","A provincia fogalma","Mit jelentett a „provincia” a római államban?",{
 v:["Itálián kívüli, Róma által meghódított és helytartó által irányított tartományt","Itálián belüli szövetséges várost, amelynek lakói teljes római polgárjoggal rendelkeztek","a határ mentén húzódó, őrtornyokkal és táborokkal megerősített római védelmi vonalat","független szomszédos államot, amely szerződés alapján katonákat küldött Rómának"],
 tamp:"Caesar „…i helytartóként” szerzett pénzből törlesztette adósságait.",
 magy:"A provincia a meghódított, helytartó által irányított tartomány. A hadsereg nagy egysége a légió volt.",
 fun:"A francia Provence tájegység neve is innen ered: a rómaiaknak egyszerűen „a provincia” volt."}),
q("r24","alap","Forrás + ismeret","egy","A tisztségek megszerzése: korrupció a köztársaság végén","Milyen visszásságra utal a forrás?",{
 forrasSzoveg:["„Rábírták hát Bibulust, ígérjen ő is ugyanakkora összeget”",
  "Caesar pénzes jelölttársat keresett a consulválasztáson. Ellenfelei megijedtek, ezért a saját emberüket is ugyanekkora ígéretre biztatták; végül Bibulust is megválasztották Caesar mellé."],
 forrasJel:[EREDETI("Suetonius, Kr. u. 1–2. század (érettségi feladatsor fordításában)"),OSSZ("a szövegkörnyezet")],
 v:["a szavazatok megvásárlására (korrupcióra)","a consuli tisztség örökletessé válására","a néptribunusi vétó eltörlésére","arra, hogy a nők is szavazhattak"],
 tamp:"Mire kellhetett a jelölteknek ennyi pénz a választás előtt?",
 magy:"A jelöltek a szavazóknak ígért pénzzel vásároltak támogatást. A tisztségviselők választását a köztársaság idején sokszor kísérte megvesztegetés és utcai erőszak.",
 fun:"A latin „candidatus” (jelölt) szó a fehér (candidus) tógára utal, amelyet a jelöltek viseltek."}),
q("r25","alap","Forrás + ismeret","egy","Az első triumvirátus veszélye a köztársaságra","Miért volt veszélyes a forrásban leírt szövetség a köztársaságra nézve?",{
 forrasSzoveg:"„hogy Rómában semmi ne történhessék, amit hármuk közül akár egy is nem akarna”",
 forrasJel:EREDETI("Suetonius arról, hogy Caesar szövetségre lépett Pompeiusszal és Crassusszal"),
 v:["Három magánember titkos megegyezése a törvényes intézmények fölé került.","A szövetség három consult állított az állam élére a törvény szerint.","A szövetség a senatust törvényesen feloszlatta.","A három férfi a népgyűlés választott bizottságaként hozta a törvényeket."],
 tamp:"Ki adott felhatalmazást erre a szövetségre?",
 magy:"A triumvirátus titkos, törvényen kívüli szövetség volt. Ha három ember bármit megakadályozhat, akkor a senatus, a népgyűlés és a tisztségviselők döntése másodlagossá válik.",
 fun:"A triumvirátus latinul „három férfi” szövetsége. A második triumvirátust (Octavianus, Antonius, Lepidus) már törvény is elismerte."}),
q("r26","alap","Lexika","beir","Caesar meggyilkolásának éve (Kr. e. 44)","Melyik évben ölték meg Julius Caesart?",{
 valasz:["44"],minta:"Kr. e. 44",szam:true,
 tamp:"Március idusán, a Kr. e. 1. század közepe után, két egyforma számjegy.",
 magy:"Caesart Kr. e. 44. március 15-én gyilkolta meg a senatorok egy köztársaságpárti csoportja.",
 fun:"A rómaiak a hónap közepét „idus”-nak hívták. A „március idusa” azóta a baljós nap jelképe lett."}),
q("r27","alap","Lexika","tobb","Caesar dictatori intézkedései","Melyek fűződnek Caesar uralmához? Több jó válasz is van!",{
 jo:["a julián naptár bevezetése","földosztás a veteránoknak","a senatus létszámának emelése, hozzá hű tagokkal","értékálló aranypénz veretése"],
 rossz:["a XII táblás törvények megalkotása","a néptribunusi tisztség létrehozása"],
 tamp:"Négy jó válasz van. A két rossz jóval korábbi: a plebejusok jogegyenlőségért vívott küzdelmének része.",
 magy:"Caesar naptárreformot hajtott végre, földet osztott a veteránoknak, aranypénzt veretett, és hozzá hű emberekkel bővítette a senatust. Az intézkedések egy része az állam működését javította, más része a saját hatalmát erősítette.",
 fun:"A július hónap Julius Caesar nevét viseli."}),
q("r28","alap","Forrás + ismeret","egy","Caesar meggyilkolásának oka","Mi volt az összeesküvők fő politikai indítéka?",{
 forrasSzoveg:"„merénylői úgy hajszolták, akár egy halálos csapásokkal megsebzett vadat”",
 forrasJel:EREDETI("Plutarkhosz a senatusban elkövetett merényletről"),
 v:["Meg akarták akadályozni, hogy az egyeduralom tartóssá váljon, és vissza akarták állítani a köztársaságot.","Azt akarták elérni, hogy Caesar helyett egy másik hadvezér kapjon örökös, immár a senatus által ellenőrzött teljhatalmat.","A plebejusok megszerzett jogait akarták eltörölni, hogy a tisztségeket ismét csak patríciusok viselhessék.","A galliai hódítások folytatását követelték, mert Caesar a békekötéssel ártott a senatorok vagyoni érdekeinek."],
 tamp:"A részlet a módot írja le, az indítékot neked kell hozzátenned. Mi lett Caesar utolsó tisztsége?",
 magy:"A köztársaságpárti senatorok az örökös dictatorrá lett Caesarban a köztársaság végét látták. A forrás a merénylet lefolyásáról tudósít; az okot háttérismeretből tudjuk.",
 fun:"A merénylet nem hozta vissza a köztársaságot: újabb polgárháborúk következtek, és végül Caesar örököse került hatalomra."}),
q("r29","plusz","Lexika","par","Caesar és a triumvirátus szereplői","Párosítsd a személyt a hozzá tartozó leírással!",{e:true,
 parok:[["Pompeius","a keleti hadjáratok és a kalózok legyőzője, később Caesar ellenfele"],["Crassus","az első triumvirátus harmadik tagja, a polgárháború előtt meghalt"],["Spartacus","a nagy rabszolgafelkelés vezetője, korábban gladiátor"]],
 tamp:"Spartacust Crassus és Pompeius is segített legyőzni, de ő nem volt a triumvirátus tagja.",
 magy:"Az első triumvirátust Caesar, Pompeius és Crassus alkotta (Kr. e. 60). Crassus halála után Pompeius a senatushoz közeledett, és Caesar ellenfele lett.",
 fun:"A polgárháborúban alulmaradt Pompeiust végül Egyiptomban ölték meg. A hagyomány szerint Caesar megsiratta, amikor meglátta levágott fejét."}),
q("r30","plusz","Forrás + ismeret","egy","Marius sorozatos consulsága és a köztársasági szokásjog","Mi sértette leginkább a köztársaság hagyományát abban, amit a szöveg leír?",{
 forrasSzoveg:"Plutarkhosz szerint Marius az ötödik consulsága végén a hatodikra jobban vágyott, mint más az elsőre, ezért saját természete ellenére is a nép kegyét kereste.",
 forrasJel:OSSZ("Plutarkhosz Mariusról"),
 v:["Ugyanaz az ember halmozta és egymás után viselte az évekre korlátozott legfőbb tisztséget.","Egy consul egyáltalán nem szólíthatta meg a népet.","A consulságot csak patrícius viselhette, Marius ezért nem pályázhatott volna másodszor.","A consulokat nem választhatta a népgyűlés."],
 tamp:"Hányadik consulságáról van szó? Mi volt a szabály az újraválasztásról?",
 magy:"A hivatalokat egy évre kapták, és a viselőjüket a következő évre nem lehetett újraválasztani. A sorozatos consulság azt mutatja, hogy a fékek a válság idején már nem működtek.",
 fun:"Marius összesen hétszer volt consul. Az ő nevéhez kötik a vagyontalanok tömeges toborzását is."}),
q("r31","plusz","Forrás + ismeret","egy","Az önkény mint politikai eszköz (Sulla)","Mi volt Sulla célja a leírt jelenettel?",{
 forrasSzoveg:"Sulla a Circusba gyűjtetett mintegy hatezer embert, a senatust pedig a közeli templomba hívta. Beszéde alatt katonái ölni kezdték a foglyokat. A megrémült senatoroknak nyugodtan azt mondta: ne törődjenek a zajjal.",
 forrasJel:OSSZ("Plutarkhosz Sulláról (9. évf. tankönyv, 47. o.)"),
 v:["Megfélemlíteni a senatust, hogy ne merjen ellenszegülni.","Tájékoztatni a senatust egy törvényes bírósági ítéletről.","A néptribunusok vétójogát ünnepélyesen megerősíteni.","Bemutatni, hogy a senatus irányítja a hadsereget."],
 tamp:"Miért éppen akkor és ott történt, ahol a senatorok hallhatták?",
 magy:"Sulla az erőszakot politikai üzenetként használta. Ellenfeleit törvényes ítélet nélkül, feketelisták (proskripció) alapján is megölette. A köztársaság védelmét hirdette, közben annak szabályait rombolta le.",
 fun:"Sulla dictatorként nem tartotta meg örökre a hatalmat: lemondott, és magánemberként halt meg."}),
q("r32","plusz","Gondolkodtató","csoport","A köztársaság válságának okai és tünetei","A felsorolt jelenségek közül melyik társadalmi-katonai, és melyik államszervezeti gond?",{
 csoportok:["társadalmi-katonai gond","az államszervezet gondja"],
 elemek:[["Sok katonáskodó paraszt tönkremegy.",0],["A városállamra szabott hivatalrendszer nem bírja a birodalom irányítását.",1],["Rómában tömegeknek kell ingyengabonát juttatni.",0],["A rövid hivatali idő és a vétójog gátolja a reformokat.",1]],
 tamp:"Az államszervezeti gondoknál az intézmények szabályai a probléma forrásai.",
 magy:"A válságnak két, egymást erősítő oldala volt: a társadalmi feszültség (elszegényedés, a hadsereg gondjai, ellátás) és a kisvárosra szabott intézmények alkalmatlansága egy mediterrán birodalom irányítására.",
 fun:"Ami korábban védőfék volt (rövid hivatali idő, vétó), a válság idején akadállyá vált. Ez tipikus „kétélű” érv egy esszében."}),
q("r33","nehez","Forrás + ismeret","csoport","Caesar tettei: melyik köztársasági normát sértették","Suetonius három esetet ír le, a negyedik ismert tény. Melyik elvet vagy intézményt sértette meg elsősorban?",{
 forrasSzoveg:["A) Consulként fegyveres erővel űzte el a Forumról a consultársát, aki ellenezte a földtörvényét.",
  "B) Amikor két néptribunus levétette a királyságra utaló szalagot a szobrát díszítő koszorúról, és megbilincseltette a koszorúzót, Caesar megfosztotta őket hivataluktól.",
  "C) A senatusba a hozzá hű embereket, köztük tartománybelieket is bevitt."],
 forrasJel:[OSSZ("Suetonius"),OSSZ("Suetonius"),OSSZ("9. évf. tankönyv, 47. o.")],
 csoportok:["kollegialitás","a néptribunus sérthetetlensége","a senatus önállósága","a hivatali idő korlátozása"],
 elemek:[["A consultárs elűzése (A)",0],["A két tribunus leváltása (B)",1],["A senatus feltöltése (C)",2],["Örökös dictatorrá választatta magát.",3]],
 tamp:"Kit ért a sérelem az egyes esetekben: a hivatali társat, a nép védelmezőit, egy testületet, vagy egy időbeli szabályt?",
 magy:"A consultárs elűzése a kollegialitást, a tribunusok leváltása a néptribunusi sérthetetlenséget, a senatus feltöltése a testület önállóságát, az örökös dictatura az időkorlátot sértette. Egy-egy lépés külön-külön is súlyos, együtt egyeduralmat jelentettek.",
 fun:"Suetonius szerint abban az évben tréfásan úgy keltezték az iratokat, mintha nem Caesar és Bibulus, hanem Julius és Caesar lett volna a két consul."}),
q("r34","nehez","Forrás + ismeret","egy","Forráskritika: mit bizonyít és mit nem bizonyít egy anekdota","Mit lehet felelősen megállapítani a koszorú-eset elbeszéléséből?",{
 forrasSzoveg:"Suetonius szerint Caesar azért büntette meg a két tribunust, mert talán fájlalta, hogy a királlyá választás ötlete rosszul sült el, vagy pedig azért, mert – ahogy ő mondta – elvették tőle a lehetőséget, hogy maga utasítsa vissza a királyságot.",
 forrasJel:OSSZ("Suetonius, Kr. u. 1–2. század"),
 v:["Caesar indítéka bizonytalan: a szerző két magyarázatot is közöl, az egyiket Caesar saját szavaira hivatkozva.","A forrás bizonyítja, hogy Caesar király akart lenni, hiszen a szerző szerint a tribunusokat ezt nyíltan kimondva büntette meg.","A forrás bizonyítja, hogy Caesar nem vágyott királyságra, hiszen saját szavai szerint maga akarta azt visszautasítani.","A szerző római történetíró, ezért az indítékról írtakat szemtanú hiteles beszámolójaként, kétely nélkül elfogadhatjuk."],
 tamp:"Mire utal a „talán” és a „vagy”? Mikor élt a szerző, és mikor Caesar?",
 magy:"Suetonius maga sem dönt a két magyarázat között, és nagyjából másfél évszázaddal az események után írt. Biztosan megállapítható a tett (a tribunusok leváltása), az indíték viszont vitatható. Az esszében válaszd el a tényt az értelmezéstől!",
 fun:"A „király” (rex) szó a rómaiak szemében a köztársaság legfőbb ellenségét idézte fel."}),
q("r35","nehez","Gondolkodtató","egy","Caesar reformjainak kettős jellege","Melyik érvelés a legerősebb egy „Caesar: megmentő vagy a köztársaság sírásója?” című esszében?",{
 v:["Több intézkedése valós válságokra válaszolt (veteránok, pénz, naptár), de hatalmát olyan módon építette, amely felszámolta a köztársaság fékeit.","Caesar a köztársaság megmentője volt, hiszen naptárreformja, aranypénze és földosztása egyértelműen bizonyítja, hogy minden lépését a régi köztársasági rend helyreállítása érdekében tette meg.","Caesar csak zsarnok volt, ezért a reformjait felesleges tárgyalni: ami törvénysértő módon szerzett hatalomból született, az nem válaszolhatott az állam és a társadalom valódi gondjaira.","A köztársaság Caesar fellépéséig jól működött, a válságot egyedül az ő személyes becsvágya okozta, ezért az esszében elegendő a hatalomvágyát bizonyító tetteket időrendben felsorolni."],
 tamp:"A jó történelmi érvelés mindkét oldalt tényekkel kezeli, és nem tagadja a válságot.",
 magy:"A teljes értékű válasz egyszerre számol a reformok hasznával és az egyeduralom kiépítésével, és figyelembe veszi, hogy a válság Caesar előtt kezdődött. Az érettségi komplex feladatai éppen az ilyen árnyalt értékelést díjazzák.",
 fun:"A julián naptárt a keleti kereszténység egyes egyházai ma is használják az ünnepek kiszámításához."})
]});

/* ============ 3. modul ============ */
MODULOK.push({id:"roma-c",tema:"1.1-roma",cim:"Augustus és a leplezett egyeduralom",forras:"9. évf. tankönyv, 47–48. o.",kerdesek:[
q("r41","alap","Lexika","egy","Augustus hatalomra jutása","Hogyan jutott egyeduralomra Octavianus (a későbbi Augustus)?",{
 v:["Caesar örököseként, polgárháborúkban legyőzte Caesar gyilkosait, majd korábbi szövetségesét, Antoniust is.","A népgyűlés Caesar halála után békés körülmények között, a senatus egyetértésével azonnal örökös egyeduralkodóvá választotta.","Antoniusszal szövetségben győzte le a senatus seregét, majd társa önként lemondott, és békésen átadta neki a keleti tartományokat.","Caesar gyilkosaival kötött szövetséget Antonius ellen, és győzelme után a köztársaságpárti senatorok emelték a hatalomba."],
 tamp:"Nem békés úton történt. Kinek a nevét és örökségét vitte tovább?",
 magy:"Octavianus Caesar fogadott fia és örököse volt (vér szerint nővérének unokája). Polgárháborúk győzteseként került hatalomra.",
 fun:"A tankönyv Octavianust Caesar unokaöccsének nevezi; pontosabban Caesar nővérének unokája volt, akit Caesar végrendeletében fogadott fiává."}),
q("r42","alap","Forrás + ismeret","egy","A hadsereg szerepe Octavianus hatalomra jutásában","Mit árul el a jelenet a hatalom valódi forrásáról?",{
 forrasSzoveg:["„Majd megteszi ez, ha ti nem teszitek.”",
  "A még húszéves sem lévő Octavianus légióit Róma alá vezette. Küldöttsége a hadsereg nevében követelte neki a consulságot. Vezetőjük a senatus habozását látva a kardjára mutatva mondta a fenti mondatot."],
 forrasJel:[EREDETI("Suetonius"),OSSZ("a jelenet Suetonius alapján")],
 v:["A döntést végső soron a fegyveres erő kényszerítette ki.","A senatus teljesen szabadon, kényszer nélkül döntött.","A consulságot törvény szerint a légiók osztották ki.","A néptribunus vétója juttatta hivatalhoz Octavianust."],
 tamp:"Mire mutatott a küldöttség vezetője, miközben beszélt?",
 magy:"A kardra mutatás nyílt fenyegetés. A törvényes forma (a consuli tisztség) mögött a hadsereg ereje állt. Ráadásul Octavianus a törvényes kornál jóval fiatalabb volt.",
 fun:"Ugyanebben az évben, Kr. e. 43-ban jött létre a második triumvirátus is."}),
q("r43","alap","Forrás + ismeret","egy","A köztársaság látszata Augustus uralmában","Augustus mit akart elhitetni az önéletrajzában?",{
 forrasSzoveg:"„hatalmam viszont semmivel sem volt több, mint hivatalbeli társaimnak”",
 forrasJel:EREDETI("Augustus önéletrajza, Kr. u. 1. század (érettségi feladatsor fordításában). Előtte azt írja: tekintélyben mindenkit felülmúlt."),
 v:["hogy nem egyeduralkodó, a köztársaság rendje fennmaradt","hogy királyi hatalmat kapott, és ezt büszkén vállalja","hogy lemondott minden tisztségéről, és magánemberként élt","hogy a hadsereget ezentúl a néptribunusok vezetik"],
 tamp:"Kikhez hasonlítja magát? Mit sugall ezzel a rendszerről?",
 magy:"Augustus a köztársaság látszatát tartotta fenn: azt hangsúlyozta, hogy tisztségtársaival egyenlő. Valójában sok hatalmat egyesített, és a hadsereg is mögötte állt. Hasonló feladat volt a 2026. őszi emelt szintű írásbelin.",
 fun:"Az „augustus” (fenséges) cím nem hivatal volt, hanem megtisztelő név, amelyet a senatustól kapott."}),
q("r44","alap","Ábra + ismeret","csoport","Köztársasági formák és egyeduralmi eszközök Augustus rendszerében","Az ábra alapján sorold be: mi tartozott a köztársasági hagyományokhoz, és mi az egyeduralom támaszaihoz?",{...PRINCKEP,
 csoportok:["köztársasági hagyomány","egyeduralom támasza"],
 elemek:[["senatus",0],["consulok és quaestorok",0],["testőrség és hadsereg",1],["légiók által őrzött császári tartományok",1]],
 tamp:"Az ábra két oszlopa alul feliratot kapott.",
 magy:"A régi intézmények (senatus, consulok, népgyűlés) megmaradtak. A tényleges erőt jelentő hadsereg, testőrség, kincstár, hivatalok és a légiók állomáshelyéül szolgáló provinciák a császár kezében voltak.",
 fun:"Augustus uralmát a „Pax Romana”, a római béke kezdetének is tekintik."}),
q("r45","alap","Lexika","tobb","Augustus uralmának valódi támaszai","Mire támaszkodott valójában Augustus hatalma? Több jó válasz is van!",{
 jo:["a hadseregre","a császári testőrségre","a növekvő befolyású császári hivatalokra","a császári kincstárba folyó adókra"],
 rossz:["a nép által sorsolt esküdtbíróságokra","a cserépszavazásra"],
 tamp:"Négy jó válasz van. A két rossz az athéni demokráciához kapcsolódik.",
 magy:"Augustus a senatus felhatalmazására hivatkozott, de hatalmának alapja a hadsereg, a testőrség, a hivatalok és a pénz volt.",
 fun:"Az augusztus hónap az ő nevét viseli."}),
q("r46","alap","Forrás + ismeret","egy","Pannonia meghódítása és a dunai határ","Melyik folyó lett a forrás szerint a birodalom határa ezen a vidéken, és melyik provincia kapcsolódik ehhez a térséghez?",{
 forrasSzoveg:"„határait előbbre vittem egészen a Danuvius [Duna] folyóig”",
 forrasJel:EREDETI("Augustus önéletrajza (érettségi feladatsor fordításában). Olyan törzsek meghódításáról ír, amelyekhez előtte római sereg nem jutott el."),
 v:["a Duna – Pannonia","a Rajna – Gallia","a Duna – Hispania","a Tiberis – Itália"],
 tamp:"Melyik provincia nyúlt a mai Dunántúl területére?",
 magy:"A Dunáig kitolt határ vidékén szervezték meg Pannonia provinciát, amely a mai Dunántúlt is magában foglalta. Fontos városai voltak Aquincum (Óbuda) és Savaria (Szombathely).",
 fun:"A birodalom megerősített határvonalát limesnek hívták. Magyarország dunai szakaszán ma is láthatók őrtornyok és erődök maradványai."}),
q("r47","alap","Lexika","par","Légió, limes, provincia, polgárjog","Párosítsd a fogalmakat a jelentésükkel!",{
 parok:[["légió","a római hadsereg nagy, több ezer fős egysége"],["limes","a birodalom megerősített határvonala"],["provincia","meghódított, helytartó által irányított tartomány"],["polgárjog","a római állam teljes jogú tagjait megillető jogállás"]],
 tamp:"A limes szó a határral, a légió a katonasággal kapcsolatos.",
 magy:"Ezek a kerettanterv alapfogalmai, esszékben is érdemes pontosan használni őket.",
 fun:"A „limit” (határ) szó a latin limes rokona."}),
q("r48","alap","Lexika","beir","A császárkor első szakaszának neve: principatus","Hogyan nevezzük a császárkor első szakaszát, illetve Augustus leplezett egyeduralmi rendszerét? (egy szó)",{e:true,
 valasz:["principátus","principatus"],minta:"principátus",
 tamp:"A senatus „első embere” latinul: princeps.",
 magy:"A principatus a császárkor első szakasza (Kr. u. 1–3. század): a köztársaság formái látszólag megmaradnak. A későbbi, nyílt egyeduralom neve dominatus.",
 fun:"A „herceg” jelentésű francia és angol prince szó is a latin princepsből ered."}),
q("r49","plusz","Forrás + ismeret","tobb","Miért tudta Augustus megszilárdítani uralmát (Tacitus)","Mely magyarázatok olvashatók ki Tacitus gondolatmenetéből? Több jó válasz is van!",{
 forrasSzoveg:["„ugyan hány maradt olyan, aki a köztársaságot láthatta?”",
  "Tacitus szerint Augustus a katonákat ajándékokkal, a népet gabonával, mindenkit a békével nyerte meg. A legbátrabbak a háborúkban és a feketelistás leszámolásokban elpusztultak, a többi előkelőt gazdagság és kitüntetés jutalmazta, ha meghajolt. A hivatalok neve nem változott."],
 forrasJel:[EREDETI("Tacitus, Kr. u. 1. század"),OSSZ("Tacitus (érettségi feladatsor alapján)")],
 jo:["Akik ellenállhattak volna, nagyrészt elpusztultak.","Sokan az anyagi előnyöket és a biztonságot választották.","A régi köztársaságot kevesen ismerték már saját tapasztalatból.","A megszokott hivatalnevek megmaradtak."],
 rossz:["A hódításokból érkező rabszolgák tették népszerűvé a császárt.","A nép a germán támadásoktól való félelmében adta át a hatalmat."],
 tamp:"Négy jó válasz van. Csak azt jelöld, ami a szövegben vagy az összefoglalásban benne van, akkor is, ha egy másik állítás igaznak tűnik.",
 magy:"Tacitus több okot kapcsol össze: az ellenfelek kihalása, anyagi érdek, békevágy, a régi rend elfelejtése és a változatlan külsőségek. Hasonló feladat szerepelt a 2025. tavaszi emelt szintű írásbelin.",
 fun:"Tacitus a császárkorban maga is magas tisztségeket viselt, mégis élesen bírálta az egyeduralom hatásait."}),
q("r50","plusz","Forrás + ismeret","egy","Augustus óvatossága a senatusszal szemben","Mi magyarázza leginkább Augustus elővigyázatosságát?",{
 forrasSzoveg:"Suetonius azt írja: amikor Augustus megrostálta a senatus tagságát, állítólag ruhája alatt páncélt, oldalán kardot viselt, és széke körül tíz erős, hozzá hű senator állt.",
 forrasJel:OSSZ("Suetonius (érettségi feladatsor alapján)"),
 v:["Caesar sorsa: őt a senatorok egy csoportja ölte meg.","A törvény minden senatusülésen fegyverviselésre kötelezte az elnököt.","Attól tartott, hogy a gladiátorok elfoglalják a senatus épületét.","Pompeius serege éppen Róma felé közeledett."],
 tamp:"Mi történt néhány évtizeddel korábban a senatus ülésén?",
 magy:"A tagság megrostálása sok ellenséget szerezhetett. Caesar meggyilkolása figyelmeztetés volt. Maga a szelekció pedig azt célozta, hogy a testületben a császár hívei legyenek többségben.",
 fun:"Ez a feladat a 2024. tavaszi emelt szintű írásbelin is szerepelt. Az „állítólag” szó a forráskritika szempontjából fontos jelzés."}),
q("r51","plusz","Ábra + ismeret","egy","A légiók elhelyezése a császári és senatusi provinciákban","Az ábra szerint a légiók a császári provinciákban állomásoztak, a senatusiakban nem. Mi a legfontosabb politikai következménye ennek?",{...PRINCKEP,
 v:["A senatus által irányított tartományok helytartói mögött nem állt jelentős katonai erő, a hadsereg a császár kezében maradt.","A senatus tartományaiban nem volt szükség helytartókra, ezért ezeket a területeket közvetlenül a népgyűlés irányította, katonai erő nélkül.","A senatus a békés tartományok jövedelméből saját hadsereget tarthatott fenn, amely egyensúlyban tartotta a császár katonai erejét.","A császár lemondott a határvidéki tartományok irányításáról, és azokat a légiók maguk választotta parancsnokaira bízta."],
 tamp:"Kinek lehetett volna hadserege egy lázadáshoz?",
 magy:"A látszólag megosztott tartományi igazgatásban a katonai erő egy kézben összpontosult. Ez a köztársaság végének tanulságából következett: a saját hadsereggel rendelkező helytartó veszélyes.",
 fun:"Caesar is galliai helytartóként szerzett hozzá hű, ütőképes sereget."}),
q("r52","plusz","Gondolkodtató","sorrend","Út a köztársaság válságától Augustus egyeduralmáig (időrend)","Rakd időrendbe az eseményeket!",{e:true,
 elemek:["Létrejön az első triumvirátus.","Caesar és Pompeius polgárháborút vív.","Meggyilkolják Caesart.","Octavianus Actiumnál legyőzi Antoniust.","A senatus az „augustus” címet adományozza Octavianusnak."],
 tamp:"Évszámok: 60, 49–48, 44, 31, 27 (mind Kr. e.).",
 magy:"Kr. e. 60: első triumvirátus; 49–48: polgárháború; 44: Caesar halála; 31: actiumi csata; 27: az Augustus név, a principatus kezdete.",
 fun:"Az actiumi tengeri ütközet után Antonius és Kleopatra Egyiptomba menekült; Egyiptom hamarosan római fennhatóság alá került."}),
q("r53","nehez","Forrás + ismeret","egy","Két forrás összevetése: Augustus önképe és Tacitus értékelése","Melyik állítás írja le helyesen a két szöveg viszonyát?",{
 forrasSzoveg:["Augustus szerint a polgárháborúk lezárása után az állam irányítását a senatus és a római nép kezébe adta vissza.",
  "Tacitus szerint Augustus lassanként magához vonta a senatus, a tisztségviselők és a törvények jogkörét, és ennek senki sem szegült ellene."],
 forrasJel:[OSSZ("Augustus önéletrajza"),OSSZ("Tacitus")],
 v:["Ellentétes képet adnak a hatalom birtokosáról; Augustus a saját uralmát igazolja, Tacitus utólag, kritikusan értékel.","Lényegében ugyanazt állítják: a polgárháborúk után a senatus visszakapta a döntéseket, Augustus pedig csak a végrehajtásukról gondoskodott.","Tacitus megbízhatatlan, mert később élt, és nem lehetett szemtanú, Augustus beszámolója viszont hiteles, mert saját tetteiről ír.","A két szöveg a hatalom más-más oldaláról szól: Augustus a hadseregről, Tacitus a vallásról, ezért az állításaik nem vethetők össze."],
 tamp:"Kérdezd meg mindkét szerzőtől: ki ő, mikor ír, és mi a célja?",
 magy:"Augustus önéletrajza politikai önigazolás: a köztársaság helyreállítójaként mutatja be magát. Tacitus évtizedekkel később, bírálóan ír. A szemtanúság nem jelent elfogulatlanságot, a későbbi keletkezés pedig nem jelent automatikus megbízhatatlanságot.",
 fun:"Augustus önéletrajzának egyik legteljesebb példányát a mai Ankara egyik templomának falán, kőbe vésve őrizte meg az utókor."}),
q("r54","nehez","Forrás + ismeret","csoport","Caesar és Augustus uralmának összehasonlítása","Összehasonlító esszéhez gyűjtesz anyagot. Melyik állítás kire igaz?",{
 forrasSzoveg:["Augustus azt írja, hogy a neki a néptől és a senatustól is megszavazott dictaturát nem fogadta el.","Plutarkhosz szerint Caesar élete végéig tartó dictatori hatalmat kapott."],
 forrasJel:[OSSZ("Augustus önéletrajza"),OSSZ("Plutarkhosz")],
 csoportok:["csak Caesar","csak Augustus","mindkettő"],
 elemek:[["Nyíltan vállalta a határidő nélküli rendkívüli tisztséget.",0],["Hatalmát tartósan a köztársaság formái mögé rejtette.",1],["Polgárháború győzteseként került hatalma csúcsára.",2],["A hadsereg hatalmának fontos támasza volt.",2],["A senatus összeesküvő tagjai ölték meg.",0]],
 tamp:"A „mindkettő” kategória a hatalom megszerzéséhez és alapjához kapcsolódik. A különbség főleg a hatalom formájában van.",
 magy:"Mindketten polgárháborúk győztesei voltak, és katonai erőre támaszkodtak. Caesar nyíltan sértette a köztársasági szokásjogot (örökös dictatura), Augustus burkoltan: a dictaturát elutasította, de más tisztségeket és jogköröket halmozott. A 2023. őszi emelt szintű írásbeli komplex esszéje éppen ezt az összehasonlítást kérte.",
 fun:"Augustus több mint negyven évig vezette Rómát, és természetes halállal halt meg."}),
q("r55","nehez","Forrás + ismeret","egy","A forrás állításainak szembesítése a tényekkel (princeps és hatalom)","Augustus azt állítja, hogy nem volt több hatalma tisztségtársainál. Melyik érv cáfolja ezt a leghatásosabban?",{...PRINCKEP,
 forrasSzoveg:"„hatalmam viszont semmivel sem volt több, mint hivatalbeli társaimnak”",
 forrasJel:EREDETI("Augustus önéletrajza (érettségi feladatsor fordításában)"),
 v:["Egy-egy hivatalban lehettek társai, de ő több jogkört egyesített, és a hadsereg, a testőrség és a császári kincstár is őt szolgálta.","Augustus a valóságban egyetlen köztársasági tisztséget sem viselt, ezért hivatalbeli társai sem lehettek, a mondata tehát már formailag is teljesen értelmetlen.","Augustus korában a senatus és a népgyűlés már nem létezett, így nem maradt olyan intézmény, amelyben bárki a császár egyenrangú társa lehetett volna.","Augustus eltörölte a consuli és a quaestori hivatalt, és a feladataikat a testőrség parancsnokaira bízta, így a régi tisztségekben senki sem osztozhatott vele."],
 tamp:"Figyeld az ábra tetejét és jobb oldalát! A mondat egy-egy hivatalról beszél. Mi történik, ha az ember sokat tart egyszerre a kezében?",
 magy:"A mondat formálisan akár igaz is lehet egy-egy tisztségre, mégis megtévesztő az egész rendszerre: a hatalom a jogkörök halmozásából és a tényleges erőforrásokból adódott. Ezt nevezzük a köztársaság látszatával leplezett egyeduralomnak.",
 fun:"A „félrevezető, de nem szó szerint hamis” állítás felismerése a forráselemzés egyik leghasznosabb képessége."})
]});
})();
