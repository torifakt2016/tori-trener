/* 2.3 Egyház és kultúra – hierarchia, intézmények, szerzetesség (9. évf. tankönyv, 88–93. o.; 12. évf. 149–150. o.) */
(()=>{
const OSSZ=s=>"Összefoglalás, nem szó szerinti idézet – "+s;
const EREDETI=s=>"Eredeti részlet – "+s;
const KITALALT="Gyakorlásra írt élethelyzet (nem történeti forrás)";
const kep=(f,alt,fel)=>({kep:"img/"+f+".jpg",kepAlt:alt,kepFelirat:fel});
const q=(id,szint,fajta,tipus,tudas,k,x)=>({id,szint,fajta,tipus,tudas,k,...x,...(x.forrasSzoveg&&fajta.startsWith("Forrás")?{forrasKell:true}:{})});
const DIA=kep("kolostor-diagram","Oszlopdiagram a középkori magyarországi kolostorok számáról rendenként (bencés, ciszterci, premontrei, domonkos, ferences, pálos), öt időpontban a 11. század végétől a 15. század végéig.","A kolostorok száma a középkori Magyarországon (9. évf. tankönyv, 90. o.)");

MODULOK.push({id:"egyhaz-a",tema:"2.3-egyhaz",cim:"Egyházszervezet, pápaság és reform",forras:"9. évf. tankönyv, 88–89., 92–93. o.; 12. évf. tankönyv, 149. o.",kerdesek:[
q("eh01","alap","Lexika","sorrend","Az egyházi hierarchia","Rakd sorba a katolikus egyház szintjeit a legmagasabbtól a legalacsonyabbig!",{
 elemek:["a pápa által vezetett egész egyház","az érsek vezette egyháztartomány","a püspök vezette egyházmegye","a plébános vezette plébánia"],
 tamp:"Egy tartomány több egyházmegyéből áll.",magy:"A pápa alá egyháztartományok, ezek alá egyházmegyék tartoztak; a legkisebb egység a plébánia. Az egyházmegyén belül az esperesi kerületek fogták össze a plébániákat.",fun:"Ez az egyházszervezet alapjaiban ma is fennáll."}),
q("eh02","alap","Lexika","par","Egyházi tisztségek","Párosítsd a tisztséget a feladatával!",{
 parok:[["bíboros","a pápa tanácsadója, a 11. századtól pápát választ"],["érsek","egy egész egyháztartományt vezet"],["püspök","egy egyházmegye élén áll"],["főesperes","a plébániákat ellenőrző pap"]],
 tamp:"A két legismertebb után a másik kettő már könnyű.",magy:"Az érsek maga is püspök: a tartomány legjelentősebb egyházmegyéjét vezette, és az egész tartomány élén állt.",fun:"A pápát ma is a bíborosok választják."}),
q("eh03","alap","Lexika","beir","A káptalan","Hogyan nevezték a püspöki székhelyen élő, a püspököt segítő kanonokok testületét?",{
 e:true,valasz:["káptalan","kaptalan"],minta:"káptalan",
 tamp:"Magyarországon iskolák és okleveleket kiadó helyek is kötődtek hozzá.",magy:"A káptalan tagjai, a kanonokok oktatási és igazgatási feladatokat láttak el, és olykor a püspökválasztásban is részt vettek.",fun:"Az Árpád-kor legkiemelkedőbb iskolája a veszprémi káptalani iskola volt."}),
q("eh04","alap","Lexika","egy","Az Egyházi Állam","Mit jelentett, hogy a pápának a 8. századtól világi hatalma is volt?",{
 v:["uralkodóként kormányzott egy közép-itáliai államot","ő koronázta meg Európa összes királyát","minden püspökség földje az ő magánbirtoka lett","ő vezette a Bizánci Birodalom hadseregét"],
 tamp:"Gondolj a 756-os frank adományra!",magy:"756-ban Kis Pippin frank király jelentős közép-itáliai területeket adott a pápának: ez az Egyházi (Pápai) Állam, amely kisebb megszakítással 1870-ig állt fenn.",fun:"Utódának tekinthető a fél négyzetkilométernél is kisebb Vatikánváros, amely az 1929-es lateráni egyezmény óta létezik."}),
q("eh05","alap","Forrás + ismeret","egy","Invesztitúraharc, VII. Gergely","Melyik küzdelem szempontjából volt különösen veszélyes ez a mondat a német-római császárra?",{
 forrasSzoveg:"„Jogában áll császárokat letenni.”",forrasJel:EREDETI("Dictatus Papae, VII. Gergely pápa irata, 1075 (a pápa jogairól)"),
 v:["az invesztitúraharc, a pápai és világi hatalom vitája","a keresztes hadjáratok, a Szentföld visszafoglalása","a koldulórendek és a püspökök vitája a prédikálásról","az eretnekek elleni inkvizíciós eljárások sora"],
 tamp:"Ki akart a másik fölött állni?",magy:"VII. Gergely a pápát a császár fölé helyezte. IV. Henrik törvénytelennek nyilvánította Gergely megválasztását, a pápa pedig kiközösítette őt.",fun:"Az irat azt is kimondja, hogy a pápa felett senki sem ítélkezhet."}),
q("eh06","alap","Lexika","egy","Canossa","Miért kényszerült IV. Henrik 1077-ben Canossába?",{
 v:["a kiközösítés után alattvalói esküje nem kötött, és felkelés tört ki","a pápa serege elfoglalta a fővárosát, és ott tartotta fogva a családját","a bizánci császár csak ott volt hajlandó tárgyalni vele a békéről","a bíborosok ott akarták császárrá koronázni, de ehhez vezekelnie kellett"],
 tamp:"Mit jelentett a kiközösítés a hűségeskü szempontjából?",magy:"A kiközösítéssel a pápa felmentette az alattvalókat a hűségeskü alól. Henrik bűnbánóként kérte a feloldozást, és meg is kapta.",fun:"A „Canossa-járás” ma is a megalázkodó bocsánatkérés szólása."}),
q("eh07","alap","Lexika","par","A reform fogalmai","Párosítsd a fogalmat a jelentésével!",{
 parok:[["simónia","egyházi tisztségek adásvétele"],["cölibátus","papi nőtlenség"],["invesztitúra","egyházi tisztségbe való beiktatás"],["kiközösítés","kizárás az egyház közösségéből"]],
 tamp:"Az egyik pénzről, egy másik a házasságról szól.",magy:"A gregorián reform el akarta törölni a simóniát, meg akarta erősíteni a cölibátust, és megszüntetni a világiak által gyakorolt invesztitúrát.",fun:"A simónia neve az Apostolok cselekedeteiben szereplő Simon mágusra utal, aki pénzért akart lelki hatalmat venni."}),
q("eh08","alap","Lexika","sorrend","A reform kronológiája","Rakd időrendbe!",{
 elemek:["megalakul az Egyházi Állam","Cluny kolostorából reformmozgalom indul","IV. Henrik Canossában vezekel","Wormsban kiegyeznek az invesztitúra ügyében"],
 tamp:"8., 10., majd kétszer a 11–12. század.",magy:"756 – Egyházi Állam; 10. század – Cluny; 1077 – Canossa; 1122 – wormsi kompromisszum, az invesztitúra jogának megosztása.",fun:"A küzdelem Canossa után még évtizedekig tartott."}),
q("eh09","plusz","Forrás + ismeret","egy","I. lateráni zsinat, simónia","Melyik visszaélés ellen szól a zsinat tilalma? A válaszhoz a pontos szóhasználat is segít.",{
 forrasSzoveg:"„valakit az Isten Egyházában pénzért szenteljenek fel”",forrasJel:EREDETI("az 1123-as I. lateráni zsinat 1. kánonja szerint az Apostoli Szék teljesen megtiltja, hogy:"),
 v:["a simónia ellen","a cölibátus megsértése ellen","az eretnekség ellen","a pápai primátus tagadása ellen"],
 tamp:"Figyeld a „pénzért” szót!",magy:"Az egyházi tisztségek pénzért való megszerzése a simónia. A kánon szerint aki így jutott méltósághoz, el kell hogy veszítse.",fun:"Az 1123-as zsinat az első egyetemes zsinat volt, amelyet a római lateráni bazilikában tartottak."}),
q("eh10","plusz","Forrás + ismeret","egy","A világiak és az egyházi ügyek","Melyik reformcélt valósítja meg ez a határozat?",{
 forrasSzoveg:"A zsinat elhatározta, hogy a világiaknak, bármilyen istenfélők is, semmiféle döntési joguk ne legyen az egyházi dolgokban.",forrasJel:OSSZ("az 1123-as I. lateráni zsinat 4. kánonja"),
 v:["az egyház függetlenítését a világi hatalomtól","a szerzetesek visszatérését a fizikai munkához","a görög liturgikus nyelv bevezetését nyugaton","a bíborosok pápaválasztó jogának eltörlését"],
 tamp:"Kik a „világiak”? Köztük vannak a királyok is.",magy:"A gregorián reform egyik fő célja az volt, hogy a világi urak, így az uralkodók se rendelkezhessenek egyházi tisztségekről és ügyekről.",fun:"A gyakorlatban a pápaság a püspökök kinevezésének igényét még évszázadokig csak korlátozottan tudta érvényesíteni."}),
q("eh11","plusz","Forrás + ismeret","egy","Az eretnekek és a világi hatalom","Mi következik a határozatból a középkori egyház és a világi hatalom viszonyára?",{
 forrasSzoveg:"A zsinat kiközösít minden eretnekséget. Az elítélteket a világi hatóságoknak kell átadni büntetésre; ha egyházi személyek, előbb meg kell fosztani őket a papi rendtől.",forrasJel:OSSZ("az 1215-ös IV. lateráni zsinat 3. kánonja"),
 v:["az egyház ítélt a hit kérdésében, a büntetésben a világi hatalom segített","az eretnekek ügyében kizárólag a király dönthetett, az egyház nem szólhatott","a papokra ugyanúgy a világi bíróság mondta ki először a hit dolgában az ítéletet","az egyház maga hajtotta végre a büntetéseket, és tiltotta a világiak részvételét"],
 tamp:"Ki mondja ki, hogy valaki eretnek, és ki bünteti meg?",magy:"Az egyház (az inkvizíció) állapította meg az eretnekséget, a büntetést a világi hatóságok hajtották végre. A papokat előbb meg kellett fosztani rendjüktől.",fun:"Ezt a zsinatot III. Ince pápa hívta össze."}),
q("eh12","plusz","Térkép + ismeret","tobb","A kereszténység elterjedése a 8–11. században","Mit olvashatsz le a térképről? Több jó válasz is van!",{
 ...kep("egyhaz-terkep","Térkép Európa vallásairól: külön árnyalat jelöli a nyugati és a keleti kereszténység területét a 8. és a 11. század végén, sraffozás az iszlám területét a 11. század végén.","Vallások a 8. és a 11. századi Európában (9. évf. tankönyv, 92. o.)"),
 jo:["a nyugati kereszténység a 9–11. században észak és kelet felé is terjedt","Kijev a keleti kereszténység 11. századi területén fekszik","Esztergom a 8. században még nem tartozott a nyugati kereszténység területéhez"],
 rossz:["Córdoba környéke a 11. század végén a keleti kereszténységhez tartozott","a keleti kereszténység területe 8. és 11. század között nem változott"],
 tamp:"Hasonlítsd össze a sötétebb (8. századi) és a világosabb (11. századi bővülés) árnyalatot. Három jó válasz van.",magy:"A nyugati térítés elérte Skandináviát, Lengyel- és Magyarországot, a keleti a Rusz földjét. Córdoba a térképen az iszlám területén van.",fun:"A térképen a kor fontos központjai is láthatók: például Cluny, Cîteaux, Monte Cassino és Bologna."}),
q("eh13","nehez","Forrás + ismeret","egy","A két kard elmélete","Miben ment tovább ez az álláspont, mint az az 5. századi felfogás, hogy a két hatalom együtt kormányozza a világot?",{
 forrasSzoveg:"„Mindkét kard, a lelki is, az anyagi is az egyház hatalmában van.”",forrasJel:EREDETI("VIII. Bonifác pápa Unam sanctam bullája, 1302. A „kard” a hatalmat jelképezi."),
 v:["a világi hatalmat is az egyháznak rendelte alá","a lelki hatalmat a király felügyelete alá helyezte","a két hatalmat teljesen elválasztotta egymástól","lemondott a pápa minden világi igényéről"],
 tamp:"Hány kard van az egyház kezében?",magy:"Gelasius pápa szerint két hatalom kormányozza a világot. Bonifác szerint mindkettő az egyházé: a világi kardot a királyok csak a papok jóváhagyásával forgathatják.",fun:"Ugyanezt az elméletet IV. Henrik udvari papja korábban éppen a világi hatalom függetlensége mellett érvként használta."}),
q("eh14","nehez","Gondolkodtató","egy","Miért volt tét az invesztitúra?","Miért volt a német-római uralkodónak különösen fontos, hogy ő iktathassa be a püspököket?",{
 v:["a püspökök földbirtokot kaptak és állami feladatokat is elláttak","a püspökök választották meg a császárt a bíborosokkal együtt","a püspöki tized teljes egészében a császár személyes jövedelme volt","a beiktatás nélkül a püspök nem tanulhatott meg latinul misézni"],
 tamp:"Gondolj arra, miben különbözött a kora középkori püspök egy tisztán lelki vezetőtől!",magy:"Az egyház anyagi alapját az adományozott birtok adta, és a főpapok világi tisztségeket is viseltek. Aki kinevezte őket, a hatalom egy fontos részét tartotta kézben.",fun:"A korai kereszténységben a vezetőket még a hívek és a papság választotta."}),
q("eh15","nehez","Gondolkodtató","csoport","A gregorián reform céljai és következményei","Válaszd szét: mi volt a reformmozgalom kitűzött célja, és mi lett a hosszabb távú következménye?",{
 csoportok:["kitűzött cél","következmény"],
 elemek:[["az egyházi tisztségek adásvételének eltörlése",0],["a világiak által gyakorolt beiktatási jog megszüntetése",0],["a pápai tekintély megerősödése",1],["a pápaság képessé vált a keresztes hadjáratok megindítására",1]],
 tamp:"A cél az, amit meg akartak szüntetni; a következmény az, ami ebből fakadt.",magy:"A reform erkölcsi megújulást és függetlenséget akart. Ennek eredményeként a pápaság megerősödött, ami hozzájárult a keresztes hadjáratok megindításához is.",fun:"Clermont-ban 1095-ben, alig két évtizeddel Canossa után hirdette meg II. Orbán az első keresztes hadjáratot."})
]});

MODULOK.push({id:"egyhaz-b",tema:"2.3-egyhaz",cim:"Szerzetesség Európában és Magyarországon",forras:"9. évf. tankönyv, 89–90., 93. o.; 12. évf. tankönyv, 150. o.",kerdesek:[
q("sz01","alap","Lexika","tobb","Az evangéliumi tanácsok","Melyik három eszmény megélését tűzte ki célul a keresztény szerzetesség?",{
 jo:["szegénység","tisztaság","engedelmesség"],rossz:["lovagiasság","pompa","harc a hitetlenek ellen"],
 tamp:"Lemondás a vagyonról, a családról és a saját akaratról.",magy:"Ezek az úgynevezett evangéliumi tanácsok: így akarták szigorúbban követni Jézust.",fun:"Az első remeteközösségek Egyiptomban jöttek létre a 4. század elején."}),
q("sz02","alap","Lexika","egy","Szent Benedek","Mit alapított Szent Benedek 529-ben?",{
 v:["a nyugati kereszténység első szerzetesrendjét","a keleti szerzetesek ma is követett rendjét","az első európai egyetemet","a Szentföld első lovagrendjét"],
 tamp:"A rend neve az alapító nevéből ered.",magy:"A bencés rend a nyugati kereszténység első szerzetesrendje; reguláját később sok közösség átvette. Keleten Szent Vazul szabályzata hatott leginkább.",fun:"A rend egyik első és leghíresebb kolostora Monte Cassinóban állt."}),
q("sz03","alap","Forrás + ismeret","egy","Koldulórendek: ferencesek","Melyik rend életelvét ismered fel a szabályzatban?",{
 forrasSzoveg:"„A testvérek semmit se sajátítsanak ki, se házat, se földet”",forrasJel:EREDETI("III. Honorius pápa által megerősített szerzetesi regula, 1223. A szöveg szerint a testvérek alamizsnából éljenek."),
 v:["a ferencesekét","a bencésekét","a ciszterciekét","a premontreiekét"],
 tamp:"Sem házuk, sem földjük nem lehet. Ki élt így?",magy:"Az Assisi Szent Ferenc alapította ferences rend a szegénység eszményét radikálisan valósította meg: földbirtok nélkül, adományokból élt.",fun:"A ferenceseket szerényen „kisebb testvéreknek” is nevezik."}),
q("sz04","alap","Lexika","egy","A koldulórendek fogalma","Mi a közös neve a 13. század elején alapított, földbirtok nélkül, adományokból élő rendeknek?",{
 e:true,v:["koldulórendek","lovagrendek","remeterendek","ispotályos rendek"],
 tamp:"A megélhetésük módja adta a nevet.",magy:"A domonkos és a ferences rend koldulórend: városokban telepedtek meg, fő feladatuk a lelkipásztorkodás volt.",fun:"A korábbi, földbirtokos rendeket monasztikus rendeknek is hívják."}),
q("sz05","alap","Lexika","par","Szerzetesrendek jellemzői","Párosítsd a rendet a jellemzőjével!",{
 parok:[["bencés","regulája az imádság és a munka összhangjára épült"],["ciszterci","elhagyatott völgyekben, fejlett gazdálkodással"],["premontrei","lakott helyek közelében lelkipásztorkodtak"],["domonkos","egyetemi oktatók, többnyire közülük kerültek ki az inkvizítorok"]],
 tamp:"A ciszterciek és a premontreiek a letelepedés helyében is különböztek.",magy:"A ciszterciek az egyszerűséghez és a fizikai munkához tértek vissza; a premontreiek Szent Ágoston reguláját követték.",fun:"A ciszterciek a nevüket első kolostorukról, a franciaországi Cîteaux-ról kapták."}),
q("sz06","alap","Lexika","egy","Eretnekség és inkvizíció","Mi volt az inkvizíció feladata?",{
 v:["egyházi bíróságként fellépni az eretnekek ellen","pogány népek közé küldeni térítő szerzeteseket","beszedni a tizedet a plébániák híveitől","vizsgáztatni az egyetemek leendő tanárait"],
 tamp:"A katolikus hit védelmére hozták létre.",magy:"Az inkvizíció keményen fellépett az eretnekekkel szemben, ebben a világi hatóságok is támogatták; az elítéltek egy részét máglyahalálra ítélték.",fun:"A latin szó eredeti jelentése: vizsgálat, nyomozás."}),
q("sz07","alap","Lexika","egy","Bencések Magyarországon","Melyik volt I. István első bencés alapítása, ahol később a magyar iskolázás is kezdődött?",{
 v:["Pannonhalma","Tihany","Cikádor","Budaszentlőrinc"],
 tamp:"Ma is működő apátság és gimnázium.",magy:"A bencések Géza fejedelemsége idején jelentek meg; István több kolostort alapított nekik, elsőként Pannonhalmát. Az itteni, 996-ban alapított iskolát tekintik az első magyar iskolának.",fun:"Tihanyt I. András alapította 1055-ben."}),
q("sz08","alap","Lexika","egy","A pálos rend","Miben különleges a pálos rend a középkori szerzetesrendek között?",{
 v:["ez az egyetlen magyar alapítású szerzetesrend","ez volt a nyugati kereszténység legelső rendje","lovagrendként a Szentföldön harcolt","Assisi Szent Ferenc hozta létre Magyarországon"],
 tamp:"Remeteségekből nőtt ki a Bakonyban, a Pilisben és a Mecsekben.",magy:"A 13. századi magyar remeteségekből szerveződött; 1308-ban engedélyt kapott Szent Ágoston regulájának követésére, központja Budaszentlőrinc lett.",fun:"A rend lengyelországi kolostora, Częstochowa ma híres zarándokhely és a rend központja."}),
q("sz09","plusz","Ábra + ismeret","egy","Kolostorok száma Magyarországon","A diagram szerint melyik rend kolostoraiból volt a legtöbb a 12. század végétől a 14. század elejéig, és mi ennek valószínű oka?",{
 ...DIA,
 v:["a bencésekéből, mert ők érkeztek elsőként, már az államalapítás korában","a ferencesekéből, mert a városok ekkor már az egész országot behálózták","a ciszterciekéből, mert a király minden vármegyében alapíttatott nekik egyet","a pálosokéból, mert egyedüliként voltak magyar alapításúak az országban"],
 tamp:"Nézd meg az oszlopok magasságát, majd gondold végig, melyik rend mióta van jelen!",magy:"A bencés kolostorok száma ekkor 100 körül vagy felette volt: a rend már Géza korában megjelent, és István egyházszervezése is rájuk támaszkodott.",fun:"A diagram a középkori ország kolostorait mutatja, tehát a mai határokon túliakat is."}),
q("sz10","plusz","Ábra + ismeret","tobb","A rendek változása a 15. századra","Mit mutat a diagram a 14. század eleje és a 15. század vége között? Több jó válasz is van!",{
 ...DIA,
 jo:["a ferences kolostorok száma jelentősen nőtt","a pálos kolostorok száma jelentősen nőtt","a bencés kolostorok száma csökkent"],
 rossz:["a domonkos kolostorok száma megháromszorozódott","a ciszterciek megelőzték a bencéseket"],
 tamp:"Az utolsó két oszlopot hasonlítsd össze minden rendnél! Három jó válasz van.",magy:"A késő középkorban a ferencesek és a pálosok terjedtek leginkább, a bencés házak száma viszont visszaesett. A domonkosoké nagyjából változatlan maradt.",fun:"A pálos rend a 14. században Lengyelországban is megtelepedett."}),
q("sz11","plusz","Forrás + ismeret","egy","A katharok tanítása, forráskritika","A leírás szerzője ciszterci szerzetes. Mit kell emiatt figyelembe venni, amikor forrásként használjuk?",{
 forrasSzoveg:"Az albigensek két őselvet hisznek: egy jó istent, aki a lelkeket, és egy gonoszt, aki a testeket teremtette. Tagadják a test feltámadását, haszontalannak tartják a templomba járást, elvetik a keresztséget.",forrasJel:OSSZ("Heisterbachi Cézár ciszterci szerzetes leírása, 13. század"),
 v:["a mozgalom ellenfele írta, ezért lehet egyoldalú","biztosan hamis, ezért semmit sem tudhatunk meg belőle","a szerző maga is kathar volt, ezért túlzottan dicsérő","elfogulatlan, mert a szerzetesek csak a tényeket írhatták le"],
 tamp:"Milyen viszonyban volt a katolikus egyház a katharokkal?",magy:"A forrás hasznos, de az ellenfél nézőpontjából készült. Az állításait kritikusan, lehetőleg más forrásokkal összevetve kell kezelni.",fun:"A „kathar” elnevezés jelentése: tiszta."}),
q("sz12","plusz","Lexika","par","Rendek és személyek Magyarországon","Párosítsd a nevet a magyar egyháztörténeti szerepével!",{
 parok:[["Szent Gellért","Velencéből érkezett, később csanádi püspök"],["Julianus","domonkos barát, a keleten maradt magyarokat kereste"],["Szent Margit","IV. Béla leánya, domonkos apáca"],["III. Béla","pártfogolta a ciszterci rendet"]],
 tamp:"Ketten a domonkosokhoz kötődnek.",magy:"A domonkosok a missziókban is nagy részt vállaltak: Julianus Magna Hungariát kereste fel. A III. Béla pártfogolta ciszterciek honosították meg itthon a korai gótikát.",fun:"Szent Gellért legendája szerint Imre herceg nevelője is volt."}),
q("sz13","nehez","Forrás + ismeret","egy","A koldulórendek és a püspökök","Mi lehetett az oka, hogy a regula külön tekintettel volt a püspök tilalmára?",{
 forrasSzoveg:"A regula szerint a testvérek ne prédikáljanak olyan püspök egyházmegyéjében, aki ezt megtiltotta nekik.",forrasJel:OSSZ("a ferences regula, 1223"),
 v:["a vándorló prédikátorok a helyi egyházi vezetés feladatkörébe léptek","a püspökök a ferencesek földbirtokait akarták megszerezni","a ferencesek csak latinul prédikálhattak, amit a hívek nem értettek","a pápa megtiltotta, hogy a szerzetesek városokban jelenjenek meg"],
 tamp:"Ki felelt a hitéletért egy egyházmegyében?",magy:"Az egyházmegye vezetője a püspök volt. A vándorló, népszerű prédikátorok könnyen ütközhettek a helyi papsággal; a regula a püspöki hatalom tiszteletét írta elő. Így a rend nem vált olyan mozgalommá, amely szembefordul az egyházzal.",fun:"A szegénység eszményét az eretnek mozgalmak is hirdették, de ők elszakadtak az egyháztól."}),
q("sz14","nehez","Gondolkodtató","egy","Miért a 13. században jöttek létre a koldulórendek?","Melyik magyarázat kapcsolja össze legjobban a koldulórendek megjelenését a kor változásaival?",{
 v:["a városokban új vallási igények és eretnekségek jelentek meg","a népvándorlás miatt a kolostorokat fallal kellett körülvenni","a keresztes hadjáratok sikere után a Szentföld igényelt papokat","a nagy pestisjárvány után elnéptelenedtek a bencés birtokok"],
 tamp:"Hol működtek, és kikkel szemben léptek fel? Az évszámokra is figyelj!",magy:"A fellendülő városiasodással felerősödött a szegénységeszmény és a személyesebb hit igénye, és eretnekségek terjedtek. A koldulórendek ezekre válaszoltak. A pestis (1347) jóval későbbi.",fun:"A domonkos és a ferences kolostorok jellemzően városokban álltak."}),
q("sz15","nehez","Gondolkodtató","egy","A szerzetesi reformok logikája","A ciszterciek és a ferencesek is a gazdag, kényelmes egyházi élettel szemben léptek fel. Mi volt köztük a lényeges különbség?",{
 v:["a ciszterciek saját birtokon, a világtól elvonulva dolgoztak; a ferencesek a városban, adományokból éltek","a ciszterciek a városokban prédikáltak; a ferencesek elhagyatott völgyekben művelték a saját nagybirtokaikat","a ciszterciek elvetették a szentségeket; a ferencesek megtartották azokat, de a pápa elsőségét tagadták","a ciszterciek fegyverrel védték a Szentföldet; a ferencesek az egyetemeken kizárólag orvostudományt tanítottak"],
 tamp:"Hol éltek, és miből?",magy:"Mindkettő az egyszerűséget kereste, de más úton: a ciszterciek a benedeki regulához és a fizikai munkához, a ferencesek a birtoktalansághoz és a városi lelkipásztorkodáshoz.",fun:"A ciszterci birtokok magas színvonalú gazdálkodásukról voltak ismertek."})
]});
})();
