// Skuggabaldur: persóna, land, borg eða dýr birtist og leikmaðurinn nefnir staðreynd. Hver lína: stig|staðreynd|lykilorð|nánar.
// Stigin segja hvar staðreyndin gæti komið í vísbendingaspurningu: 100 fyrri hluti 1. vísbendingar, 85 seinni hluti 1. eða fyrri hluti 2.,
// 60 önnur vísbending, 30 þriðja, 10 of augljóst til að vera nefnt (kannski bjölluspurning í útvarpi).
// Lykilorðin eru orðstofnar án brodda (ð, þ og æ halda sér): komma = eða, + = og, / = önnur leið að sömu staðreynd.
window.SKUGGAR = [
{ n: "Isaac Newton", h: "https://www.history.com/articles/9-things-you-may-not-know-about-isaac-newton", l: `100|Stakk bitlausri nál á milli augans og augnloksins til að rannsaka sjónina|nal,prjon,tein,pinn+aug|Newton notaði bitlausa nál, svokallaða bodkin, og ýtti henni undir augað eins nærri botninum og hann komst. Hann sá þá litaða hringi og teiknaði tilraunina í minnisbók sína. Hann vildi vita hvort litir yrðu til í ljósinu eða í auganu sjálfu.
100|Reiknaði út að heimurinn myndi ekki farast fyrir árið 2060|heimsend,domsdag,2060/heim+fara,end,lok|Útreikningurinn er á bréfmiða frá því snemma á 18. öld og byggir á Daníelsbók. Newton vildi reyndar þagga niður í þeim sem voru sífellt að spá heimsendi, því hann taldi slíka spádóma koma óorði á Biblíuna þegar þeir brygðust.
100|Leitaði að duldum skilaboðum í Biblíunni|bibli|Hann skrifaði meira um guðfræði en eðlisfræði og lærði hebresku til að komast nær frumtextanum. Hann reyndi meðal annars að lesa mál musteris Salómons úr Biblíunni og taldi þau geyma vitneskju um sköpunarverkið.
100|Eltist við peningafalsara og lét sækja þá til saka|fals,peningafals,myntfals|Hann fór dulbúinn á krár til að safna sönnunum gegn fölsurum. Frægastur þeirra var William Chaloner, sem var hengdur árið 1699 eftir rannsókn Newtons.
85|Sat á breska þinginu|þingm,þingi,þing|Hann sat þar fyrir Cambridge-háskóla 1689–1690 og aftur 1701–1702. Sagan segir að hann hafi aðeins tekið einu sinni til máls, til að biðja um að glugga yrði lokað, en hún er líklega tilbúningur.
85|Fæddist á jóladag samkvæmt gamla tímatalinu|jol|Hann fæddist 25. desember 1642 eftir júlíanska tímatalinu sem Englendingar notuðu þá. Eftir okkar tímatali er það 4. janúar 1643.
85|Giftist aldrei|gift,kvænt,einhleyp,ogift,okvænt|Hann eignaðist heldur ekki börn og var þekktur fyrir að gleyma bæði mat og svefni við vinnuna. Systurdóttir hans, Catherine Barton, hélt heimili með honum í Lundúnum.
85|Vann að uppgötvunum sínum heima í sveit á meðan plága gekk yfir|plag,svartadauð,svarta dauð,farsott,pest|Cambridge var lokað vegna plágunnar 1665 og Newton fór heim til Woolsthorpe. Þar lagði hann grunninn að örsmæðareikningi, ljósfræði og þyngdarlögmálinu, aðeins rúmlega tvítugur.
85|Stýrði konunglegu myntsláttunni|mynt,peningaslat|Hann varð umsjónarmaður sláttunnar 1696 og forstöðumaður hennar 1699. Þetta átti að vera þægilegt embætti en Newton tók það alvarlega og stýrði mikilli endurnýjun á enskri mynt.
60|Er grafinn í Westminster Abbey|westminster/graf,jarð+kirkj|Hann var jarðsettur þar 1727 með mikilli viðhöfn. Voltaire var þá í Englandi og undraðist að stærðfræðingur skyldi kvaddur eins og konungur.
60|Var aðlaður af Önnu drottningu 1705|aðla,riddar,sir,drottning|Athöfnin fór fram í Trinity-garði í Cambridge. Líklega réðu komandi þingkosningar meiru um tímasetninguna en vísindaafrek hans.
60|Stundaði gullgerðarlist|gullger,alkem,alkym/bua,bjo,breyt+gull|Hann skrifaði um milljón orð um gullgerðarlist og leitaði að viskusteininum. Hann hélt þessu leyndu og umfangið varð ekki ljóst fyrr en handritin voru seld á uppboði árið 1936.
60|Tapaði stórfé í Suðurhafsbólunni|suðurhaf,hlutabref,fjarfest,verðbref/tap+pening,fe,auð,storfe|Hann hagnaðist fyrst á hlutabréfum í Suðurhafsfélaginu en keypti aftur nálægt toppnum árið 1720, rétt áður en bólan sprakk. Tapið er oft sagt hafa verið um 20.000 pund.
60|Deildi við Leibniz um hvor hefði fundið upp örsmæðareikning|leibni,libni,laibni|Newton var líklega á undan en Leibniz birti sínar niðurstöður fyrst. Konunglega vísindafélagið dæmdi Newton í vil 1712, en hann var sjálfur forseti þess og samdi skýrsluna að mestu.
60|Var forseti Konunglega vísindafélagsins|royal soc,visindafelag,konunglega visind|Hann gegndi embættinu frá 1703 til dauðadags 1727. Hann stýrði félaginu með harðri hendi og átti í langvinnum deilum við bæði Robert Hooke og John Flamsteed.
60|Smíðaði fyrsta nothæfa spegilsjónaukann|sjonauk,spegilsjon,stjornukik|Hann smíðaði sjónaukann um 1668 og notaði spegil í stað linsu til að losna við litabrengl. Hann var aðeins um 15 sentimetra langur en stækkaði um það bil fjörutíufalt.
60|Lærði og kenndi við Cambridge|cambridge,trinity|Hann hóf nám við Trinity 1661 og varð prófessor aðeins 26 ára. Stephen Hawking gegndi síðar sama embætti, sem er kennt við Henry Lucas.
60|Sýndi með prisma að hvítt ljós er samsett úr öllum litum|prism,litrof,regnbog/ljos+lit,hvit|Hann lét sólargeisla falla á prisma í myrkvuðu herbergi og safnaði litunum svo aftur saman í hvítt ljós með öðru prisma. Áður héldu margir að glerið sjálft litaði ljósið.
30|Skrifaði Principia|principia,prinsipia,prinkipia|Bókin kom út 1687 og inniheldur bæði hreyfilögmálin og þyngdarlögmálið. Edmond Halley, sem halastjarnan er kennd við, hvatti Newton áfram og borgaði prentunina.
30|Þróaði örsmæðareikning|orsmæð,deildun,diffur,diffr,calculus,heildun|Hann kallaði aðferðina flæðireikning og notaði hana til að lýsa stærðum sem breytast stöðugt. Rithátturinn sem við notum í dag kemur þó að mestu frá Leibniz.
10|Setti fram þyngdarlögmálið|þyngd,aðdrattar|Lögmálið segir að allir hlutir dragi hver annan að sér. Sami kraftur lætur þá epli falla og heldur tunglinu á braut um jörðina.
10|Er sagður hafa fengið hugmyndina þegar epli datt|epli|Newton sagði söguna sjálfur á gamals aldri, meðal annars vini sínum William Stukeley. Ekkert bendir þó til þess að eplið hafi lent á höfðinu á honum.
10|Setti fram þrjú lögmál um hreyfingu|hreyfi,logmal|Þau fjalla um tregðu, um samband krafts og hröðunar, og um átak og gagntak. Þau duga enn til að reikna leið geimfara til tunglsins.
10|Var enskur eðlisfræðingur og stærðfræðingur|eðlisfræð,stærðfræð,visindam,stjornufr,ensk,englend,bret,bresk|Hann fæddist í Lincolnshire og er oft talinn einn áhrifamesti vísindamaður sögunnar. Á hans dögum kölluðust slíkir menn náttúruheimspekingar.` },
{ n: "Byron lávarður", h: "https://www.mentalfloss.com/literature/authors/lord-byron-facts", l: `100|Átti bikar úr hauskúpu|hauskup,hofuðkup,kup|Garðyrkjumaður fann hauskúpuna við Newstead Abbey, ættarsetur Byrons, og var hún talin vera af munki. Byron lét slípa hana og setja á hana silfurbrún, og svo gekk hún á milli gesta full af víni.
100|Lærði armensku hjá munkum í Feneyjum|armen,munk|Hann réri nokkrum sinnum í viku út í eyjuna San Lazzaro veturinn 1816–1817, þar sem armenskir munkar búa enn. Hann sagðist þurfa eitthvað torvelt til að brjóta hugann um og hjálpaði til við enska og armenska málfræðibók.
100|Átti hundinn Boatswain|hund,boatswain|Boatswain var af Nýfundnalandskyni og dó úr hundaæði 1808. Byron annaðist hann sjálfur og reisti honum minnisvarða við Newstead Abbey sem er stærri en hans eigin gröf.
100|Endurminningar hans voru brenndar eftir dauða hans|endurminning,æviminn,minninga,brennd,brent,brennt|Vinir hans og útgefandi brenndu handritið í arni útgáfunnar í Lundúnum í maí 1824. Þeir óttuðust hneyksli og enginn veit með vissu hvað stóð í því.
100|Hélt heilt dýrasafn á heimili sínu á Ítalíu|dyrasaf,dyr,apa,pafugl|Skáldið Shelley heimsótti hann í Ravenna 1821 og taldi tíu hesta, átta hunda, þrjá apa, fimm ketti, örn, kráku og fálka. Seinna mætti hann líka fimm páfuglum í stiganum.
85|Er sagður hafa haldið taminn björn í háskóla|bjorn,birn,bangs,skogarbj|Hundar voru bannaðir á Trinity-garði í Cambridge en ekkert stóð í reglunum um birni. Byron fékk sér því björn, fór með hann í gönguferðir í bandi og grínaðist með að hann ætti að sækja um skólastyrk.
85|Synti yfir Dardanellasund|synt,synda,sund,hellespont,dardanell|Hann synti milli Evrópu og Asíu 3. maí 1810 og var rúma klukkustund á leiðinni. Fyrirmyndin var Leander í grísku goðsögunni, sem synti þar yfir til ástkonu sinnar á hverri nóttu.
85|Var orðaður við hálfsystur sína|halfsyst,syst,augusta|Orðrómur um samband hans við Augustu Leigh átti stóran þátt í að hjónaband hans sprakk. Hneykslið var ein ástæða þess að hann yfirgaf England 1816.
85|Átti í ástarsambandi við Caroline Lamb|lamb,caroline,karoline,mad bad|Hún er sögð hafa lýst honum sem brjáluðum, vondum og hættulegum að þekkja. Eftir sambandsslitin elti hún hann og skrifaði skáldsögu þar sem hann var auðþekkt fyrirmynd.
85|Sat í lávarðadeild breska þingsins|lavarðadeild,þing,house of lords|Fyrsta ræða hans þar, árið 1812, var til varnar vefurum sem höfðu eyðilagt vélar. Stjórnin vildi gera slík skemmdarverk að dauðasök.
60|Lærði við Cambridge|cambridge,trinity|Hann var í Trinity-garði, sama garði og Newton, en eyddi meiri tíma í veislur, veðmál og skuldir en í bækurnar.
60|Var með bæklaðan fót|fot,fæt,klumbu,halt,bækl|Hann var haltur á hægri fæti frá fæðingu og skammaðist sín mjög fyrir það. Það átti þátt í því að hann lagði svo mikla áherslu á sund og hnefaleika.
60|Var gestgjafinn þegar Mary Shelley fékk hugmyndina að Frankenstein|frankenstein,shelley,diodati,vampir,vampyr,genfarvatn,genfar,draugasog|Sumarið 1816 leigði Byron Villa Diodati við Genfarvatn. Það rigndi stöðugt, svo hann stakk upp á að allir semdu draugasögu. Læknirinn hans, Polidori, skrifaði þá eina fyrstu vampírusöguna á ensku.
60|Var faðir Ödu Lovelace|ada,odu,lovelace,forrit,tolv,dott|Ada fæddist í desember 1815 og foreldrar hennar skildu að skiptum mánuði síðar. Byron sá hana aldrei aftur. Hún er oft kölluð fyrsti forritarinn.
60|Dó aðeins 36 ára|36,ungur|Læknar hans tóku honum ítrekað blóð þótt hann mótmælti, og það veikti hann líklega enn frekar. Westminster Abbey neitaði að taka við líkinu vegna orðsporsins.
60|Fór í útlegð til Ítalíu|itali,feneyj,utlegð|Hann fór frá Englandi 1816 og sneri aldrei aftur. Hann bjó meðal annars í Feneyjum, Ravenna, Pisa og Genúa og studdi ítalska byltingarmenn.
30|Dó í Grikklandi þegar hann studdi sjálfstæðisbaráttu Grikkja|grikk,missolong,sjalfstæðis,frelsis,grisk|Hann lagði eigið fé í gríska flotann og fór sjálfur á vettvang. Hann veiktist af hitasótt í Missolonghi og dó 19. apríl 1824 án þess að hafa barist. Grikkir líta á hann sem þjóðhetju.
30|Orti Childe Harold|childe,harold|Fyrstu tveir hlutarnir komu út 1812 og seldust upp á fáeinum dögum. Byron sagðist hafa vaknað einn morguninn og uppgötvað að hann væri frægur.
30|Orti Don Juan|don ju|Kvæðið er háðsádeila þar sem kvennabósinn er saklaus og konurnar tæla hann. Byron lauk sextán kviðum en náði ekki að klára verkið áður en hann dó.
10|Var skáld á tímum rómantíkur|skald,ljoð,orti,romant|Hann er oft nefndur með Shelley og Keats. Byronska hetjan, myrk og uppreisnargjörn með leyndarmál úr fortíðinni, er kennd við hann.
10|Var lávarður|lavarð,aðalsm,baron|Hann erfði titilinn tíu ára gamall eftir afabróður sinn, sem var kallaður vondi lávarðurinn. Með fylgdi ættarsetrið Newstead Abbey, í mikilli niðurníðslu.
10|Var enskur|ensk,englend,bret,bresk|Hann fæddist í Lundúnum 1788 en ólst upp fyrstu árin hjá skoskri móður sinni í Aberdeen.` },
{ n: "Winston Churchill", h: "https://www.history.com/news/10-things-you-may-not-know-about-winston-churchill", l: `100|Bað Ástrala um lifandi breiðnefi í miðri heimsstyrjöld|breiðnef,platypus|Ástralar sendu ungt breiðnefi af stað með skipi árið 1943 og höfðu orma um borð í nesti. Það drapst þegar aðeins fáeinir dagar voru eftir af siglingunni, að sögn vegna djúpsprengja sem skipið varpaði á kafbát.
100|Átti ljón sem var geymt í dýragarðinum í Lundúnum|ljon|Ljónið hét Rota og Churchill fékk það að gjöf árið 1943. Dýragarðurinn sá um uppeldið en Churchill heimsótti það og fékk fréttir af hvolpunum.
100|Fékk vottorð frá lækni um að mega drekka á bannárunum|vottorð,lækni,bannar,lyfseð|Þetta var veturinn 1931–1932, eftir að hann varð fyrir bíl í New York. Læknirinn Otto Pickhardt skrifaði að batinn krefðist áfengis, sérstaklega með mat, og að magnið væri ótakmarkað.
100|Varð fyrir bíl í New York|keyrt,ekið,bilslys,new york/fyrir+bil|Þetta gerðist á Fimmtu breiðgötu í desember 1931. Churchill leit í ranga átt, enda vanur vinstri umferð, og lá á spítala í rúma viku. Hann seldi svo blaðagrein um slysið.
100|Skrifaði skáldsöguna Savrola|savrola,skaldsog|Sagan gerist í ímynduðu landi þar sem hetjan leiðir uppreisn gegn einræðisherra. Hún kom út í bók árið 1900 og Churchill sagðist síðar hafa hvatt vini sína til að lesa hana ekki.
100|Hélt svarta svani|svan|Svanirnir voru gjöf frá Ástralíu og syntu á tjörnunum við Chartwell. Churchill hafði miklar áhyggjur af refum og lét reisa ýmsar varnir gegn þeim. Þar eru enn svartir svanir.
85|Hlóð múrsteina í frístundum og var boðið í stéttarfélag byggingarmanna|mur,hloð,hlað,stettarf|Hann hlóð veggi við heimili sitt, Chartwell, og sagðist geta lagt um einn stein á mínútu. Hann fékk félagsskírteini 1928, en margir félagsmenn voru ósáttir og sögðu hann óvin verkalýðsins.
85|Glímdi við talgalla|talgall,stam,smamæl,malhelt,talort|Hann átti erfitt með s-hljóð og leitaði ungur til sérfræðings vegna þess. Hann æfði ræður sínar í þaula og gerði sérstakan framburðinn að einkenni sínu.
85|Varð heiðursborgari í Bandaríkjunum|heiðursb,rikisborg|Kennedy forseti veitti honum heiðurinn árið 1963. Churchill var þá orðinn 88 ára og treysti sér ekki í ferðina, svo sonur hans Randolph tók við skjalinu.
85|Skipti um stjórnmálaflokk|flokk,stjornmalafl|Hann fór úr Íhaldsflokknum í Frjálslynda flokkinn 1904 og sneri svo aftur um tuttugu árum síðar. Hann á að hafa sagt að hver sem er geti svikið lit en það þurfi hugvit til að gera það tvisvar.
85|Fæddist í Blenheim-höll|blenheim,holl|Hann fæddist þar 30. nóvember 1874, nokkrum vikum fyrir tímann. Höllin er ættarsetur hertoganna af Marlborough og afi hans átti hana.
85|Strauk úr fangabúðum Búa í Suður-Afríku|fang,strauk,slapp,flyð,bua,suður afr|Hann var stríðsfréttaritari þegar hann var handtekinn 1899. Hann klifraði yfir vegg í Pretoríu, faldi sig í kolanámu og laumaðist úr landi í lest. Flóttinn gerði hann frægan.
85|Átti bandaríska móður|moð,mamm+bandar,amer|Jennie Jerome fæddist í Brooklyn og var dóttir auðugs fjármálamanns. Churchill grínaðist í bandaríska þinginu með að hefði þessu verið öfugt farið hefði hann kannski komist þangað af eigin rammleik.
60|Var fjármálaráðherra|fjarmal,gullfot|Hann gegndi embættinu 1924–1929 og setti pundið aftur á gullfót 1925. Það gerði breskan útflutning dýrari og hann taldi það síðar ein sín verstu mistök.
60|Kom til Íslands í ágúst 1941|island,reykjavik,islend|Hann kom 16. ágúst, á leið heim af fundi með Roosevelt við Nýfundnaland. Hann horfði á hersýningu í Reykjavík, skoðaði sig um og ávarpaði mannfjöldann af svölum Alþingishússins.
60|Málaði hundruð málverka|malaði,malar,malverk,mala,fristundamal,ahugamal|Hann byrjaði að mála um fertugt, eftir ófarirnar við Gallipoli, og málaði yfir 500 myndir. Hann sendi stundum verk á sýningar undir dulnefni.
60|Skipulagði misheppnaða árás við Gallipoli|gallipol,dardanell|Hann var flotamálaráðherra 1915 og vildi opna leið um Dardanellasund. Herförin kostaði tugi þúsunda lífið. Hann missti embættið og fór um tíma í skotgrafirnar í Frakklandi.
60|Fékk Nóbelsverðlaun í bókmenntum|nobel|Verðlaunin fékk hann 1953, bæði fyrir söguritun og ræðusnilld. Hann er sagður hafa orðið fyrir vonbrigðum með að það voru ekki friðarverðlaunin.
60|Tapaði kosningunum 1945|kosning|Úrslitin komu í júlí, rétt eftir sigurinn í Evrópu og á meðan Potsdam-ráðstefnan stóð yfir. Verkamannaflokkur Attlees vann stórsigur, en Churchill komst aftur til valda 1951.
60|Sat Jaltaráðstefnuna með Roosevelt og Stalín|jalta,yalta,teheran,stalin,roosevelt|Leiðtogarnir hittust á Krímskaga í febrúar 1945 og ræddu skiptingu Þýskalands og framtíð Póllands. Roosevelt var orðinn mjög veikur og dó tveimur mánuðum síðar.
30|Talaði um járntjaldið|jarntjald|Ræðuna hélt hann í smábænum Fulton í Missouri í mars 1946. Hann sagði járntjald hafa fallið þvert yfir Evrópu og ræðan er oft talin marka upphaf kalda stríðsins.
30|Reykti vindla|vindl,vindil,sigar,reyk|Hann vandist kúbverskum vindlum þegar hann var á Kúbu 1895. Hann tuggði þá þó oft meira en hann reykti, og ein stærð vindla heitir nú Churchill.
30|Gerði sigurmerkið frægt með tveimur fingrum|v merk,sigurmerk,v tak,fingr,fingur|Merkið breiddist út um hernumdu löndin 1941 sem tákn um sigur, victory. Churchill sneri lófanum stundum öfugt, sem er dónaskapur í Bretlandi, þar til honum var bent á það.
30|Var frægur ræðumaður|ræð,svit|Frægustu ræðurnar eru frá 1940, um blóð, strit, tár og svita og um að berjast á ströndunum. Hann samdi þær sjálfur og æfði þær oft upphátt, jafnvel í baði.
30|Þótti gott að drekka|afeng,drakk,drekk,viski,kampavin,drykk|Hann byrjaði daginn oft á útþynntu viskíi og hélt mest upp á Pol Roger-kampavín. Framleiðandinn nefndi síðar sitt dýrasta vín eftir honum.
10|Var forsætisráðherra Bretlands|forsæt|Hann gegndi embættinu tvisvar, 1940–1945 og 1951–1955. Þegar hann hætti var hann orðinn áttræður.
10|Leiddi Breta í seinni heimsstyrjöldinni|seinni,heimsstyrj,strið,nasist,hitler,styrj|Hann tók við 10. maí 1940, sama dag og Þjóðverjar réðust inn í Frakkland og Niðurlönd. Sama dag hernámu Bretar Ísland.
10|Var í Íhaldsflokknum|ihald|Hann var kosinn á þing fyrir flokkinn árið 1900, aðeins 25 ára. Hann var þar þó ekki alla tíð, því hann var í Frjálslynda flokknum í um tvo áratugi.
10|Var breskur|bret,bresk,ensk,englend|Hann var af gamalli aðalsætt en átti bandaríska móður. Í stórri könnun BBC árið 2002 var hann valinn merkasti Breti sögunnar.` },
{ n: "Kleópatra", h: "https://en.wikipedia.org/wiki/Cleopatra", l: `100|Er sögð hafa leyst upp perlu í ediki og drukkið hana|perl,edik|Plinius eldri segir að hún hafi veðjað við Markús Antoníus um að hún gæti haldið dýrustu veislu sögunnar. Edik leysir perlur vissulega upp, en það gengur hægt nema þær séu muldar.
100|Eignaðist tvíbura með Markúsi Antoníusi|tvibur|Tvíburarnir fæddust árið 40 f.Kr. og hétu Alexander Helíos og Kleópatra Selene, eða sól og tungl. Selene varð síðar drottning í Máretaníu í Norður-Afríku.
85|Var uppi nær tungllendingunni en byggingu pýramídans mikla|tungl,piramid,pyramid|Pýramídinn mikli var reistur um 2560 f.Kr., um 2.500 árum fyrir fæðingu Kleópötru. Frá henni til tungllendingarinnar 1969 liðu aðeins um 2.000 ár. Pýramídarnir voru því fornminjar í hennar augum.
85|Er sögð hafa látið smygla sér inn til Sesars í rúmfatapoka|tepp,poka,smygl,mottu,motta|Plútarkos segir að þjónninn Apollódóros hafi borið hana inn í höllina í sekk fyrir rúmföt árið 48 f.Kr. Bróðir hennar hafði hrakið hana frá völdum. Teppið frægar er seinni tíma viðbót.
85|Er sögð fyrst í sinni ætt til að læra egypsku|tungumal,talaði egypsk/lær+egypsku|Ætt hennar hafði þá ríkt í Egyptalandi í nær þrjú hundruð ár en talaði grísku. Plútarkos segir að hún hafi talað mörg tungumál og sjaldan þurft túlk.
85|Giftist yngri bræðrum sínum|broð,bræð|Hún giftist fyrst Ptólemeusi XIII. og svo Ptólemeusi XIV. Systkinahjónabönd voru hefð hjá ættinni og tryggðu völdin, en hún barðist líka við þann fyrri um krúnuna.
60|Var af grískum ættum en ekki egypskum|grisk,grikk,makedon|Forfaðir hennar, Ptólemeus I., var hershöfðingi Alexanders mikla og frá Makedóníu. Hann fékk Egyptaland í sinn hlut þegar ríki Alexanders skiptist upp.
60|Átti soninn Caesarion með Sesari|caesarion,sesarion,kaisarion/son,barn+sesar,caesar|Drengurinn fæddist 47 f.Kr. og nafnið þýðir litli Sesar. Oktavíanus lét drepa hann eftir dauða Kleópötru, enda gat hann ógnað stöðu hans sem erfingja Sesars.
60|Var síðust Ptólemea til að ríkja|ptolem,siðast|Þegar hún dó árið 30 f.Kr. varð Egyptaland rómverskt skattland. Þar með lauk tæplega þrjú hundruð ára valdatíma ættarinnar.
60|Tapaði sjóorrustunni við Actium|actium,aktium,orrust,orust|Orrustan var við vesturströnd Grikklands 31 f.Kr. gegn flota Oktavíanusar. Kleópatra sigldi burt með skipin sín í miðjum bardaga og Antoníus fór á eftir henni.
60|Var í Róm þegar Sesar var myrtur|i rom,til rom|Hún dvaldi í glæsihýsi Sesars handan við Tíberfljót þegar hann var myrtur í mars 44 f.Kr. Hún sneri heim til Egyptalands skömmu síðar.
60|Elizabeth Taylor lék hana í frægri kvikmynd|taylor,kvikmynd,biomynd|Myndin kom út 1963 og var ein sú dýrasta sem hafði verið gerð. Hún setti kvikmyndaverið næstum á hausinn. Taylor og Richard Burton, sem lék Antoníus, urðu ástfangin við tökurnar.
60|Shakespeare skrifaði leikrit um hana|shakesp,sjeiksp,leikrit|Antoníus og Kleópatra var líklega samið um 1607 og byggir á frásögn Plútarkosar. Hlutverk hennar þykir eitt það flóknasta sem Shakespeare skrifaði fyrir konu.
60|Bjó í Alexandríu|alexandr|Borgin var ein sú stærsta og lærðasta í heimi, með bókasafninu mikla og vitanum. Hallarhverfið sökk síðar í sæ og kafarar hafa fundið þar styttur og súlur.
30|Er sögð hafa dáið af snákabiti|snak,slong,naðr,noðr,eitur,eitr,bit,sjalfsm|Sagan segir að snákurinn hafi verið falinn í fíkjukörfu. Fornir höfundar voru sjálfir ekki vissir og margir fræðimenn telja eitur líklegra.
30|Átti í ástarsambandi við Markús Antoníus|anton,markus|Þau hittust í Tarsos 41 f.Kr., þangað sem hún sigldi á íburðarmiklu skipi klædd sem ástargyðja. Þau eignuðust þrjú börn og dóu með fárra daga millibili.
30|Átti í ástarsambandi við Sesar|sesar,caesar|Sambandið hófst 48 f.Kr., þegar hún var um 21 árs en hann 52 ára. Hann hjálpaði henni aftur í hásætið og þau sigldu saman um Níl.
10|Var drottning Egyptalands|drottn,farao,egypt,rikti|Hún komst til valda 51 f.Kr., aðeins 18 ára, og ríkti í um tuttugu ár. Hún var sú sjöunda í ættinni sem bar nafnið.
10|Er fræg fyrir fegurð|fegur,fogur,falleg,sæt|Plútarkos segir að útlitið hafi ekki verið einstakt en að röddin, gáfurnar og nærveran hafi heillað alla. Myntir með mynd hennar sýna stórt nef og sterka höku.` },
{ n: "Napóleon Bonaparte", h: "https://en.wikipedia.org/wiki/Napoleon", l: `100|Er sagður hafa lent í því að kanínur réðust á hann í veiðiferð|kanin|Sagan segir að veiðin hafi verið haldin 1807 til að fagna friði í Tilsit. Hershöfðinginn Berthier keypti tamdar kanínur í stað villtra, svo þær hlupu að mönnunum í leit að mat og keisarinn hörfaði í vagninn.
100|Skrifaði rómantíska smásögu|clisson,smasog,skaldsog,astarsog/skrif+sog,bok|Sagan heitir Clisson og Eugénie og hann skrifaði hana 1795, þá 26 ára. Hún fjallar um hermann og ást sem fer illa. Kveikjan var líklega samband hans við Désirée Clary, sem varð síðar drottning Svíþjóðar.
85|Talaði frönsku með sterkum hreim|hreim|Móðurmál hans var korsíska, sem er skyld ítölsku, og hann byrjaði ekki að læra frönsku fyrr en um níu ára aldur. Honum var strítt á hreimnum í skóla og stafsetningin var slæm alla tíð.
85|Hét upphaflega ítalska nafninu Buonaparte|buonap,itolsk,italsk,itali|Fjölskyldan var af ítölskum ættum og Korsíka hafði lengi tilheyrt Genúa. Hann tók upp franska ritháttinn 1796, um það leyti sem hann tók við hernum á Ítalíu.
85|Menn hans fundu Rósettusteininn|rosett|Franskir hermenn fundu hann í júlí 1799 við vinnu í virki við bæinn Rosetta. Bretar tóku steininn af Frökkum tveimur árum síðar og hann er enn í British Museum.
60|Seldi Bandaríkjunum Louisiana|louisian|Salan fór fram 1803 fyrir 15 milljónir dollara og tvöfaldaði nærri stærð Bandaríkjanna. Napóleon vantaði fé í stríð og hafði misst trú á nýlendum í Ameríku eftir uppreisnina á Haítí.
60|Lét semja lögbók sem hafði áhrif um alla Evrópu|logbok,code,lagasafn,login|Lögin tóku gildi 1804 og tryggðu jafnrétti karla fyrir lögum og trúfrelsi, en skertu réttindi kvenna. Lög margra landa byggja enn á þeim.
60|Var í meðalhæð en ekki smávaxinn eins og sagt er|meðalh/ekki+litil,lagvax,smavax,stutt,lagur|Hann var líklega um 168–170 sentimetrar. Misskilningurinn kemur meðal annars af því að franskar tommur voru lengri en enskar. Breskir skopteiknarar sýndu hann líka sem reiðan dverg.
60|Fæddist á Korsíku|korsik|Hann fæddist í Ajaccio 15. ágúst 1769, rétt rúmu ári eftir að Frakkar eignuðust eyjuna. Ungur hataði hann Frakka og dreymdi um sjálfstæða Korsíku.
60|Setti kórónuna sjálfur á höfuð sér|kryn,koron|Krýningin var í Notre-Dame 2. desember 1804 og Píus VII. páfi var viðstaddur. Þetta sýndi að Napóleon þáði völdin ekki frá neinum. Hann krýndi svo Jósefínu líka.
60|Skildi við Jósefínu því þau eignuðust ekki erfingja|skild,skiln,josef|Þau slitu hjónabandinu um áramótin 1809–1810. Hann giftist Marie Louise af Austurríki og eignaðist með henni son. Jósefína hélt þó keisaraynjutitlinum.
60|Sigraði við Austerlitz|austerl|Orrustan var 2. desember 1805, nákvæmlega ári eftir krýninguna. Hann sigraði þar heri Rússa og Austurríkismanna og hún er oft talin hans mesta afrek.
60|Fór í herför til Egyptalands|egypt,piramid,pyramid|Hann hélt þangað 1798 með her og yfir 150 fræðimenn. Nelson sökkti flotanum og herförin mistókst, en rannsóknirnar lögðu grunninn að Egyptalandsfræði.
30|Slapp úr útlegð á Elbu|elb|Hann laumaðist burt í febrúar 1815 með um þúsund manna lið. Hermenn sem voru sendir til að stöðva hann gengu í lið með honum og hann ríkti í svokallaða hundrað daga.
30|Dó á eyjunni Sankti Helenu|helen|Hann dó þar 5. maí 1821, 51 árs, líklega úr magakrabbameini. Eyjan er í miðju Suður-Atlantshafi, tæpa 2.000 kílómetra frá Afríku.
30|Réðst inn í Rússland 1812|russ,moskv,vetur|Hann fór af stað með um 600.000 manna her en aðeins lítið brot sneri aftur. Rússar hörfuðu, Moskva brann og svo tóku kuldi, hungur og sjúkdómar við.
30|Tapaði við Waterloo|waterl,vaterl|Orrustan var 18. júní 1815 í Belgíu. Hann tapaði fyrir Wellington og Prússanum Blücher, sem kom á síðustu stundu. Orðið er enn notað um endanlegan ósigur.
30|Var sendur í útlegð|utlegð,eyju|Hann var tvisvar gerður útlægur, fyrst til Elbu 1814 og svo til Sankti Helenu 1815. Á Elbu fékk hann að stjórna eyjunni og halda keisaratitlinum.
10|Er frægur fyrir að hafa verið sagður smávaxinn|litil,lagvax,smavax,stutt,lagur|Hann var í raun í meðalhæð síns tíma. Sálfræðihugtakið Napóleonsflækja, um lágvaxna menn sem bæta sér upp hæðina með yfirgangi, er kennt við hann.
10|Var keisari Frakklands|keisar,frakk,fronsk,fransk|Hann ríkti 1804–1814 og svo aftur í hundrað daga 1815. Áður hafði hann stjórnað landinu sem fyrsti konsúll eftir valdarán 1799.
10|Var hershöfðingi|hersh,herfor,herma,strið,styrj|Hann varð hershöfðingi aðeins 24 ára eftir umsátrið um Toulon 1793. Hann stýrði um 60 orrustum og tapaði fáum þeirra.` },
{ n: "Albert Einstein", h: "https://en.wikipedia.org/wiki/Albert_Einstein", l: `100|Fann upp ísskáp ásamt Leó Szilard|isskap,kæliskap,szilard|Þeir fengu einkaleyfi 1930 á ísskáp án hreyfanlegra hluta. Kveikjan var frétt um fjölskyldu sem lést þegar eitraður kælivökvi lak. Ísskápurinn fór aldrei í almenna framleiðslu.
100|FBI fylgdist með honum í áratugi|fbi,alrikis,njosn|Alríkislögreglan tortryggði hann vegna friðarbaráttu og stuðnings við réttindi svartra. Skýrslan var orðin yfir 1.400 síður þegar hann dó.
100|Elskaði að sigla en kunni ekki að synda|sigl,synd,synt,segl|Hann þótti slæmur siglingamaður, strandaði oft og neitaði að vera í björgunarvesti. Einn báturinn hans hét Tinef, sem merkir eitthvað í átt við drasl á jiddísku.
85|Gekk helst ekki í sokkum|sokk|Hann sagði að stóra táin gerði alltaf gat á sokkana og hætti því að nota þá. Hann stærði sig af því í bréfi að hafa komist upp með þetta við hátíðleg tækifæri.
85|Var boðið að verða forseti Ísraels|forset,israel|Tilboðið kom 1952, eftir dauða Chaims Weizmann, fyrsta forseta landsins. Einstein sagðist hrærður en afþakkaði, þar sem hann hefði hvorki hæfileika né reynslu til að umgangast fólk í slíku starfi.
85|Heilanum úr honum var stolið við krufningu|heilin,heilan,heila|Meinafræðingurinn Thomas Harvey tók heilann 1955 án leyfis. Hann skar hann í um 240 búta og geymdi í krukkum í áratugi, um tíma í kassa undir bjórkæli.
85|Giftist frænku sinni|frænk,elsu,elsa|Elsa var bæði systkinabarn hans í móðurætt og þremenningur í föðurætt. Þau giftust 1919, sama ár og hann skildi við Milevu Marić.
85|Skrifaði undir bréf til Roosevelts um kjarnorkusprengju|roosev,bref,kjarnork,atom,sprengj|Leó Szilard samdi bréfið 1939 og fékk Einstein til að skrifa undir. Þar var varað við að Þjóðverjar gætu smíðað slíka sprengju. Einstein kallaði þetta síðar mikil mistök.
60|Vann á einkaleyfaskrifstofu í Bern|einkaleyf,skrifstof,bern|Hann byrjaði þar 1902 og fór yfir umsóknir um einkaleyfi. Árið 1905 birti hann fjórar tímamótagreinar meðfram vinnunni, þar á meðal um takmörkuðu afstæðiskenninguna.
60|Lék á fiðlu|fiðl|Hann byrjaði að læra sex ára og kallaði fiðluna Línu. Hann sagðist oft hugsa í tónlist og hélt mest upp á Mozart og Bach.
60|Fékk Nóbelinn fyrir ljósröfun en ekki afstæðiskenninguna|ljosrof,ljosraf/nobel+ekki|Verðlaunin fyrir 1921 voru afhent ári of seint. Afstæðiskenningin þótti enn umdeild, svo nefndin nefndi skýringu hans á því hvernig ljós losar rafeindir úr málmi.
60|Sneri ekki aftur til Þýskalands eftir að Hitler tók völdin|hitler,nasist,flyð,fluði|Hann var í Bandaríkjunum þegar Hitler tók við 1933. Nasistar gerðu eigur hans upptækar og bækur hans voru brenndar. Hann sagði sig úr prússnesku vísindaakademíunni.
60|Var gyðingur|gyðing|Fjölskyldan var ekki trúrækin en hann fann sterkt til uppruna síns, ekki síst vegna gyðingahaturs. Hann tók þátt í stofnun Hebreska háskólans í Jerúsalem.
60|Starfaði í Princeton|princet|Hann vann þar við Institute for Advanced Study frá 1933 til dauðadags 1955. Þar reyndi hann að finna eina kenningu sem sameinaði þyngdarafl og rafsegulfræði.
30|Fékk Nóbelsverðlaun í eðlisfræði|nobel|Verðlaunin voru fyrir árið 1921 en afhent 1922. Hann hafði þegar lofað fyrri konu sinni, Milevu, verðlaunafénu í skilnaðarsamningi þeirra.
30|Rak út úr sér tunguna á frægri ljósmynd|tungu,tunga|Myndin var tekin á 72 ára afmælinu hans 1951. Hann var orðinn þreyttur á að brosa fyrir ljósmyndara. Honum þótti hún svo skemmtileg að hann sendi vinum sínum eintök.
30|Fæddist í Þýskalandi|þysk,ulm|Hann fæddist í Ulm 14. mars 1879 en ólst upp í München. Hann afsalaði sér þýskum ríkisborgararétti 16 ára og var ríkisfangslaus í nokkur ár.
10|Var með úfið hár|har,ufin,ufið,skegg,yfirskegg|Hárið varð að einkenni hins utangátta snillings. Hann vildi eyða sem minnstum tíma í útlitið og átti marga eins jakka.
10|Setti fram afstæðiskenninguna|afstæð,e mc,emc|Takmarkaða kenningin er frá 1905 og sú almenna frá 1915. Sú seinni lýsir þyngdarafli sem sveigju í tímarúmi og GPS-tæki þurfa að taka tillit til þeirra beggja.
10|Var eðlisfræðingur|eðlisfr,visindam,snilling,klar,gafað|Hann er frægastur fyrir jöfnuna E = mc², sem segir að massi og orka séu tvær hliðar á því sama. Nafnið er orðið samheiti yfir snilling.` },
{ n: "Leonardo da Vinci", h: "https://en.wikipedia.org/wiki/Leonardo_da_Vinci", l: `100|Er sagður hafa keypt fugla í búrum til að sleppa þeim|fugl|Listfræðingurinn Vasari segir að hann hafi borgað uppsett verð á markaðnum, tekið fuglana úr búrunum og gefið þeim frelsi. Leonardo rannsakaði líka flug fugla í þaula vegna flugvélanna sinna.
100|Teiknaði brú fyrir soldáninn í Istanbúl|bru,soldan,istanb|Hann sendi Bayezid II. tillöguna um 1502. Brúin átti að ná yfir Gullna hornið í einum boga, um 280 metra. Hún var aldrei reist, en tilraun við MIT 2019 sýndi að hún hefði staðið.
100|Smíðaði vélrænt ljón|ljon|Ljónið var gert fyrir Frans I. Frakkakonung um 1515. Það gekk nokkur skref, opnaði svo brjóstið og sýndi liljur, tákn frönsku krúnunnar.
100|Var líklega grænmetisæta|grænmet|Samtímamaður hans skrifaði í bréfi að Leonardo borðaði ekkert sem hefði blóð í sér. Í minnisbókum hans er líka gagnrýni á illa meðferð á dýrum.
85|Bill Gates á handrit eftir hann|gates,leicester|Gates keypti Codex Leicester á uppboði 1994 fyrir um 30,8 milljónir dollara. Handritið er 72 síður og fjallar mest um vatn, ljós og tunglið.
85|Var örvhentur|orvhent|Skyggingin í teikningum hans hallar í þá átt sem er eðlileg fyrir örvhenta. Fræðimenn nota það til að greina verk hans frá verkum nemenda hans.
85|Fæddist utan hjónabands|hjonab,oskilg,launson,laungetin|Faðir hans, Ser Piero, var lögbókandi en móðirin, Caterina, af lágum stigum. Þess vegna gat hann ekki fetað í fótspor föður síns og fór í listnám í staðinn.
85|Teiknaði skriðdreka|skriðdrek|Farartækið er frá því um 1487 og minnir á skjaldböku með fallbyssum allan hringinn. Gírarnir á teikningunni snúast hvor gegn öðrum, svo það hefði ekki hreyfst. Sumir telja villuna viljandi.
85|Krufði lík|lik,krufð,kruf|Hann sagðist hafa krufið um þrjátíu lík og teiknaði vöðva, æðar og fóstur í móðurkviði af mikilli nákvæmni. Teikningarnar voru ekki birtar fyrr en löngu eftir dauða hans.
85|Lærði hjá Verrocchio|verroc|Verrocchio rak eitt besta verkstæði Flórens. Vasari segir að hann hafi hætt að mála þegar hann sá hve miklu betri engill unga Leonardos var en hans eigin.
85|Starfaði hjá hertoganum í Mílanó|milan,sforza,hertog|Hann bjó þar í um 17 ár hjá Ludovico Sforza, málaði, hannaði vopn og setti upp veislur. Hann vann lengi að risavöxnum bronshesti en málmurinn fór í fallbyssur.
60|Dó í Frakklandi|frakk,amboise|Hann dó 2. maí 1519 í Clos Lucé við Amboise, þar sem hann bjó í boði konungs. Sagan um að hann hafi dáið í örmum konungs er líklega ekki sönn.
60|Lauk ekki við mörg verk sín|klara,olokin,lauk ekki,lauk aldrei,oklar|Innan við tuttugu málverk eru almennt eignuð honum. Hann missti gjarnan áhugann þegar hann hafði leyst vandann í huganum og hélt á vit næsta verkefnis.
60|Skrifaði spegilskrift|spegil,afturabak,ofug|Hann skrifaði frá hægri til vinstri, svo textinn les sig best í spegli. Líklegasta skýringin er að hann var örvhentur og vildi ekki smyrja blekið.
60|Teiknaði flugvélar og þyrlu|flug,þyrl,fljug|Þyrlan er skrúfa úr líni sem átti að skrúfa sig upp í loftið. Vængjavélarnar byggðu á leðurblökum og fuglum, en vöðvaafl manns hefði aldrei dugað til.
60|Mónu Lísu var stolið árið 1911|stol|Vincenzo Peruggia vann í Louvre og gekk út með hana undir sloppnum. Hún fannst tveimur árum síðar í Flórens. Þjófnaðurinn gerði hana að frægasta málverki heims.
30|Ein skjaldbakan í Turtles heitir eftir honum|turtle,skjaldb,ninja|Leonardo er sá með bláa grímu og tvö sverð. Hinir heita Raphael, Donatello og Michelangelo, líka eftir listamönnum endurreisnarinnar.
30|Málaði Síðustu kvöldmáltíðina|kvoldmal|Veggmyndin er í matsal klausturs í Mílanó og er frá um 1495–1498. Hann málaði á þurran vegg í stað blauts, svo hún byrjaði að flagna á meðan hann lifði.
30|Teiknaði Vitrúvíusarmanninn|vitruv|Teikningin er frá um 1490 og sýnir mann í bæði hring og ferningi. Hún byggir á hugmyndum rómverska arkitektsins Vitrúvíusar um hlutföll líkamans og er á ítölsku evrumyntinni.
30|Var uppfinningamaður|uppfinn,fann upp,hugvit|Hann teiknaði meðal annars fallhlíf, kafarabúning og vélrænan riddara. Fæst var smíðað á hans dögum og minnisbækurnar höfðu því lítil áhrif á tækniþróun.
10|Málaði Mónu Lísu|mona,monu,lisa,lisu|Hann byrjaði á henni um 1503 og hún sýnir líklega Lisu Gherardini, eiginkonu silkikaupmanns í Flórens. Hann afhenti hana aldrei heldur tók hana með sér til Frakklands.
10|Var ítalskur málari á endurreisnartímanum|malar,malaði,ital,endurreis,listam|Hann fæddist við bæinn Vinci í Toskana 1452, svo da Vinci merkir einfaldlega frá Vinci. Hann er oft nefndur með Michelangelo og Rafael.` },
{ n: "Wolfgang Amadeus Mozart", h: "https://en.wikipedia.org/wiki/Wolfgang_Amadeus_Mozart", l: `100|Átti taminn stara|stari,stara,fugl|Hann keypti starann 1784 og skrifaði hjá sér að fuglinn kynni nær rétt stef úr píanókonserti hans. Þegar starinn drapst þremur árum síðar hélt Mozart jarðarför og orti um hann ljóð.
100|Skrifaði upp leyndan kórsöng úr Sixtínsku kapellunni eftir minni|miserere,allegri,minni,sixtin,vatikan|Þetta var Miserere eftir Allegri, sem páfagarður vildi ekki láta dreifa. Mozart var 14 ára, heyrði verkið í Róm 1770 og skrifaði það niður eftir minni. Páfinn refsaði honum ekki heldur sæmdi hann orðu.
100|Er sagður hafa beðið Marie Antoinette þegar þau voru börn|antoin|Hann spilaði fyrir Maríu Teresíu í Vín 1762, þá sex ára. Sagan segir að hann hafi dottið á gólfinu, Marie Antoinette reist hann við og hann lofað að giftast henni.
100|Spilaði mikið billjarð|billj|Hann átti billjarðborð heima hjá sér, sem var munaður. Vinur hans sagði að hann hefði gjarnan samið á milli skota.
85|Samdi kanónu með klúrum texta|rass,klur,kanon,donaleg|Verkið er sex radda keðjusöngur frá 1782 og heitir Leck mich im Arsch, eða kysstu á mér rassinn. Það var líklega samið til gamans fyrir vini. Bréf hans eru líka full af klósetthúmor.
85|Var í frímúrarareglu|frimur|Hann gekk í stúku í Vín í desember 1784 og samdi tónlist fyrir athafnir hennar. Töfraflautan er full af táknum sem eru oft tengd reglunni, til dæmis tölunni þremur.
85|Var skírður Theophilus en ekki Amadeus|theoph,þeof,chrys,krysost,gottlieb,skirð|Fullt nafn hans í kirkjubókinni var Joannes Chrysostomus Wolfgangus Theophilus. Theophilus er gríska og merkir sá sem elskar guð. Amadeus er latneska útgáfan, en sjálfur skrifaði hann oftast Amadè.
85|Giftist Constanze Weber|constan,konstan,weber,gift|Þau giftust 1782 gegn vilja föður hans. Mozart hafði áður verið ástfanginn af systur hennar, Aloysiu. Constanze sá vel um arfleifð hans eftir dauða hans.
85|Átti systurina Nannerl sem var líka undrabarn|syst,nannerl|Hún hét Maria Anna og var fimm árum eldri. Þau ferðuðust saman um Evrópu, en þegar hún komst á giftingaraldur þurfti hún að hætta. Tónverk hennar eru glötuð.
85|Faðir hans Leopold var líka tónskáld|leopold,pabb,faðir,foður|Leopold starfaði við hirðina í Salzburg og skrifaði þekkta kennslubók í fiðluleik, sem kom út fæðingarár Mozarts. Hann setti eigin feril til hliðar til að sinna börnunum.
60|Samdi fyrstu verkin sín um fimm ára aldur|fimm,5|Fyrstu verkin eru lítil lög fyrir sembal sem faðir hans skrifaði niður í nótnabók systurinnar. Fyrstu sinfóníuna samdi hann átta ára í Lundúnum.
60|Var jarðaður í ómerktri gröf|graf,grof,jarð|Þetta var venjuleg gröf almennra borgara í Vín, ekki fjöldagröf fátæklinga eins og oft er sagt. Slíkar grafir voru ekki merktar og enginn veit nákvæmlega hvar hann liggur.
60|Lauk aldrei við Sálumessuna|salumess,requiem,rekv|Dularfullur sendiboði pantaði verkið 1791 fyrir greifa sem ætlaði að eigna sér það. Mozart dó frá því hálfkláruðu og nemandi hans, Süssmayr, lauk við það.
60|Verk hans eru númeruð eftir Köchel|kochel|Ludwig von Köchel gaf út skrá yfir verkin í tímaröð 1862. Sálumessan er númer 626 og K stendur fyrir Köchel.
60|Kvikmyndin Amadeus fjallar um hann og Salieri|salieri,kvikmynd,biomynd,forman|Myndin er frá 1984 og fékk átta Óskarsverðlaun. Hatrið milli þeirra er að mestu skáldskapur. Salieri var virtur kennari og kenndi meðal annars syni Mozarts.
60|Dó aðeins 35 ára|35,ungur|Hann dó 5. desember 1791 eftir stutt veikindi. Orsökin er ekki þekkt, en sagan um að Salieri hafi eitrað fyrir honum stenst ekki.
60|Bjó í Vínarborg|i vin,til vin,vinarb|Hann flutti þangað 1781 eftir harðar deilur við erkibiskupinn í Salzburg. Aðstoðarmaður biskups á bókstaflega að hafa sparkað honum út.
30|Var undrabarn|undrab,barn|Hann ferðaðist um Evrópu frá sex ára aldri og spilaði fyrir konunga. Stundum var breitt yfir hljómborðið svo hann sæi ekki nóturnar.
30|Fæddist í Salzburg|salzb|Hann fæddist 27. janúar 1756. Húsið er nú safn og borgin lifir að hluta á frægðinni, en sjálfur þoldi hann illa að búa þar.
30|Samdi Töfraflautuna|tofrafl|Óperan var frumsýnd í Vín haustið 1791, rúmum tveimur mánuðum áður en hann dó. Aría næturdrottningarinnar er ein sú erfiðasta í óperuheiminum.
30|Samdi Brúðkaup Fígarós|figar,bruðk|Óperan er frá 1786 og byggir á leikriti sem hafði verið bannað í Vín, því þar leika þjónar á aðalsmann. Lorenzo Da Ponte samdi textann.
30|Samdi Don Giovanni|giovan|Óperan var frumsýnd í Prag 1787, þar sem Mozart var dáður. Hann er sagður hafa skrifað forleikinn kvöldið fyrir frumsýninguna.
30|Samdi Litla næturljóðið|kleine,næturl|Verkið er frá 1787 og heitir Eine kleine Nachtmusik á þýsku. Það er nú eitt þekktasta verk hans en var ekki gefið út fyrr en löngu eftir dauða hans.
10|Var tónskáld|tonskald,tonlist,samdi,piano,klassisk|Hann samdi yfir 600 verk á 35 árum, þar á meðal um 40 sinfóníur og á þriðja tug píanókonserta.
10|Var austurrískur|austurr|Salzburg var reyndar sjálfstætt erkibiskupsdæmi innan Heilaga rómverska ríkisins þegar hann fæddist. Borgin varð hluti af Austurríki eftir hans dag.` },
{ n: "Marie Curie", h: "https://en.wikipedia.org/wiki/Marie_Curie", l: `100|Er grafin í blýkistu|bly,kist|Þegar gröfin var opnuð 1995 kom í ljós að kistan var fóðruð með blýi. Mælingar sýndu þó minni geislun en búist var við, sem bendir til þess að röntgengeislar í stríðinu hafi skaðað hana meira en radín.
100|Lærði í leynilegum háskóla í Varsjá|fljugandi,leynileg,ologl,leyni|Rússar réðu þá Varsjá og konur fengu ekki inngöngu í háskóla. Skólinn var kallaður Fljúgandi háskólinn, því kennslan fluttist milli heimila svo lögreglan fyndi hana ekki.
100|Notaði brúðarkjólinn sinn á rannsóknarstofunni|kjol,bruðark|Hún giftist 1895 og bað um dökkbláan kjól sem hægt væri að nota áfram. Hún var svo í honum við tilraunir í mörg ár.
100|Franska vísindaakademían hafnaði henni|akadem,hafn|Hana vantaði aðeins örfá atkvæði 1911, eftir harða umræðu um hvort konur ættu þar heima. Sama ár fékk hún seinni Nóbelsverðlaunin. Akademían kaus ekki konu sem fullgildan félaga fyrr en 1979.
85|Minnisbækurnar hennar eru enn geislavirkar|minnisb,glosub,stilab/bæk,bok+geisl|Bækurnar eru geymdar í blýkössum í þjóðarbókasafni Frakka og gestir þurfa að sýna sérstaka varkárni. Radín-226 hefur um 1.600 ára helmingunartíma, svo þær verða geislavirkar í margar aldir enn.
85|Ók um með röntgentæki í fyrri heimsstyrjöld|rontgen,bil,fyrri heim,strið,styrj,sjukrab|Hún útbjó bíla með röntgentækjum, lærði sjálf að keyra og fór að víglínunni með dóttur sinni Irène. Bílarnir voru kallaðir litlu Curie-bílarnir og hjálpuðu skurðlæknum að finna sprengjubrot.
60|Var fyrsti kvenprófessorinn við Sorbonne|sorbon,profess,kennari|Hún tók við stöðu eiginmanns síns 1906, eftir að hann dó. Fyrsti fyrirlesturinn var svo vel sóttur að fólk stóð meðfram veggjum.
60|Hvílir í Panthéon í París|panth|Hún var flutt þangað 1995 og var fyrsta konan sem fékk þar hvílustað vegna eigin afreka. Pierre hvílir hjá henni.
60|Nefndi frumefnið pólon eftir heimalandinu|polon|Hjónin fundu það 1898. Pólland var þá ekki til sem sjálfstætt ríki heldur skipt milli Rússlands, Prússlands og Austurríkis, svo nafnið var líka pólitísk yfirlýsing.
60|Dóttir hennar fékk líka Nóbelsverðlaun|dott,irene|Irène Joliot-Curie fékk efnafræðiverðlaunin 1935 með manni sínum, Frédéric. Þau bjuggu til ný geislavirk efni. Fjölskyldan á fleiri Nóbelsverðlaun en nokkur önnur.
60|Maðurinn hennar dó undir hestvagni|vagn,hestv,hest|Pierre rann til á blautri götu í París í apríl 1906 og varð undir þungum vagni. Marie tók við kennslunni hans og byrjaði fyrirlesturinn þar sem hann hafði hætt.
60|Dó úr sjúkdómi sem er rakinn til geislunar|do,lest+geisl/bloð|Hún dó 1934 úr vanmyndunarblóðleysi, þar sem mergurinn hættir að framleiða blóðfrumur. Hún bar geislavirk efni í vösunum og dáðist að því hvernig þau lýstu í myrkri.
60|Hét Maria Skłodowska|sklod,skl,odowska|Hún fæddist í Varsjá 1867 og var yngst fimm systkina. Hún notaði bæði eftirnöfnin alla ævi og skrifaði sig Skłodowska-Curie.
30|Fékk Nóbelsverðlaun tvisvar|tvenn,tveim,tvisvar,tvo,efnafr|Fyrst í eðlisfræði 1903 og svo í efnafræði 1911. Hún er enn sú eina sem hefur fengið verðlaunin í tveimur ólíkum vísindagreinum.
30|Fékk Nóbelsverðlaun fyrst kvenna|fyrst|Hún fékk þau 1903 með Pierre og Henri Becquerel. Nefndin ætlaði fyrst að sleppa henni, en Pierre var varaður við og krafðist þess að hún yrði með.
30|Uppgötvaði radín|radin,radium|Þau unnu það úr mörgum tonnum af úrgangsgrýti í lekum skúr. Þau tóku ekki einkaleyfi á aðferðinni, því þau vildu að vísindin nytu góðs af henni.
30|Var frá Póllandi|polsk,polland,pollandi,varsja|Hún ólst upp í Varsjá, sem Rússar réðu, og vann sem heimiliskennari til að kosta systur sína til náms. Hún flutti til Parísar 1891.
30|Var gift Pierre Curie|pierre,gift,eiginm|Þau kynntust 1894 þegar hana vantaði aðstöðu fyrir rannsóknir. Þau fóru í hjólaferð um Frakkland í brúðkaupsferð.
10|Rannsakaði geislavirkni|geisl|Hún bjó sjálf til orðið geislavirkni. Hún sýndi að geislunin kæmi frá frumeindunum sjálfum, sem breytti hugmyndum manna um efnið.
10|Fékk Nóbelsverðlaun|nobel|Hún fékk þau tvisvar, 1903 og 1911. Seinna skiptið féll í skuggann af fréttum um ástarsamband hennar við eðlisfræðinginn Paul Langevin.
10|Var vísindakona|visind,eðlisfr|Hún var bæði eðlisfræðingur og efnafræðingur og lauk námi við Sorbonne. Frumefnið kúrín er nefnt eftir þeim hjónum.` },
{ n: "Ísland", h: "https://is.wikipedia.org/wiki/%C3%8Dsland", l: `100|Geimfarar Apollo æfðu sig þar fyrir tunglferðir|geimf,apollo,tungl|Þeir komu 1965 og 1967 og æfðu jarðfræði meðal annars við Öskju, því landslagið þótti líkjast tunglinu. Flestir þeirra sem stigu síðar á tunglið höfðu verið í hópnum, þar á meðal Neil Armstrong. Könnunarsafnið á Húsavík segir söguna.
85|Var lengi eitt fárra landa án moskítóflugna|moski,flugna,myflug|Það breyttist í október 2025, þegar moskítóflugur fundust í Kjós í fyrsta sinn í íslenskri náttúru. Þær fundust á rauðvínsböndum sem voru ætluð fiðrildum. Áður var Suðurskautslandið eini annar staðurinn án þeirra.
85|Hundahald var lengi bannað í höfuðborginni|hund|Bannið tók gildi 1924, meðal annars vegna bandorma sem gátu borist í fólk. Slakað var á því 1984 með undanþágum. Þá hafði fjármálaráðherra vakið athygli með því að halda hund í trássi við reglurnar.
85|Þar var ekkert sjónvarp á fimmtudögum|sjonvarp,fimmtud|Ríkissjónvarpið sendi ekki út á fimmtudögum til 1987 og fór líka í sumarfrí í júlí til 1983. Starfsfólkið þurfti frí og fólk átti að gera eitthvað annað. Fyrsta fimmtudagsútsendingin var 1. október 1987.
85|Vegaframkvæmdum hefur verið breytt vegna álfa|alf,huldu|Þekktasta nýlega dæmið er Álftanesvegur, þar sem stór steinn, Ófeigskirkja, var fluttur 2015 áður en vegurinn var lagður. Vegagerðin hefur líka sveigt vegi fram hjá álfahólum.
85|Þar eru engar járnbrautarlestir|lest,jarnbr|Tvær eimreiðar fluttu þó grjót þegar Reykjavíkurhöfn var byggð 1913–1917. Þær eru varðveittar og oft hefur verið rætt um lest til Keflavíkurflugvallar.
60|Nefnd ákveður hvaða mannanöfn má nota|mannan,nofn,nafn,foðurn|Mannanafnanefnd var stofnuð 1991 og metur meðal annars hvort nafn geti tekið eignarfallsendingu. Úrskurðir hennar rata oft í fréttir.
60|Þar koma út óvenju margar bækur miðað við höfðatölu|bæk,bok,rithof|Flestar koma þær út fyrir jól, í svokölluðu jólabókaflóði. Bókatíðindi hafa lengi verið borin í hús svo fólk geti valið gjafir.
60|Þar er reðasafn|reða,reður,typp|Hið íslenzka reðasafn er í Reykjavík en var um tíma á Húsavík. Sigurður Hjartarson byrjaði að safna eftir að hann fékk nautstyppi að gjöf sem átti að vera svipa.
60|Bjór var bannaður til 1989|bjor|Áfengisbannið tók gildi 1915. Vín var leyft aftur 1922 og sterkt áfengi 1935, en bjórinn sat eftir í meira en hálfa öld. Bjórdagurinn er haldinn 1. mars.
60|Þar er enginn her|herlaus,enginn her,engan her,ekki her,hers,ekki með her|Landið er samt stofnaðili að NATO frá 1949. Landhelgisgæslan sér um eftirlit á hafinu og Bandaríkjamenn ráku herstöð í Keflavík til 2006.
60|Hafði betur í þorskastríðunum við Breta|þorsk,bret|Átökin stóðu með hléum frá 1958 til 1976 og snerust um stækkun landhelginnar, loks í 200 mílur. Varðskipin beittu klippum sem skáru veiðarfærin aftan úr breskum togurum.
60|Kaus fyrst landa konu forseta í lýðræðislegum kosningum|vigdis,forset|Vigdís Finnbogadóttir var kosin 1980 og sat í sextán ár. Hún var einstæð móðir og hafði verið leikhússtjóri. Sigurinn vakti athygli um allan heim.
60|Liggur á mótum tveggja jarðskorpufleka|flek,jarðskorp|Norður-Ameríkuflekann og Evrasíuflekann rekur í sundur um það bil tvo sentimetra á ári. Skilin sjást vel á Þingvöllum og valda bæði eldgosum og jarðskjálftum.
60|Hefur tvisvar orðið í öðru sæti í Eurovision|eurov,juro,selm|Selma Björnsdóttir náði því 1999 með All Out of Luck og Jóhanna Guðrún 2009 með Is It True?. Landið tók fyrst þátt 1986 með Gleðibankanum.
60|Vann England á EM í fótbolta 2016|fotbolt,england|Leikurinn fór 2–1 í Nice og kom Íslandi í átta liða úrslit. Ragnar Sigurðsson og Kolbeinn Sigþórsson skoruðu. Víkingaklappið varð frægt um allan heim.
60|Þar er stærsti jökull Evrópu að rúmmáli|jokul,jokl|Vatnajökull þekur um átta prósent landsins og er víða mörg hundruð metra þykkur. Undir honum eru virk eldfjöll, meðal annars Grímsvötn.
60|Húsin eru hituð með jarðhita|jarðh,hverir,hverum,hveri,geysir,heitt,sund,laug|Um níu af hverjum tíu húsum fá heita vatnið beint úr jörðinni. Afgangsvatn er notað í sundlaugar og til að bræða snjó af gangstéttum.
60|Þar er fleira sauðfé en fólk|kind,rollu,rollur,sauð|Þetta á helst við á sumrin, þegar lömbin bætast við og féð gengur frjálst á afréttum. Á haustin er því smalað og dregið í dilka í réttum.
30|Alþingi var stofnað þar árið 930|alþing,930|Það kom saman á Þingvöllum og er oft kallað elsta starfandi þing heims. Það lá þó niðri 1800–1845. Lögsögumaðurinn fór með lögin eftir minni.
30|Eldgos þar stöðvaði flug í Evrópu 2010|eyjafj,gos,eldfj,eldgos|Askan úr Eyjafjallajökli stöðvaði um 100.000 flugferðir í apríl 2010. Erlendir fréttamenn glímdu mikið við framburðinn á nafninu.
30|Varð lýðveldi 1944|1944,sjalfst,lyðv|Lýðveldið var stofnað á Þingvöllum 17. júní, á afmælisdegi Jóns Sigurðssonar. Danmörk var þá hernumin af Þjóðverjum og kveðja barst frá konungi.
10|Höfuðborgin heitir Reykjavík|reykjav|Ingólfur Arnarson er sagður hafa sest þar að um 874. Gufan úr hverunum gaf staðnum nafn. Borgin er nyrsta höfuðborg sjálfstæðs ríkis.
10|Þar sjást norðurljós|norðurlj|Þau sjást helst frá september fram í apríl þegar er dimmt og heiðskírt. Þau verða til þegar agnir frá sólinni rekast á lofthjúp jarðar.
10|Er eyja í Atlantshafi|eyja,eyland,atlant|Hún varð til við eldvirkni á Atlantshafshryggnum og er jarðfræðilega mjög ung. Hún er rúmlega 100.000 ferkílómetrar.
10|Víkingar settust þar að|viking,landnam|Landnámið hófst á seinni hluta 9. aldar og fólkið kom mest frá Noregi. Erfðarannsóknir sýna að margar kvennanna voru frá Bretlandseyjum.` },
{ n: "Japan", h: "https://en.wikipedia.org/wiki/Japan", l: `100|Þar eru eyjar þar sem fleiri kettir búa en fólk|katta,kott,kett,kisu|Frægust er Aoshima, þar sem aðeins þrír íbúar voru eftir í árslok 2026 en um fimmtíu kettir. Sjómenn fluttu kettina þangað til að veiða mýs. Þeir voru allir geldir 2018, svo þeim fer fækkandi.
100|Þar er eitt elsta hótel heims, frá árinu 705|hotel|Nishiyama Onsen Keiunkan er við heitar laugar í Yamanashi og er í heimsmetabók Guinness. Sama ættin rak það í um fimmtíu kynslóðir.
100|Kanínur ganga lausar á eyjunni Okunoshima|kanin|Þær eru mörg hundruð og eltast við ferðamenn með mat. Á eyjunni var leynileg eiturgasverksmiðja í seinni heimsstyrjöld og hún var þá tekin út af kortum.
85|Þar eru ræktaðar ferkantaðar vatnsmelónur|melon,vatnsmel|Bændur í Zentsuji láta þær vaxa í ferköntuðum mótum. Hugmyndin var að þær pössuðu betur í ísskáp, en þær eru oftast tíndar óþroskaðar og notaðar sem rándýrt skraut.
85|Margir borða KFC á jólunum|kfc,kentuck,kjukling|Þetta byrjaði með auglýsingaherferð 1974. Kristnir eru fáir í landinu og engin jólahefð var fyrir. Nú pantar fólk fötuna með margra vikna fyrirvara.
85|Þar ríkir elsta samfellda konungsætt heims|ætt,elst|Ættin rekur sig aftur til Jimmu keisara árið 660 f.Kr., en hann er goðsagnapersóna. Öruggar heimildir ná aftur til um 6. aldar.
60|Þar eru milljónir sjálfsala|sjalfsal|Þeir eru um fjórar milljónir ef allar gerðir eru taldar. Flestir selja drykki, bæði heita og kalda, en líka er hægt að fá núðlur, regnhlífar og fleira.
60|Lokaði sig af frá umheiminum í rúm 200 ár|lokað,einangr|Lokunin stóð frá fyrri hluta 17. aldar til 1853, þegar bandarísk herskip þvinguðu landið til að opnast. Hollendingar fengu einir Evrópumanna að versla, á lítilli manngerðri eyju við Nagasaki.
60|Klósettin eru með tökkum og upphitaðri setu|klosett,salern|Þau skola, þurrka og spila stundum hljóð til að fela önnur. Fyrirtækið TOTO kynnti Washlet-setuna 1980 og hún er nú á flestum heimilum.
60|Þar varð kjarnorkuslys í Fukushima 2011|fukush,tsunam,floðb|Flóðbylgja eftir jarðskjálfta að stærð 9 lamaði kælingu kjarnorkuversins 11. mars. Þrír kjarnaofnar bráðnuðu og yfir 100.000 manns þurftu að flytja.
60|Þar er pappírsbrotið origami upprunnið|origam,pappir|Nafnið er úr orðunum að brjóta og pappír. Sagt er að sá sem brýtur þúsund trönur fái ósk uppfyllta.
60|Þar eru ortar hækur|hæku,haiku|Hefðbundin hæka er þrjár línur með fimm, sjö og fimm atkvæðum og vísar oft í árstíð. Matsuo Bashō á 17. öld er frægasta hækuskáldið.
60|Þar starfa geisjur|geis|Þær eru þjálfaðar í dansi, tónlist og samræðulist og námið tekur mörg ár. Flestar starfa nú í Kyoto, þar sem nemarnir kallast maiko.
60|Þar er vinstri umferð|vinstr|Ein skýringin er að samúræjar báru sverðið á vinstri hlið og vildu mætast hægra megin. Breskir verkfræðingar höfðu líka áhrif þegar fyrstu lestirnar komu.
60|Þar er mikið um karókí|karok|Trommarinn Daisuke Inoue smíðaði eina fyrstu vélina 1971 en tók ekki einkaleyfi. Orðið merkir tóm hljómsveit.
60|Er gert úr þúsundum eyja|eyja,eyjar,eyju|Ný talning 2023 sýndi rúmlega 14.000 eyjar, tvöfalt fleiri en áður var talið. Flestir búa á fjórum þeim stærstu, og er Honshu fjölmennust.
60|Þar er keisari|keisar|Naruhito tók við 2019 þegar faðir hans sagði af sér. Hann hefur engin pólitísk völd. Embættið er það eina í heiminum sem ber enn keisaratitil.
60|Réðst á Pearl Harbor 1941|pearl|Árásin á bandaríska flotann á Hawaii var gerð að morgni 7. desember. Um 2.400 manns létust og Bandaríkin fóru í stríðið daginn eftir.
60|Þar eru tíðir jarðskjálftar|skjalft,jarðskj|Landið er á mótum fjögurra jarðskorpufleka og þar verður stór hluti af sterkustu skjálftum heims. Börn æfa viðbrögð reglulega í skólum.
30|Er heimaland Nintendo og Sony|ninten,mario,pokem,sony,playst,toyota|Nintendo byrjaði 1889 á því að framleiða spil. Sony var stofnað eftir stríð og sló í gegn með Walkman og síðar PlayStation.
30|Kjarnorkusprengjum var varpað á Hiroshima og Nagasaki|hiros,nagas,kjarnork,atom|Það gerðist 6. og 9. ágúst 1945 og kostaði líklega um 200.000 manns lífið á því ári. Þetta er í eina skiptið sem slíkum vopnum hefur verið beitt í stríði.
30|Fuji er hæsta fjallið|fuji|Það er 3.776 metra hátt eldfjall sem gaus síðast 1707. Í björtu veðri sést það frá Tókýó.
30|Er heimaland manga og anime|manga,anime,teikni|Manga er myndasögur sem eru lesnar frá hægri til vinstri og anime er teiknimyndir. Bækur eins og One Piece hafa selst í hundruðum milljóna eintaka.
30|Þar voru samúræjar|samur,ninja|Þeir voru stríðsmannastétt sem réði landinu um aldir. Stéttin var lögð niður á 19. öld og þeim bannað að bera sverð á almannafæri.
30|Er frægt fyrir kirsuberjatré|kirsub|Fólk safnast saman undir trjánum á vorin og kallar það hanami. Veðurstofur spá fyrir um blómgunina, sem stendur aðeins í eina til tvær vikur.
30|Þar eru hraðlestir|hraðl,lest,shink|Shinkansen byrjaði 1964, rétt fyrir Ólympíuleikana í Tókýó. Lestirnar fara á um 300 kílómetra hraða og meðalseinkun er innan við ein mínúta.
30|Þar er keppt í súmóglímu|sumo,glim|Kapparnir reyna að ýta andstæðingnum út úr hringnum eða fella hann. Þeir strá salti fyrir glímuna til að hreinsa hann. Þyngdarflokkar eru engir í atvinnumennsku.
10|Höfuðborgin er Tókýó|toky|Hún hét áður Edo og fékk núverandi nafn 1868. Stórborgarsvæðið er eitt það fjölmennasta í heimi, með yfir 35 milljónir íbúa.
10|Þar er borðað sushi|sush,hrisgr,fisk|Sushi þróaðist úr aðferð til að geyma fisk í gerjuðum hrísgrjónum. Orðið vísar í súr hrísgrjónin en ekki fiskinn. Hrár fiskur án þeirra heitir sashimi.
10|Er í Asíu|asi|Það er austast í álfunni, úti fyrir Kóreu, Kína og Rússlandi. Heiti landsins á japönsku, Nihon, merkir uppruni sólar.
10|Fáninn er hvítur með rauðum hring|fan,rauð|Hringurinn táknar sólina og fáninn er kallaður Hinomaru. Hann hafði lengi verið notaður en varð ekki formlega þjóðfáni fyrr en 1999.` },
{ n: "Ástralía", h: "https://en.wikipedia.org/wiki/Australia", l: `100|Forsætisráðherra landsins hvarf þegar hann fór að synda 1967|holt,hvarf,tynd,forsætis|Harold Holt fór í sjóinn við Cheviot-strönd 17. desember 1967 og sást aldrei aftur. Líkið fannst ekki og samsæriskenningar spruttu upp, meðal annars um kínverskan kafbát. Sundlaug í Melbourne er nefnd eftir honum.
100|Flytur út úlfalda til Miðausturlanda|ulfald,kamel|Úlfaldar voru fluttir inn á 19. öld til að bera vörur um eyðimörkina og svo sleppt þegar bílar tóku við. Þar er nú stærsti villti úlfaldastofn heims.
100|Þar er bleikt stöðuvatn|bleik|Hillier-vatn er á eyju við suðurströndina. Liturinn kemur af örverum og þörungum sem þrífast í mjög söltu vatni, og vatnið helst bleikt þótt það sé sett í flösku.
85|Laut í lægra haldi í stríði við emúa 1932|emu/strið+fugl|Um 20.000 emúar eyðilögðu hveitiakra í Vestur-Ástralíu. Herinn mætti með tvær vélbyssur, en fuglarnir dreifðu sér og hlupu hraðar en bílarnir. Eftir rúman mánuð gafst herinn upp.
85|Vombatar þar kúka teningum|vombat,tening|Þarmarnir eru misteygjanlegir og móta hægðirnar í teninga. Teningarnir rúlla ekki af steinum og trjábolum, þar sem vombatar merkja sér svæði. Rannsókn á þessu fékk Ig Nóbelsverðlaun 2019.
85|Þar er yfir 5.000 kílómetra girðing gegn dingóhundum|girð,ding|Hún var reist á 9. áratug 19. aldar og er um 5.600 kílómetrar, ein lengsta girðing heims. Hún ver sauðfé í suðausturhluta landsins.
85|Kanínum var sleppt þar og þær urðu að plágu|kanin|Thomas Austin sleppti um tveimur tugum 1859 til að geta stundað veiðar. Á nokkrum áratugum urðu þær að hundruðum milljóna. Bæði girðingar og veirur hafa verið notaðar gegn þeim.
60|Keppir í Eurovision|eurov,juro|Landinu var boðið 2015 í tilefni af sextíu ára afmæli keppninnar og fékk svo að halda áfram. Dami Im lenti í öðru sæti 2016. Þar er keppnin sýnd snemma morguns.
60|Það er skylda að kjósa í kosningum|kjos,kosn,skyld|Reglan er frá 1924 og þeir sem mæta ekki án gildrar ástæðu fá litla sekt. Kjörsókn er því oftast um 90 prósent. Hefð er fyrir því að selja pylsur á kjörstöðum.
60|James Cook lýsti austurströndina eign Breta|cook|Hann gerði það 1770 á skipinu Endeavour þótt fólk hefði búið þar í tugþúsundir ára. Hann nefndi svæðið Nýju Suður-Wales.
60|Var fanganýlenda Breta|fang,nylend|Fyrstu skipin komu í janúar 1788 og alls voru um 162.000 fangar sendir þangað til 1868. Margir höfðu aðeins framið smáglæpi, til dæmis stolið mat.
60|Frumbyggjar hafa búið þar í tugþúsundir ára|frumb|Menning þeirra er oft talin sú elsta samfellda í heimi, að minnsta kosti 50.000 ára gömul. Áður en Evrópumenn komu voru töluð þar yfir 250 tungumál.
60|Ólympíuleikarnir 2000 voru í Sydney|olymp|Cathy Freeman tendraði eldinn og vann svo 400 metra hlaup. Vala Flosadóttir fékk þar brons í stangarstökki.
60|Þar eru jól um hásumar|jol,sumar|Þá er oft yfir 30 stiga hiti og margir halda upp á daginn með grilli eða strandferð. Snjór er samt algengur á jólakortunum.
30|Höfuðborgin er Canberra en ekki Sydney|canb,kanb|Sydney og Melbourne vildu báðar titilinn, svo ný borg var byggð á milli þeirra. Hún var stofnuð 1913 og þingið flutti þangað 1927.
30|Breiðnefurinn lifir þar|breiðn,mjon|Það er spendýr sem verpir eggjum og karldýrið er með eitraðan spora á afturfótum. Þegar fyrsti hamurinn barst til Englands héldu menn að hann væri falsaður.
30|Tasmaníudjöfullinn lifir þar|tasman|Hann er pokadýr á stærð við lítinn hund og gefur frá sér skelfileg öskur. Smitandi krabbamein í andliti hefur fækkað honum mikið frá því á 10. áratugnum.
30|Þar er kletturinn Uluru|ulur,ayers|Hann er 348 metra hár og heilagur í augum Anangu-fólksins. Bannað hefur verið að klífa hann frá 2019. Hann hét áður Ayers Rock á kortum.
30|Þar er Kóralrifið mikla|koral,rif|Það er um 2.300 kílómetra langt og er stærsta mannvirki lífvera á jörðinni. Hlýnun sjávar hefur valdið mikilli fölnun kóralla undanfarna áratugi.
30|Þar er frægt óperuhús|oper|Daninn Jørn Utzon teiknaði húsið í Sydney en hætti í deilum og sá það aldrei fullbúið. Það var opnað 1973, tíu árum á eftir áætlun og margfalt dýrara en til stóð.
30|Kóalabirnir búa þar|koal,koalab|Þeir eru pokadýr en ekki birnir og sofa allt að tuttugu tíma á dag. Þeir éta nær eingöngu lauf tröllatrjáa, sem eru eitruð flestum öðrum dýrum.
30|Þar er mikið af eitruðum og hættulegum dýrum|eitr,snak,slong,kongul,krokod,hakarl,hættul|Þar er meðal annars taipansnákurinn, sem er með eitt öflugasta snákaeitur í heimi. Dauðsföll eru þó fá, því móteitur er til við flestu.
10|Þar eru kengúrur|keng|Þær eru fleiri en íbúarnir samkvæmt flestum talningum. Unginn fæðist á stærð við baun og vex í poka móðurinnar. Kengúran og emúinn eru í skjaldarmerki landsins.
10|Sydney er stærsta borgin|sydn|Þar búa yfir fimm milljónir manna, þótt Melbourne sé álíka stór og deilt sé um hvor hafi vinninginn. Borgin byrjaði sem fanganýlenda 1788.
10|Er í Eyjaálfu|heimsalf,eyjaalf,eyja,suðurhv|Það er langstærsta land álfunnar og það sjötta stærsta í heimi. Flestir búa við ströndina, því miðjan er að mestu eyðimörk.
10|Þar er töluð enska|ensk|Hreimurinn er auðþekktur og mikið er um styttingar. Arvo er síðdegi, barbie er grill og thongs eru sandalar. Enska er þó hvergi skráð í lög sem opinbert mál.` },
{ n: "Egyptaland", h: "https://en.wikipedia.org/wiki/Egypt", l: `100|Þar varð fyrsta verkfall sem sögur fara af|verkf|Handverksmenn sem gerðu grafir faraóa í Deir el-Medina lögðu niður vinnu á dögum Ramsesar III., um 1155 f.Kr. Þeir höfðu ekki fengið kornið sitt og settust niður við hof. Papýrus í Tórínó segir frá þessu.
100|Milljónir dýra voru gerðar að múmíum|mumi+dyr,kott,katt,kett,fugl,krokod|Kettir, hundar, íbisfuglar og krókódílar voru seldir pílagrímum sem fórnir til guðanna. Rannsóknir sýna að sumir pakkarnir voru nær tómir. Á 19. öld voru kattamúmíur fluttar út og malaðar í áburð.
100|Verkamenn við pýramídana fengu bjór í laun|bjor,brauð|Skammturinn var fjórir til fimm lítrar á dag. Bjórinn var þykkur, næringarríkur og frekar veikur. Verkamennirnir voru launaðir en ekki þrælar, eins og áður var talið.
85|Var um tíma eitt ríki með Sýrlandi|syrl|Sameinaða arabíska lýðveldið var stofnað 1958 undir forystu Nassers. Sýrland sagði sig úr því eftir valdarán 1961, en Egyptaland hélt nafninu í tíu ár til viðbótar.
85|Færri pýramídar eru þar en í Súdan|sudan|Í Súdan eru yfir 200 pýramídar frá konungsríkinu Kús en í Egyptalandi rúmlega 100. Þeir súdönsku eru minni og brattari. Konungar Kús réðu um tíma yfir Egyptalandi.
85|Heilt hof var flutt vegna stíflu|abu simb,stifl,aswan,asvan|Abu Simbel var sagað í yfir þúsund blokkir og flutt um 65 metrum hærra á árunum 1964–1968. Annars hefði það horfið undir vatnið við Aswan-stífluna. Fleiri hof voru líka flutt.
85|Akhenaten reyndi að koma á eingyðistrú|akhen,aton,aten,eingyð|Hann lét aðeins dýrka sólskífuna Aten og byggði nýja höfuðborg um 1350 f.Kr. Nefertítí var kona hans. Eftir dauða hans var öllu snúið til baka, líklega á dögum Tútankhamons.
60|Heilinn var dreginn út um nefið á líkum|heilin,heila ,heilan,heili,um nef,krukk,liffær|Notaður var krókur úr málmi eða viði og heilanum svo hent, því hann þótti ekki skipta máli. Hjartað var hins vegar skilið eftir, enda talið miðstöð hugsunar.
60|Hatshepsut var faraó og bar gerviskegg|hatsh,skegg|Hún ríkti í rúm tuttugu ár á 15. öld f.Kr. og var sýnd með skegg, sem var tákn konungsvalds. Eftirmaður hennar lét höggva nafn hennar af mörgum minnismerkjum.
60|Kettir voru þar í hávegum hafðir|kott,katt,kett|Þeir veiddu mýs og snáka og tengdust gyðjunni Bastet. Heródótos segir að heimilisfólk hafi rakað af sér augabrúnirnar af sorg þegar köttur dó.
60|Súesskurðurinn er þar|sues,suez,skurð|Hann var opnaður 1869 og tengir Miðjarðarhaf og Rauðahaf, svo skip sleppa við að sigla suður fyrir Afríku. Gámaskipið Ever Given festist þar 2021 og stöðvaði umferð í sex daga.
60|Rósettusteinninn fannst þar|rosett,champ|Hann fannst 1799 og er með sama texta á þremur leturgerðum. Champollion notaði hann til að ráða myndletrið 1822. Steinninn er nú í Lundúnum.
60|Mótmæli felldu forsetann þar 2011|nasser,mubar,arabiska vor,tahrir,motmæl|Hosni Mubarak hafði ríkt í tæp þrjátíu ár þegar hann sagði af sér eftir 18 daga mótmæli á Tahrir-torgi. Þetta var hluti af arabíska vorinu.
60|Þar var frægt bókasafn og viti í Alexandríu|boka,alexandr,viti|Safnið átti að geyma alla þekkingu heims og er talið hafa hnignað smám saman frekar en horfið í einum bruna. Vitinn var yfir 100 metrar og eitt af sjö undrum fornaldar.
60|Hluti landsins er í Asíu|asi,sinai|Sínaískagi er austan við Súesskurðinn og telst til Asíu. Ísrael hernam hann 1967 en skilaði honum eftir friðarsamninga.
60|Fótboltamaðurinn Mo Salah er þaðan|salah|Hann varð goðsögn hjá Liverpool og hefur ítrekað orðið markakóngur ensku deildarinnar. Heimaþorpið hans heitir Nagrig og hann hefur gefið þangað mikið fé.
30|Er að mestu eyðimörk|eyðim,sahar,sand|Yfir 90 prósent landsins eru eyðimörk. Líbýueyðimörkin er vestan við Níl, þar sem fundist hafa steingerðir hvalir.
30|Þar er töluð arabíska|islam,musl,arab|Hún breiddist út eftir landvinninga múslima á 7. öld. Egypska mállýskan skilst víða, því bíómyndir og tónlist þaðan eru vinsælar.
30|Þar var skrifað á papýrus|papyr|Hann er gerður úr stönglum sefplöntu sem óx við Níl. Orðið pappír er dregið af heitinu, þótt pappírinn sjálfur sé kínversk uppfinning.
30|Níl rennur þar um|nil|Hún er um 6.650 kílómetrar og oft talin lengsta á heims. Um 95 prósent íbúanna búa nálægt henni, á litlum hluta landsins. Hún rennur til norðurs.
30|Þar var skrifað með myndletri|hier,myndl,letur|Táknin gátu staðið bæði fyrir hljóð og heil orð og voru mörg hundruð. Kunnáttan týndist í um 1.400 ár, þar til Champollion réð letrið 1822.
30|Gröf Tútankhamons fannst þar 1922|tut,carter|Howard Carter fann hana í Konungadalnum nær óspillta. Gullgríman vegur um tíu kíló. Dauði fjárhagslegs bakhjarls hans nokkrum mánuðum síðar kveikti söguna um bölvun.
30|Þar er Sfinxinn mikli|sfinx|Hann er með ljónsskrokk og mannshöfuð og er um 73 metra langur. Nefið er horfið, en það var farið löngu áður en Napóleon kom þangað.
30|Þar voru gerðar múmíur|mumi|Ferlið tók um 70 daga og fólst aðallega í þurrkun með salti. Líkaminn varð að varðveitast svo sálin gæti ratað aftur í hann.
30|Kleópatra ríkti þar|kleop|Hún ríkti 51–30 f.Kr. og var af grískri ætt. Eftir dauða hennar varð landið rómverskt.
10|Þar eru pýramídar|piram,pyram|Þeir frægustu eru í Gísa og eru um 4.500 ára. Sá stærsti er úr rúmlega tveimur milljónum steina og var hæsta mannvirki heims í tæp 4.000 ár.
10|Höfuðborgin er Kaíró|kair|Borgin er ein sú stærsta í Afríku og á svæðinu búa yfir 20 milljónir manna. Pýramídarnir í Gísa eru í útjaðri hennar.
10|Er í Afríku|afrik|Það er í norðausturhorni álfunnar, með landamæri að Líbýu og Súdan. Sínaískagi er þó í Asíu.
10|Faraóar ríktu þar|farao|Þeir ríktu í um 3.000 ár og voru taldir guðlegir. Orðið merkti upphaflega stóra húsið og átti við höllina.` },
{ n: "Finnland", h: "https://en.wikipedia.org/wiki/Finland", l: `100|Þar er keppt í farsímakasti|farsimak,simak/kast+sim,farsim|Fyrsta mótið var haldið í Savonlinna árið 2000. Keppt er í lengd og í frjálsum stíl, þar sem dómarar meta tilþrifin. Bestu köstin fara yfir 100 metra.
100|Þar er keppt um heimsmeistaratitil í luftgítar|luftg|Keppnin hefur verið haldin í Oulu frá 1996. Keppendur spila í eina mínútu og fá stig fyrir tækni, sviðsframkomu og svokallaða loftkennd. Boðskapurinn er að stríð hætti ef allir spila á luftgítar.
100|Hraðasektir fara eftir tekjum|sekt,tekj|Sektirnar eru reiknaðar út frá dagslaunum. Milljónamæringurinn Anders Wiklöf fékk 121.000 evra sekt árið 2023 fyrir að aka 30 kílómetrum of hratt á Álandseyjum.
85|Þar er keppt um heimsmeistaratitil í að bera eiginkonur|eiginkon,konub/bera,halda+kon|Keppnin er haldin í Sonkajärvi og brautin er 253,5 metrar með hindrunum. Sigurvegarinn fær þyngd konunnar í bjór. Vinsælasta takið er að láta hana hanga á hvolfi á bakinu.
85|Íbúarnir drekka einna mest kaffi í heiminum|kaffi|Hver íbúi notar um tíu kíló á ári og kaffið er yfirleitt ljósbrennt. Kaffihlé eru bundin í marga kjarasamninga.
60|Var undir rússneskri stjórn til 1917|russ,1917|Rússar tóku landið af Svíum 1809 og gerðu það að stórhertogadæmi með eigið þing. Finnar lýstu yfir sjálfstæði 6. desember 1917, í kjölfar rússnesku byltingarinnar.
60|Tölvuleikurinn Angry Birds er þaðan|angry,superc,clash,tolvul|Fyrirtækið Rovio hafði gert 51 leik áður en þessi sló í gegn 2009. Hann var sóttur milljarða sinnum og varð að bíómyndum og leikföngum.
60|Þar er borðaður salmíaklakkrís|salm,lakkr|Bragðið kemur af ammóníumklóríði og er bæði salt og beiskt. Hann er líka notaður í ís og áfengi. Útlendingum bregður oft við fyrsta bita.
60|Hefur átt heimsmeistara í Formúlu 1|raikk,hakk,formul|Þeir eru Keke Rosberg 1982, Mika Häkkinen 1998 og 1999 og Kimi Räikkönen 2007. Það er óvenju mikið fyrir land með um 5,6 milljónir íbúa.
60|Þar er heimabær jólasveinsins, Rovaniemi|jolasv,rovan|Bærinn er við heimskautsbauginn og þar tekur jólasveinninn á móti gestum allt árið. Þangað berast hundruð þúsunda bréfa á ári. Bærinn var endurbyggður eftir að Þjóðverjar brenndu hann 1944.
60|Varðist Sovétmönnum í vetrarstríðinu|vetrarst,simo,leynisk,hayh,sovet|Sovétmenn réðust inn í lok nóvember 1939 með miklu stærri her. Finnar vörðust á skíðum í yfir 30 stiga frosti í rúma þrjá mánuði en misstu að lokum um tíunda hluta landsins.
60|Vann Eurovision með skrímslasveitinni Lordi|lordi,eurov,juro|Lagið Hard Rock Hallelujah vann 2006 með metstigafjölda á þeim tíma. Þetta er enn eini sigur Finna. Söngvarinn, Mr. Lordi, er frá Rovaniemi.
60|Þjóðkvæðið heitir Kalevala|kalev|Elias Lönnrot safnaði gömlum kvæðum og gaf þau út 1835. Verkið styrkti þjóðarvitund Finna og hafði mikil áhrif á Tolkien.
60|Tónskáldið Sibelius var þaðan|sibel|Frægasta verk hans er Finlandia frá 1899, sem var dulbúin mótmæli gegn Rússum. Hann samdi nær ekkert síðustu þrjátíu ár ævinnar.
60|Tungumálið er skylt eistnesku og ungversku|ungv,eist,urolsk,tungum|Finnska er úralskt mál, svo hún er ekki skyld sænsku, rússnesku eða íslensku. Hún hefur fimmtán föll en hvorki kyn né greini.
60|Gekk í NATO 2023|nato|Landið varð 31. aðildarríkið í apríl, eftir innrás Rússa í Úkraínu. Þar með tvöfölduðust landamæri bandalagsins við Rússland, sem eru um 1.340 kílómetrar.
60|Höfundur Linux er þaðan|linux,torv|Linus Torvalds byrjaði á stýrikerfinu 1991, þegar hann var nemi í Helsinki. Það keyrir nú flesta vefþjóna og er grunnurinn að Android.
60|Sænska er líka opinbert mál þar|sænsk|Um fimm prósent landsmanna eiga sænsku að móðurmáli, flestir við ströndina. Landið var hluti af Svíþjóð í um 600 ár og öll börn læra sænsku í skóla.
60|Er þekkt fyrir gott skólakerfi|skol,mennt,pisa,namsar|Landið vakti athygli þegar það varð efst í PISA-könnun um aldamótin. Nemendur byrja sjö ára og taka fá samræmd próf. Árangurinn hefur þó dalað síðustu ár.
30|Þar eru hreindýr og Samar|hreind,lapp,sama,samar|Hreindýrin eru um 200.000 og öll í eigu einhvers. Samar eru frumbyggjar nyrstu héraðanna, með eigið þing og þrjú tungumál innan Finnlands.
30|Nokia er þaðan|nokia|Fyrirtækið byrjaði 1865 sem pappírsmylla og framleiddi líka stígvél og dekk. Það var stærsti farsímaframleiðandi heims í meira en áratug, fram að snjallsímunum.
30|Múmínálfarnir eru þaðan|mumin|Tove Jansson skrifaði og teiknaði sögurnar og kom sú fyrsta út 1945. Hún skrifaði á sænsku. Múmínsafn er í Tampere.
30|Hefur ítrekað mælst hamingjusamasta land heims|haming|Það var í efsta sæti 2026, níunda árið í röð. Könnunin mælir hversu ánægt fólk er með líf sitt en ekki hve oft það brosir.
30|Þar elska allir gufubað|gufub,saun,san|Um þrjár milljónir gufubaða eru í landinu, meira en eitt á hver tvö. Orðið sauna er finnskt og hefðin er á menningarminjaskrá UNESCO.
30|Er kallað þúsund vatna landið|votn,vatn,vatna|Þau eru reyndar um 188.000 ef þau minnstu eru talin með. Saimaa er stærst og þar lifir sjaldgæfur selur í fersku vatni.
10|Höfuðborgin er Helsinki|helsi|Hún tók við af Turku 1812, þegar Rússar vildu hafa höfuðborgina nær sér. Þar er virkið Suomenlinna, sem er á heimsminjaskrá.
10|Er eitt Norðurlandanna|norðurl,skand|Það telst þó oftast ekki til Skandinavíu í þröngum skilningi. Norðurlöndin eru fimm, auk Færeyja, Grænlands og Álandseyja.
10|Fáninn er hvítur með bláum krossi|fan,blar,bla,kross|Blái liturinn er sagður tákna vötnin og sá hvíti snjóinn. Fáninn var tekinn upp 1918, skömmu eftir sjálfstæði.
10|Þar er mikill skógur|skog|Skógur þekur um þrjá fjórðu hluta landsins, meira en í nokkru öðru landi Evrópu. Allir mega ganga þar um og tína ber og sveppi.
10|Þar er kalt og dimmt á veturna|kalt,kuld,snjo,myrk,dimm|Nyrst kemur sólin ekki upp í um fimmtíu daga og heitir tímabilið kaamos. Á sumrin sest hún hins vegar ekki í rúma tvo mánuði á sömu slóðum.` },
{ n: "Sviss", h: "https://en.wikipedia.org/wiki/Switzerland", l: `100|Það er bannað að eiga bara einn naggrís|naggr,marsv|Lögin eru frá 2008 og ná til félagslyndra dýra sem líður illa einum. Hægt hefur verið að leigja naggrís tímabundið þegar annar af tveimur deyr. Reglurnar eiga líka við um páfagauka og gullfiska.
100|Svissneskir hermenn réðust óvart inn í Liechtenstein|liecht,licht,ovart|Um 170 hermenn villtust á næturæfingu í rigningu í mars 2007 og gengu á annan kílómetra inn í landið. Þar er enginn her og enginn tók eftir neinu fyrr en Svisslendingar hringdu og báðust afsökunar.
100|Þar er pláss í byrgjum fyrir nær alla íbúana|byrgi,byrgj,sprengjus,skýli|Lög frá sjöunda áratugnum kváðu á um að allir skyldu eiga öruggt rými ef til kjarnorkustríðs kæmi. Mörg byrgi eru undir íbúðarhúsum og nýtast sem geymslur, vínkjallarar og æfingarými.
85|Konur fengu ekki kosningarétt fyrr en 1971|konur,kven,1971,kosn|Karlar felldu tillöguna í atkvæðagreiðslu 1959 en samþykktu hana 1971. Í hálfkantónunni Appenzell Innerrhoden fengu konur ekki að kjósa í heimabyggð fyrr en dómstóll greip inn í 1990.
85|LSD var fundið upp þar|lsd,hofmann|Albert Hofmann bjó það til í Basel 1938 og uppgötvaði áhrifin fyrir slysni 1943. Þremur dögum síðar tók hann stærri skammt og hjólaði heim í vímu. Sá dagur er kallaður hjóladagurinn.
85|Franskur rennilás var fundinn upp þar|rennil,riflas,velcro|George de Mestral skoðaði krókaldin sem festust í hundinum hans eftir göngutúr 1941 og sá örsmáa króka. Það tók hann um áratug að herma eftir þeim. Velcro er úr frönsku orðunum fyrir flauel og krók.
60|Þar eru oft haldnar þjóðaratkvæðagreiðslur|þjoðarat,atkvæð|Kosið er um málefni allt að fjórum sinnum á ári. Safnist 100.000 undirskriftir þarf að kjósa um breytingu á stjórnarskrá. Tillögu um borgaralaun var hafnað 2016.
60|Skammstöfunin CH er komin úr latínu|helvet,confoed,latin,skammst|Hún stendur fyrir Confoederatio Helvetica, svissneska sambandið. Helvetar voru keltneskur þjóðflokkur á svæðinu. Latínan var valin svo ekkert af tungumálunum fjórum fengi forgang.
60|Fáninn er ferningur|fern,ferk,fan|Aðeins tveir þjóðfánar eru ferningar, þessi og fáni Vatíkansins. Á Ólympíuleikum er þó notuð ílöng útgáfa.
60|Höfuðstöðvar FIFA eru þar|fifa|Alþjóðaknattspyrnusambandið hefur verið í Zürich frá 1932. Lögreglan handtók þar háttsetta menn á hóteli 2015 vegna spillingarmáls.
60|CERN er þar að hluta|cern,hraðal,oreind|Rannsóknarstöðin liggur á landamærunum við Frakkland, nálægt Genf. Þar er 27 kílómetra langur hringur neðanjarðar og þar fannst Higgs-bóseindin 2012.
60|Rauði krossinn var stofnaður þar|rauði kr,rauða kr,dunant|Henry Dunant sá særða hermenn liggja hjálparlausa eftir orrustuna við Solferino 1859. Samtökin urðu til í Genf 1863 og merkið er svissneski fáninn með öfugum litum.
60|Lífverðir páfans koma þaðan|pafa,lifv|Svissneska varðliðið hefur gætt páfans frá 1506. Þeir þurfa að vera kaþólskir, ókvæntir karlar og hafa lokið svissneskri herþjónustu. Skrautlegir búningarnir eru saumaðir í Vatíkaninu.
60|Vilhjálmur Tell er þjóðhetja þar|tell|Hann á að hafa skotið epli af höfði sonar síns með lásboga, eftir að hafa neitað að hneigja sig fyrir hatti landstjórans. Líklega var hann aldrei til.
60|Veraldarvefurinn varð til þar|vefur,internet,netið,vefinn,veraldarv|Bretinn Tim Berners-Lee lagði hann til 1989 þegar hann vann hjá CERN. Hann vildi auðvelda vísindamönnum að deila gögnum. CERN gaf tæknina frjálsa 1993.
30|Er ekki í Evrópusambandinu|esb,evropusam|Kjósendur höfnuðu EES-samningnum naumlega 1992. Landið er samt í Schengen og er með fjölda tvíhliða samninga við sambandið.
30|Tennisleikarinn Roger Federer er þaðan|feder,tennis|Hann er frá Basel og vann tuttugu risatitla, þar af átta á Wimbledon. Hann var boltastrákur á móti í heimabænum áður en hann vann það sjálfur.
30|Þar eru fjögur opinber tungumál|tungum,fjogur,retor|Þau eru þýska, franska, ítalska og retórómanska. Þá síðastnefndu tala aðeins um 60.000 manns. Töluð svissnesk þýska er mjög ólík ritmálinu.
30|Höfuðborgin er Bern en ekki Zürich|bern|Lögin tala reyndar um sambandsborg en ekki höfuðborg. Zürich er stærsta borgin. Björn er í merki Bernar og þar er bjarnargarður við ána.
30|Er þekkt fyrir vasahnífa|hnif,vasah|Karl Elsener smíðaði þá fyrir herinn á 10. áratug 19. aldar og fyrirtækið heitir nú Victorinox. Skrúfjárnið var haft með svo hermenn gætu tekið rifflana í sundur.
30|Er þekkt fyrir hlutleysi|hlutl,strið|Hlutleysið var viðurkennt á Vínarfundinum 1815. Landið heldur samt úti her með herskyldu og gekk ekki í Sameinuðu þjóðirnar fyrr en 2002.
30|Er þekkt fyrir banka|bank|Bankaleyndin var fest í lög 1934 og dró að fé frá öllum heimshornum. Hún hefur verið þrengd mikið á síðustu árum. Credit Suisse féll 2023 og UBS tók bankann yfir.
30|Er þekkt fyrir úr|ur,klukk,rolex,armb|Iðnaðurinn efldist í Genf á 16. öld, þegar Kalvín bannaði skartgripi og gullsmiðir sneru sér að úrum. Rolex, Omega og Swatch eru öll svissnesk.
30|Þar er fjallið Matterhorn|matterh|Það er 4.478 metra hátt á landamærunum við Ítalíu. Það var fyrst klifið 1865 en fjórir af sjö létust á niðurleiðinni. Það var lengi á umbúðum Toblerone.
30|Gjaldmiðillinn er franki|frank|Hann er líka notaður í Liechtenstein og þykir einn traustasti gjaldmiðill heims. Seðlarnir snúa lóðrétt.
10|Er þekkt fyrir súkkulaði|sukkul,tobl|Daniel Peter bjó til mjólkursúkkulaði þar um 1875 með hjálp nágranna síns, Henris Nestlé. Íbúarnir borða sjálfir um tíu kíló á mann á ári.
10|Er þekkt fyrir ost|ost,fond|Götin í Emmentaler myndast þegar bakteríur gefa frá sér gas. Fondue varð þjóðarréttur eftir auglýsingaherferð ostasamtaka á 20. öld.
10|Þar eru Alparnir|alp,fjoll,skið|Þeir þekja um 60 prósent landsins og þar eru tugir tinda yfir 4.000 metrum. Gotthard-lestargöngin undir þeim eru þau lengstu í heimi, 57 kílómetrar.
10|Er í Evrópu|evrop,mið|Það er inni í miðri álfunni og á hvergi land að sjó. Nágrannarnir eru Þýskaland, Frakkland, Ítalía, Austurríki og Liechtenstein.` },
{ n: "Sókrates", h: "https://en.wikipedia.org/wiki/Socrates", l: `100|Stóð kyrr og hugsaði í heilan sólarhring|stoð,kyrr,hreyfð,solarhr|Þetta á að hafa gerst í herbúðunum við Pótídeu. Hinir hermennirnir báru rúmin sín út um kvöldið til að fylgjast með því hvort hann stæði alla nóttina.
100|Lagði til að refsingin yrði ókeypis matur|okeyp,matur,mat,prytan|Þegar hann hafði verið sakfelldur mátti hann stinga upp á refsingu. Hann sagðist eiga skilið að borða ókeypis í ráðhúsinu eins og ólympíumeistarar.
100|Pabbi hans var steinsmiður|steinsm,pabbi,faðir,hoggv|Faðir hans hét Sófróniskos. Sókrates er sagður hafa lært iðnina en hætt til að sinna heimspekinni.
85|Gekk berfættur, meira að segja í frosti|berfæt,skolaus,tasl,skona,skor|Platón segir frá því að í herför við Pótídeu hafi hann gengið berfættur á ís. Hann fór léttar með það en hinir hermennirnir sem voru vel skóaðir.
85|Síðustu orð hans voru um hana sem hann skuldaði|hana,hani,skuldað,asklep/siðust+orð|Hann bað vin sinn Kríton að muna að færa guðinum Asklepíosi hana. Menn deila enn um hvað hann átti við, því Asklepíos var guð lækninga.
85|Var hafður að háði í gamanleik|gamanl,aristof,skyin,hað,grin|Í Skýjunum eftir Aristófanes frá 423 f.Kr. svífur hann um í körfu og kennir mönnum að snúa út úr. Í vörn sinni kenndi hann leikritinu um slæmt orðspor sitt.
85|Heyrði innri rödd sem varaði hann við|rodd,radd,daimon,varað|Hann sagðist hafa heyrt hana frá barnsaldri. Hún sagði honum aldrei hvað hann ætti að gera, aðeins hvað hann ætti að láta ógert.
85|Þótti ljótur|ljot,nef,utstæð,ofrið|Honum er lýst með flatt nef, útstæð augu og bumbu. Hann grínaðist með að nasirnar og augun væru betri en annarra því þau næðu í allar áttir.
85|Barðist sem hermaður|herma,barðist,strið,alkibia|Hann tók þátt í þremur herförum í Pelópsskagastríðinu og fyrir það. Við Pótídeu bjargaði hann lífi Alkibíadesar.
60|Véfréttin í Delfí sagði engan vera vitrari en hann|vefrett,delfi,delf,vitrar,vitrast|Hann skildi þetta ekki og fór að spyrja spekinga bæjarins spjörunum úr. Niðurstaðan var að hann vissi þó að minnsta kosti að hann vissi ekki neitt.
60|Skrifaði ekkert niður sjálfur|skrif,ritað,bok|Það sem við vitum um hann kemur frá öðrum, einkum Platóni og Xenófoni. Þess vegna er óljóst hvað hann sagði í raun og veru.
60|Eiginkona hans hét Xanþippa|xan,kona,konu,konan,gift,kvænt|Hún hefur orð á sér fyrir að hafa verið skapstór. Sagan segir að hún hafi eitt sinn hellt yfir hann úr fötu eftir skammarræðu.
60|Mamma hans var ljósmóðir|ljosmoð,mamma,moðir|Hún hét Fænarete. Hann sagðist stunda sama starf, nema hvað hann hjálpaði mönnum að fæða hugmyndir.
60|Neitaði að flýja úr fangelsinu|flyja,flotta,sleppa,fangel,kriton|Vinur hans Kríton hafði undirbúið flóttann. Sókrates sagðist hafa samþykkt lög borgarinnar með því að búa þar alla ævi.
60|Var dæmdur fyrir að spilla æskunni|spill,æsku,ungd,ungm,guðlast,guðleys,dæmd|Hann var líka sakaður um að trúa ekki á guði borgarinnar. Um 500 manna kviðdómur sakfelldi hann með naumum meirihluta árið 399 f.Kr.
30|Var kennari Platóns|plato|Platón var tæplega þrítugur þegar Sókrates dó. Sókrates er aðalpersónan í flestum verka hans.
30|Kenndi með því að spyrja spurninga|spurn,spyrja,spurð,samræð|Hann spurði þangað til viðmælandinn lenti í mótsögn við sjálfan sig. Aðferðin er kennd við hann og enn notuð í kennslu.
30|Er sagður hafa sagt: ég veit að ég veit ekki neitt|veit|Setningin er stytt útgáfa af því sem hann segir í Málsvörn Sókratesar. Þar segist hann ekki þykjast vita það sem hann veit ekki.
10|Var látinn drekka eitur|eitur,eitr,oðjurt,drekka,drakk|Drykkurinn var gerður úr óðjurt. Platón lýsir því hvernig hann drakk bikarinn rólegur á meðan vinir hans grétu.
10|Var heimspekingur|heimspek,spekin|Eldri heimspekingar fengust mest við eðli heimsins. Hann sneri sér að því hvernig menn ættu að lifa.
10|Var frá Aþenu|aþen,grikk,grisk|Hann fæddist þar um 470 f.Kr. og fór varla úr borginni nema í stríð. Hann eyddi dögunum á torginu og talaði við hvern sem var.` },
{ n: "Alexander mikli", h: "https://en.wikipedia.org/wiki/Alexander_the_Great", l: `100|Líkið er sagt hafa verið varðveitt í hunangi|hunang|Fornar heimildir segja að því hafi verið komið fyrir í gullkistu fullri af hunangi. Hunang rotnar ekki og var því notað til að varðveita lík.
100|Hélt drykkjukeppni þar sem tugir dóu|drykkjuk,keppni,drekka+keppn,do,dou,dauð|Þetta var við útför indversks spekings sem fylgdi hernum. Sigurvegarinn drakk um 13 lítra af víni og dó þremur dögum síðar og um 40 aðrir létust líka.
100|Líki hans var rænt á leiðinni heim|likinu,liki,lik+ræn,stol,stal|Ptólemeus, einn af hershöfðingjum hans, náði líkfylgdinni á sitt vald og fór með líkið til Egyptalands. Enginn veit hvar gröfin er núna.
85|Nefndi borg eftir hestinum sínum|hest,bukef,bucep+borg,nefnd|Borgin hét Búkefala og var þar sem Pakistan er nú. Hesturinn dó þar um 326 f.Kr., líklega úr elli eða sárum.
85|Svaf með Ilíonskviðu undir koddanum|ilion,ilias,homer,kodda|Hann geymdi eintakið með rýtingi undir koddanum. Aristóteles hafði búið textann til handa honum og Akkilles var fyrirmynd hans.
85|Drap vin sinn í ölæði|vin sinn,vininn,kleit,klit/drap,myrt+vin|Kleitos hafði bjargað lífi hans í orustu. Þeir rifust í veislu í Samarkand árið 328 f.Kr. og Alexander sá strax eftir verkinu.
85|Taldi sig son guðs|seif,son guð,guð,amon,ammon|Hann heimsótti véfrétt Ammons í Siwa-vininni í Egyptalandi árið 331 f.Kr. Presturinn er sagður hafa ávarpað hann sem son guðsins.
60|Var krýndur faraó í Egyptalandi|farao,egypt|Egyptar tóku honum sem frelsara undan Persum árið 332 f.Kr. Afkomendur hershöfðingja hans, Ptólemeusar, réðu landinu fram að Kleópötru.
60|Herinn neitaði að fara lengra|neitað,uppreisn,snua við,sneri við|Þetta var við ána Hyfasis á Indlandi árið 326 f.Kr. Hermennirnir höfðu þá verið að heiman í átta ár og hann varð að snúa við.
60|Tamdi hest sem enginn réð við|tamdi,temja,hest,bukef,bucep|Hann var um tíu ára og sá að hesturinn Búkefalos hræddist skuggann sinn. Hann sneri honum að sólinni og komst á bak.
60|Hjó á Gordíonshnútinn|hnut,gord|Spáð var að sá sem leysti hnútinn myndi ráða yfir Asíu. Alexander hjó hann í sundur með sverði árið 333 f.Kr. samkvæmt frægustu sögunni.
60|Aristóteles var kennarinn hans|aristo,kennar|Aristóteles kenndi honum frá 13 ára aldri í um þrjú ár. Námið fór fram í þorpinu Míeza í Makedóníu.
60|Nefndi margar borgir eftir sjálfum sér|margar borg,eftir sjalf,borgir|Plútarkos segir að hann hafi stofnað yfir sjötíu borgir en fræðimenn telja þær færri. Kandahar í Afganistan er oft talin ein þeirra.
60|Faðir hans, Filippus II, var myrtur|filip,faðir,pabbi|Lífvörður myrti hann í brúðkaupi dóttur hans árið 336 f.Kr. Alexander varð þá konungur, tvítugur að aldri.
60|Kveikti í höllinni í Persepólis|persep,kveikt,brennd|Það var árið 330 f.Kr. og heimildum ber ekki saman um ástæðuna. Ein sagan er að það hafi verið ákveðið í drykkjuveislu.
60|Tapaði aldrei stórorustu|tapað,osigr,taplaus|Hann barðist oft við miklu fjölmennari heri. Herkænska hans er enn kennd í herskólum.
60|Dó í Babýlon|babyl|Hann ætlaði að gera borgina að höfuðborg ríkisins. Hún var þar sem Írak er nú.
60|Komst alla leið til Indlands|indland,inds,indv,asi|Þar sigraði hann Póros konung við Hydaspes árið 326 f.Kr. Hann mætti þá stríðsfílum.
30|Dó 32 ára|32,ungur,do ung|Hann veiktist í júní 323 f.Kr. og dó á um tíu til tólf dögum. Enn er deilt um hvort það var malaría, taugaveiki eða eitthvað annað.
30|Lagði Persaveldi undir sig|pers,darius,iran|Hann sigraði Daríus III við Issos og Gágamela. Persaveldi hafði þá verið stærsta ríki heims í um 200 ár.
30|Stofnaði Alexandríu|alexandr|Borgin var stofnuð 331 f.Kr. við Níl og varð miðstöð lærdóms. Þar voru síðar bókasafnið mikla og vitinn í Faros.
10|Var konungur Makedóníu|makedon,konung,grikk,grisk|Makedónía var norðan við Grikkland. Hann tók við ríkinu 336 f.Kr. og réð líka yfir flestum grísku borgríkjunum.
10|Var hershöfðingi og sigurvegari|hersh,herfor,herma,strið,stort riki,storveldi|Á rúmum áratug náði ríki hans frá Grikklandi til Indlands. Það sundraðist fljótt eftir dauða hans.` },
{ n: "Ágústus", h: "https://en.wikipedia.org/wiki/Augustus", l: `100|Bar á sér selskinn til að verjast eldingum|selsk,sel,elding,þrum|Svetóníus segir að hann hafi verið dauðhræddur við þrumuveður. Elding hafði eitt sinn drepið þræl rétt við burðarstólinn hans.
100|Braut óvart nefið af Alexander mikla|nef,alexand|Hann heimsótti gröfina í Alexandríu og snerti líkið. Sagnaritarinn Cassius Dio segir að hluti af nefinu hafi þá dottið af.
100|Gekk á þykkum sólum til að sýnast hærri|sola,solum,solar,upphækk,hærri,lagvax,litill,skom|Svetóníus segir frá þessu og nefnir að hann hafi verið fremur lágvaxinn. Hann lét líka höggva af sér unglegar styttur alla ævi.
100|Setti stjörnumerkið sitt á peninga|stjornum,steingeit|Merkið var steingeit. Hann lét líka birta stjörnuspá sína opinberlega.
85|Spurði á dánarbeði hvort hann hefði leikið hlutverkið vel|hlutverk,danarb,siðustu orð,leikið,klapp|Hann líkti lífinu við gamanleik og bað vini sína að klappa. Hann dó árið 14 e.Kr., tæplega 76 ára.
85|Stofnaði fyrsta slökkvilið Rómar|slokkvil,eldvarn,brunal,bruna|Það var árið 6 e.Kr. og í því voru þúsundir leysingja. Þeir gengu um á nóttunni og voru um leið eins konar lögregla.
85|Sendi dóttur sína í útlegð|dottur,dottir,juliu,julia|Hann hafði sett ströng lög um hjónabandið og Júlía dóttir hans braut þau. Hún var send á litla eyju árið 2 f.Kr. og mátti ekki drekka vín þar.
85|Hrópaði á Varus að skila sér hersveitunum|varus,hersveit,teutob|Þrjár hersveitir féllu í Teutoborgarskógi árið 9 e.Kr. Hann er sagður hafa barið höfðinu í dyrastaf og hætt að klippa sig í marga mánuði.
60|Ríkti í um 40 ár|40 ar,41,fjorut,lengi|Enginn rómverskur keisari ríkti jafn lengi eftir það í Róm. Heilsan var samt léleg alla ævi.
60|Hét upphaflega Oktavíus|okta,octa|Hann fæddist 63 f.Kr. og hét Gaius Octavius. Nafnið Ágústus fékk hann frá öldungaráðinu árið 27 f.Kr. og það merkir hinn virðulegi.
60|Var ættleiddur af Júlíusi Sesar|ættleidd,sesar,cesar,caesar,frænd|Sesar var ömmubróðir hans. Sesar gerði hann að aðalerfingja sínum í erfðaskránni og Ágústus, þá 18 ára, kallaði sig son hans eftir það.
60|Sagðist hafa breytt Róm úr múrsteini í marmara|marmar,murst,byggð|Í sjálfsævisögulegu riti telur hann upp 82 hof sem hann lét gera við á einu ári. Hann lét líka reisa nýtt torg í Róm.
60|Átti eiginkonuna Livíu|livi,kona,konu,gift|Hann skildi við aðra konu sína, Scriboníu, sama dag og hún ól honum dótturina Júlíu. Hjónaband þeirra Livíu stóð í rúma hálfa öld.
60|Sendi skáldið Óvidíus í útlegð|ovid,skald|Óvidíus var sendur til Tomis við Svartahaf árið 8 e.Kr. Sjálfur sagði hann ástæðuna vera kvæði og mistök en skýrði það ekki nánar.
60|Var í þrístjóraveldi með Antóníusi og Lepídusi|þrist,þriveld,þrimenn,lepid|Það var stofnað 43 f.Kr. til að hefna Sesars. Þeir létu drepa fjölda andstæðinga sinna, meðal annars Cíceró.
60|Kom á rómverska friðnum|frið,pax|Pax Romana stóð í um 200 ár. Friðurinn var þó fyrst og fremst innan ríkisins, því barist var við landamærin.
60|Tíberíus tók við af honum|tiber|Tíberíus var stjúpsonur hans og ekki fyrsti kostur. Dóttursynir Ágústusar og fleiri erfingjar dóu á undan honum.
30|Mánuðurinn ágúst heitir eftir honum|manuð|Mánuðurinn hét áður Sextilis. Nafninu var breytt árið 8 f.Kr. því hann hafði unnið marga af sigrum sínum í þeim mánuði.
30|Sigraði Antóníus og Kleópötru|anton,kleop,aktium,actium|Úrslitin réðust í sjóorustunni við Aktíum 31 f.Kr. Hann lagði svo Egyptaland undir Róm árið eftir.
30|Er nefndur í jólaguðspjallinu|jolag,jola,skrasetj,bibli,jesu|Þar segir að boð hafi komið frá honum um að skrásetja skyldi alla heimsbyggðina. Jesús fæddist á valdatíma hans.
10|Var fyrsti keisari Rómar|fyrsti,keisar|Hann kallaði sig sjálfur fyrsta borgara ríkisins til að styggja ekki Rómverja. Valdatíminn er talinn frá 27 f.Kr.
10|Var Rómverji|romverj,romversk,rom|Hann fæddist í Róm árið 63 f.Kr. en fjölskyldan var frá bænum Velitrae. Faðir hans dó þegar hann var fjögurra ára.` },
{ n: "Djengis Khan", h: "https://en.wikipedia.org/wiki/Genghis_Khan", l: `100|Gerði mann sem skaut á hann ör að hershöfðingja|or,skaut,jebe,zurgad+hersh,hann,hest|Örin drap hestinn hans, eða hæfði hann sjálfan eftir öðrum heimildum. Maðurinn gekkst við skotinu og það þótti Djengis Khan virðingarvert. Hann gaf honum nafnið Jebe, sem merkir ör eða örvaroddur.
100|Er sagður hafa fæðst með blóðköggul í hnefanum|bloð,koggul,hnef,lof|Þetta stendur í Leynisögu Mongóla, elsta riti þeirra. Það þótti merki um að hann yrði mikill leiðtogi.
100|Drap hálfbróður sinn|broð,bræðr|Hann var þá enn á barnsaldri og þeir höfðu rifist um veiði. Móðir hans varð æf þegar hún frétti það.
100|Var fangi með tréok um hálsinn|þræl,fang,ok um hals,hals|Tayichiud-ættin tók hann höndum þegar hann var unglingur. Hann rotaði vörðinn með okinu og faldi sig í á.
85|Konunni hans var rænt og hann sótti hana aftur|borte,konunni,kona,konu,eiginkon|Merkítar rændu Börte skömmu eftir brúðkaupið. Hann fékk liðsauka frá bandamönnum og bjargaði henni nokkrum mánuðum síðar.
85|Pabba hans var byrlað eitur|eitr,eitur,byrlað,pabb,faðir,foður|Tatarar eitruðu fyrir Yesügei þegar drengurinn var átta eða níu ára. Ættin yfirgaf þá fjölskylduna og hún lifði á rótum og fiski.
85|Enginn veit hvar hann er grafinn|graf,groð,grof|Sagan segir að allir sem mættu líkfylgdinni hafi verið drepnir til að halda staðnum leyndum. Gröfin er oft talin nálægt fjallinu Burkhan Khaldun.
85|Raðaði í stöður eftir getu en ekki ætt|getu,verðleik,hæfil|Hann braut upp ættbálkana og blandaði þeim saman í herdeildir. Þannig urðu menn tryggir honum en ekki ættinni.
85|Lét Mongóla taka upp ritmál|ritmal,letur,skrift,stafrof|Letrið var fengið frá Úígúrum. Það er skrifað lóðrétt og er enn notað í Innri-Mongólíu.
85|Risastór stytta af honum er í Mongólíu|stytt|Hún er 40 metra há og úr ryðfríu stáli, skammt frá Úlan Bator. Þar situr hann á hesti og hægt er að fara upp í höfuð hestsins.
60|Um hálft prósent karla í heiminum er sagt komið af honum|afkom,prosent,erfðae,dna,gen,ættfað|Rannsókn frá 2003 fann sama Y-litning hjá um 16 milljónum karla. Seinni rannsóknir draga í efa að litningurinn sé frá honum kominn.
60|Leyfði öll trúarbrögð|trua,truf,umburð|Prestar og munkar margra trúarbragða voru undanþegnir skatti. Sjálfur tilbað hann himininn eins og aðrir Mongólar.
60|Dó í herför árið 1227|1227,hestbak,datt|Hann átti þá í stríði við Tangúta í norðvesturhluta Kína. Sumar heimildir segja að hann hafi fallið af hesti en dánarorsökin er óviss.
60|Hét upphaflega Temújin|temu,temj|Hann var nefndur eftir Tatara sem faðir hans hafði tekið til fanga. Titilinn Djengis Khan fékk hann árið 1206.
60|Kom á hraðvirku póstkerfi|post,sendib,boðber,yam|Riðið var milli áningarstaða þar sem beið óþreyttur hestur. Boð gátu borist yfir 200 kílómetra á dag.
60|Var afi Kúblaí Khans|kubla,kubil,afi,sonarson|Kúblaí lauk við að leggja Kína undir Mongóla og stofnaði Yuan-ættina. Marco Polo sagðist hafa starfað hjá honum.
60|Var með her bogmanna á hestbaki|hest,bog,riddar|Hver hermaður hafði nokkra hesta til skiptanna. Þeir gátu skotið í allar áttir á fullri ferð.
30|Lagði undir sig hluta af Kína|kina,peking|Hann náði borginni sem nú heitir Peking árið 1215. Barnabörn hans luku við að leggja landið undir sig.
30|Sameinaði ættbálka Mongóla|samein,ættbalk|Hann var útnefndur stórkhan á þingi árið 1206. Áður höfðu ættbálkarnir barist hver við annan kynslóðum saman.
30|Stofnaði stærsta samfellda landveldi sögunnar|stærst,veldi,heimsv|Það varð stærst eftir hans dag, um 24 milljónir ferkílómetra. Breska heimsveldið varð stærra en það var dreift um allan heim.
30|Var þekktur fyrir grimmd|grimm,milljon,slatr,vond|Borgum sem gáfust upp var oft hlíft en hinum var eytt. Tölur um mannfall eru mjög á reiki en skipta líklega milljónum.
10|Var Mongóli|mong|Hann fæddist um 1162 nálægt ánni Onon. Andlit hans er á mongólskum peningaseðlum.
10|Var stríðsherra|strið,herfor,hersh,keisar,leiðtog,hofðing,khan|Orðið khan merkir höfðingi eða konungur. Ríki hans náði við dauða hans frá Kyrrahafi að Kaspíahafi.` },
{ n: "Kristófer Kólumbus", h: "https://en.wikipedia.org/wiki/Christopher_Columbus", l: `100|Taldi sig hafa séð hafmeyjar|hafmey,sæky|Þetta var í janúar 1493 og hann skrifaði að þær væru ekki eins fallegar og af væri látið. Líklega voru þetta sækýr.
100|Hélt að jörðin væri eins og pera í laginu|peru,pera,perul|Þetta skrifaði hann í þriðju ferðinni árið 1498. Hann taldi jarðnesku paradísina vera á toppnum, þar sem peran mjókkar.
100|Laug að áhöfninni um hversu langt þeir hefðu siglt|laug,lygi,falsað,dagbok,ahofn|Hann skráði réttar vegalengdir hjá sér en sagði áhöfninni lægri tölur. Þannig vildi hann koma í veg fyrir hræðslu og uppreisn.
100|Bein hans voru flutt yfir Atlantshaf eftir dauða hans|bein,likams,grafinn,grof,sevil|Þau fóru frá Spáni til Hispaníólu, Kúbu og aftur til Sevilla. Dóminíska lýðveldið segist líka eiga bein hans.
85|Notaði tunglmyrkva til að hræða heimamenn til að gefa sér mat|myrkv,almanak|Hann var strand á Jamaíku árið 1504 og fann myrkvann í almanaki. Hann sagði að guð sinn væri reiður og heimamenn komu hlaupandi með mat.
85|Var fluttur heim í hlekkjum|hlekk,handtek,fang,jarn|Hann var landstjóri á Hispaníólu og var handtekinn árið 1500 eftir kvartanir um harðstjórn. Konungshjónin slepptu honum en hann fékk ekki embættið aftur.
85|Gæti hafa komið til Íslands|island|Sonur hans hafði eftir honum í ævisögu að hann hefði siglt norður fyrir eyjuna Thule 1477. Fræðimenn deila um hvort hann átti við Ísland og hvort sagan er sönn.
85|Hélt að jörðin væri miklu minni en hún er|minni,ummal,reikn|Hann taldi að um 4.400 kílómetrar væru frá Kanaríeyjum til Japans. Rétt tala er um 20.000 kílómetrar.
60|Portúgalskonungur hafnaði honum fyrst|portug,hafnað|Sérfræðingar Jóhannesar II töldu réttilega að hann vanmæti fjarlægðina. Hann leitaði þá til Spánar og beið þar í mörg ár eftir svari.
60|Er tengdur sögunni um eggið|egg|Hann á að hafa skorað á menn að láta egg standa upp á endann og braut svo undan því. Sama saga var áður sögð um arkitektinn Brunelleschi.
60|Santa María strandaði á jólum|strand,jol|Skipið tók niðri við Hispaníólu á jóladag 1492. Úr viðnum var reist virki sem fékk nafnið La Navidad, eða jólin.
60|Fór í fjórar ferðir|fjorar,fjorum,4 ferð|Hann fór 1492, 1493, 1498 og 1502. Í annarri ferðinni var hann með 17 skip og yfir þúsund manns.
60|Kom aldrei til Norður-Ameríku|aldrei,norður am,meginland|Hann sigldi um Karíbahafið og kom að strönd Mið- og Suður-Ameríku. Bandaríkjamenn halda samt upp á daginn hans í október.
60|Kom illa fram við frumbyggja og hneppti þá í þrældóm|þræl,frumbygg,grimm,harðstj|Hann sendi hundruð Taíno-manna sem þræla til Spánar. Stærstur hluti íbúa Hispaníólu dó á fáum áratugum, einkum úr sjúkdómum.
60|Var frá Genúa|genua,genova,ital|Hann fæddist þar um 1451 og var sonur vefara. Borgin var þá sjálfstætt lýðveldi.
60|Tók fyrst land á Bahamaeyjum|baham,san salv,karib|Heimamenn kölluðu eyjuna Guanahani en hann gaf henni nafnið San Salvador. Ekki er alveg víst um hvaða eyju er að ræða.
30|Kólumbía heitir eftir honum|kolumbia,columbia,land heit|Hann kom þangað aldrei sjálfur. Höfuðborg Bandaríkjanna er líka í umdæmi sem er kennt við hann, District of Columbia.
30|Hélt að hann hefði komist til Asíu|asi,indi,indl,helt|Hann hélt því fram til dauðadags. Þess vegna kallaði hann íbúana indíána.
30|Sigldi á Ninu, Pintu og Santa Maríu|nina,ninu,pint,santa mar,þrju skip,þremur skip|Um 90 manns voru í fyrstu ferðinni. Santa María var stærst en Nina var í mestu uppáhaldi hjá honum.
30|Ísabella og Ferdinand kostuðu ferðina|isabel,ferdin,spann,spæn,spanar|Þau höfðu þá nýlokið við að vinna Granada af márum. Hann fékk loforð um aðalstign og tíund af öllum auði sem fyndist.
30|Sigldi yfir Atlantshafið 1492|1492,atlants|Hann lagði af stað frá Palos 3. ágúst og sá land 12. október. Hann fyllti á vistir á Kanaríeyjum á leiðinni.
30|Leifur Eiríksson var á undan honum|leif,vikin,undan|Leifur kom til Vínlands um árið 1000. Minjar um norræna menn fundust á Nýfundnalandi árið 1960.
10|Fann Ameríku|amerik,nyja heim|Þar bjuggu þá þegar tugir milljóna manna. Ameríka heitir hins vegar eftir Amerigo Vespucci.
10|Var sæfari|sæfar,landkonn,sigldi,sjom,skip,sigling|Hann fór ungur á sjó og sigldi bæði um Miðjarðarhaf og til Vestur-Afríku. Hann dó í Valladolid á Spáni 1506.` },
{ n: "Michelangelo", h: "https://en.wikipedia.org/wiki/Michelangelo", l: `100|Falsaði forngrip og seldi kardínála|fals,fornan,forngr,kardin,kupid,amor|Hann gerði sofandi Kúpíd um 1496 og verkið var látið líta út fyrir að vera fornt. Kardínálinn komst að svikunum en hreifst af hæfileikunum og bauð honum til Rómar.
100|Málaði gagnrýnanda sinn í helvíti með asnaeyru|asna,gagnryn,biagio,helviti|Biagio da Cesena, siðameistari páfa, kvartaði yfir nektinni í Dómsdegi. Páfi á að hafa svarað að hann réði engu í helvíti og gæti því ekki hjálpað.
100|Svaf í stígvélunum svo húðin losnaði með þeim|stigv,skom,huð,klofh|Ævisöguritarinn Condivi, sem þekkti hann vel, segir frá þessu. Hann bjó afar fátæklega þótt hann væri vellauðugur.
85|Nefbrotnaði í slagsmálum við annan listamann|nef,nefbrot|Pietro Torrigiano kýldi hann þegar þeir voru unglingar við nám í Flórens. Nefið var skakkt alla ævi.
85|Krufði lík til að læra líffærafræði|kruf,lik,liffær|Hann fékk að gera það í klaustursjúkrahúsi í Flórens um 18 ára aldur. Hann þakkaði fyrir sig með útskornum krossi.
85|Föt voru máluð yfir nektina í verki eftir hann|nekt,nakin,berrass,foto,fikj,buxur,buxna|Þetta var í Dómsdegi, skömmu eftir dauða hans. Málarinn Daniele da Volterra fékk viðurnefnið buxnagerðarmaðurinn fyrir vikið.
85|Áritaði bara eitt verk|arita,undirskr,merkti|Það er Pietà. Sagan segir að hann hafi heyrt gesti eigna hana öðrum og laumast inn um nótt til að höggva nafnið sitt í hana.
85|Málaði Sixtínsku kapelluna standandi en ekki liggjandi|stand,liggj,la ekki|Hann stóð á palli og reigði höfuðið aftur. Hann orti gamanljóð um hvernig málningin lak framan í hann.
85|Varð 88 ára|88,gamall|Hann vann nánast til síðasta dags og dó 1564. Meðalævi var þá margfalt styttri.
85|Leit á sig sem myndhöggvara en ekki málara|ekki malar,frekar,leit a sig|Hann reyndi að komast undan því að mála Sixtínsku kapelluna. Hann grunaði keppinauta sína um að hafa stungið upp á sér til að láta sér mistakast.
60|Bjó hjá Medici-ættinni|medic|Lorenzo hinn glæsti tók hann inn á heimilið um 15 ára aldur. Seinna gerði hann grafhýsi fyrir ættina.
60|Gerði styttu af Móse með horn|horn,mose|Í latnesku Biblíunni stóð að Móse hefði verið hyrndur þegar hann kom af fjallinu. Það er líklega þýðingarvilla, því hebreska orðið getur líka merkt geislandi.
60|Var skáld og orti ljóð|ljoð,skald,orti,sonn|Um 300 kvæði eru til eftir hann. Mörg þeirra eru ástarljóð til vinar hans, Tommaso dei Cavalieri.
60|Hannaði hvolfþak Péturskirkjunnar|hvolf,petursk,peturs,arkit|Hann tók við verkinu 71 árs og vildi ekki laun fyrir. Hvolfið var klárað 1590, eftir dauða hans.
60|Var keppinautur Leonardos da Vinci|leonard,vinci,keppin|Þeir áttu að mála orustumyndir hvor á sinn vegginn í ráðhúsi Flórens um 1504. Hvorugur lauk við sína.
60|Málaði Dómsdag|domsdag|Myndin er á altarisveggnum í Sixtínsku kapellunni og var klár 1541. Hann er talinn hafa málað sjálfan sig sem fletta húð í henni.
60|Er frá Flórens|flor,firenz,toskan|Hann fæddist í Caprese 1475 en ólst upp í Flórens. Þar er hann líka grafinn, í kirkjunni Santa Croce.
30|Gerði styttuna af Davíð|david,davið|Hún er rúmir fimm metrar á hæð og var tilbúin 1504. Hann hjó hana úr marmarablokk sem aðrir höfðu gefist upp á.
30|Gerði Pietà|piet|Hún sýnir Maríu með Krist látinn í fanginu og er í Péturskirkjunni. Maður réðst á hana með hamri 1972 og hún er nú á bak við gler.
30|Málaði Sköpun Adams|adam,skopun,fing|Guð og Adam teygja sig hvor í annan en snertast ekki. Myndin er miðja vegu í lofti Sixtínsku kapellunnar.
30|Ein af Ninja-skjaldbökunum heitir eftir honum|ninja,skjaldb,turtle|Hann er sá með appelsínugula grímu. Hinir eru Leonardo, Donatello og Raphael.
10|Málaði loftið í Sixtínsku kapellunni|sixt,sist,loft,kapell|Hann vann verkið 1508–1512 fyrir Júlíus II páfa. Þar eru yfir 300 persónur.
10|Var listamaður á endurreisnartímanum|listam,malari,malað,endurr,myndhog,stytt|Hann var kallaður hinn guðdómlegi þegar í lifanda lífi. Tvær ævisögur komu út um hann áður en hann dó.
10|Var ítalskur|ital|Hann hét fullu nafni Michelangelo di Lodovico Buonarroti Simoni. Ítalía var þá skipt í mörg ríki.` },
{ n: "Marteinn Lúther", h: "https://en.wikipedia.org/wiki/Martin_Luther", l: `100|Hjálpaði nunnum að flýja í síldarvagni|sild,tunn,vagn,nunnur,nunnum+flyj,smygl|Tólf nunnur sluppu úr klaustri um páskana 1523 með fisksala. Lúther fann eiginmenn handa flestum þeirra og giftist sjálfur þeirri síðustu.
100|Kvartaði undan hægðatregðu í bréfum|hægð,harðlif,kloset,kuk,salern|Hann skrifaði vinum sínum opinskátt um þetta frá Wartborg árið 1521. Hann sagðist líka hafa fengið mikilvæga hugljómun í turni þar sem salernið var líklega.
100|Konan hans bruggaði bjór|bjor,brugg|Katrín stýrði stóru heimili í gömlu klaustri, með búskap og leigjendum. Lúther lofaði bjórinn hennar í bréfum.
85|Faldi sig sem riddarinn Jörg|jorg,riddar,dulbu,dulnefn|Hann lét sér vaxa hár og skegg í Wartborgarkastala. Þar var hann í um tíu mánuði.
85|Pabbi hans vildi að hann yrði lögfræðingur|logfræð,pabbi,faðir|Faðir hans rak koparbræðslur og hafði kostað hann til náms. Hann varð æfur þegar sonurinn gekk í klaustur.
85|Er sagður hafa hent blekbyttu í djöfulinn|blek,djofl,djoful,kolsk,satan|Þetta átti að gerast í Wartborgarkastala. Gestir sáu lengi blekblett á veggnum og hann var víst endurnýjaður reglulega.
85|Kveikti í bréfi frá páfa|brennd,brenndi,kveikt,bulla,bref|Páfi hótaði honum bannfæringu árið 1520 og gaf honum 60 daga. Lúther brenndi bréfið opinberlega í Wittenberg.
85|Skrifaði ljót rit gegn gyðingum|gyðing|Þekktast er rit frá 1543 þar sem hann hvatti til að brenna samkunduhús. Nasistar notuðu það síðar í áróðri.
60|Var rænt af eigin bandamanni|rænt,ran,brottn|Friðrik vitri kjörfursti lét setja ránið á svið eftir ríkisþingið í Worms 1521. Þannig komst Lúther í öruggt skjól.
60|Prentlistin breiddi út hugmyndir hans|prent,gutenb,bækl|Ritin hans dreifðust um Þýskaland á fáum vikum. Á fyrstu árum siðaskiptanna var hann langmest prentaði höfundur landsins.
60|Varð munkur eftir að elding sló niður hjá honum|elding,þrum,oveð|Hann var hræddur um líf sitt sumarið 1505 og hét heilagri Önnu að ganga í klaustur. Hann stóð við það tveimur vikum síðar.
60|Giftist nunnu|nunn,katr,gift,kvænt,bora|Hún hét Katrín frá Bora og þau giftust 1525. Brúðkaup fyrrverandi munks og nunnu þótti hneyksli.
60|Þýddi Biblíuna á þýsku|þydd,bibli|Hann þýddi Nýja testamentið á um ellefu vikum í Wartborg. Þýðingin átti stóran þátt í að móta þýskt ritmál.
60|Var bannfærður af páfa|bannf,pafi,pafa,leo|Leó X páfi gerði það í janúar 1521. Banninu hefur aldrei verið aflétt formlega.
60|Á að hafa sagt: hér stend ég og get ekki annað|her stend,worms,get ekki|Hann neitaði að draga orð sín til baka frammi fyrir keisaranum í Worms 1521. Óvíst er að hann hafi sagt nákvæmlega þetta.
60|Samdi sálma|salm,borg,tonl,song|Frægastur er Vor guð er borg á bjargi traust. Hann vildi að söfnuðurinn syngi sjálfur og á sínu máli.
60|Kenndi í Wittenberg|wittenb,haskol,professor|Hann var þar prófessor í guðfræði frá 1512 til æviloka. Hann er grafinn í Hallarkirkjunni þar.
30|Var munkur|munk,klaust|Hann var í Ágústínusarreglunni í Erfurt frá 1505. Hann fastaði og vakti svo stíft að hann taldi það hafa skaðað heilsuna.
30|Hengdi upp 95 greinar|95,greinar,kirkjuh,kirkjud,negl|Það var 31. október 1517 í Wittenberg. Hann sendi þær örugglega í bréfi en deilt er um hvort hann negldi þær á hurðina.
30|Mótmælti sölu aflátsbréfa|aflat|Fólki var sagt að með kaupunum mætti stytta tímann í hreinsunareldinum. Peningarnir fóru meðal annars í að byggja Péturskirkjuna.
30|Martin Luther King heitir eftir honum|king|Faðir Kings hét Michael og skipti um nafn á þeim feðgum eftir ferð til Þýskalands 1934.
30|Íslenska þjóðkirkjan er kennd við hann|island,þjoðkirk,lutersk,luthersk|Siðaskiptin gengu í gegn á Íslandi um 1550 þegar Jón Arason var hálshöggvinn. Nýja testamenti Odds Gottskálkssonar kom út 1540.
10|Kom siðaskiptunum af stað|siðask,siðb,motmæl|Upp úr þeim klofnaði vesturkirkjan í kaþólska og mótmælendur. Trúarstríð geisuðu í Evrópu í meira en öld.
10|Var þýskur|þysk,þyska|Hann fæddist í Eisleben 1483 og dó í sama bæ 1546. Hann kom þangað aftur til að miðla málum í deilu.
10|Var prestur og guðfræðingur|prest,guðfr,kirkj,kristin|Hann var vígður 1507. Hann taldi að menn frelsuðust fyrir trú en ekki góðverk.` },
{ n: "Elísabet I", h: "https://en.wikipedia.org/wiki/Elizabeth_I", l: `100|Guðsonur hennar smíðaði vatnsklósett handa henni|kloset,salern,harington|John Harington lýsti því í bók 1596 og setti eitt upp í Richmondhöll. Uppfinningin sló ekki í gegn fyrr en tæpum tveimur öldum síðar.
100|Skrifaðist á við Ívan grimma|ivan,russ|Hann stakk upp á bandalagi og hæli hvort hjá öðru ef illa færi. Þegar svörin voru loðin skrifaði hann móðgandi bréf árið 1570.
100|Bannaði venjulegu fólki að klæðast purpura|purpur,klæð,foto,banna+fot,lit|Lög frá 1574 sögðu hverjir máttu ganga í hvaða efnum og litum. Purpurasilki var aðeins fyrir konungsfjölskylduna.
85|Var með svartar tennur af sykuráti|tenn,tonn,sykur,nammi|Þýskur gestur lýsti tönnunum þegar hún var 65 ára. Sykur var munaðarvara og því voru skemmdar tennur merki um auð.
85|Málaði andlitið hvítt með blýfarða|farð,bly,hvit,andlit,malning,malað|Hún fékk bólusótt 1562 og var næstum dáin. Farðinn er talinn hafa átt að fela örin eftir hana.
85|Sat í fangelsi í Tower|tower,fangel,fangi,turn|María systir hennar lét loka hana þar inni 1554, grunaða um uppreisn. Hún var svo í stofufangelsi í um það bil ár.
60|Var orðuð við Robert Dudley|dudley,leicester,elskh,kærast|Þau voru æskuvinir og hún kallaði hann augun sín. Dauði eiginkonu hans, sem féll niður stiga 1560, vakti miklar grunsemdir.
60|Ríkti í 44 ár|44,45,fjorutiu|Hún tók við 25 ára gömul í nóvember 1558. Hún dó í mars 1603, 69 ára.
60|Sagðist hafa hjarta konungs í veikburða líkama|hjarta,ræðu,ræða,tilbury,líkam|Þetta sagði hún við herinn í Tilbury 1588 þegar innrásar Spánverja var vænst. Textinn er þekktur úr bréfi sem er skrifað síðar.
60|Mamma hennar var hálshöggvin|anna bol,anne bol,onnu bol,boleyn,mamma,moðir|Anna Boleyn var tekin af lífi 1536 þegar Elísabet var tveggja ára. Elísabet var þá lýst óskilgetin.
60|Lét taka Maríu Stúart af lífi|stuart,skotadr,skota|María var frænka hennar og hafði verið í haldi í 19 ár. Hún var tekin af lífi 1587 fyrir aðild að samsæri.
60|Aðlaði Francis Drake|drake,sjoræn|Hann hafði siglt umhverfis jörðina og rænt spænsk skip á leiðinni. Hann var sleginn til riddara um borð í skipi sínu 1581.
60|Virginía í Bandaríkjunum heitir eftir henni|virgin|Nafnið vísar í meydrottninguna. Walter Raleigh reyndi að stofna þar nýlendu en íbúar Roanoke hurfu sporlaust.
60|Talaði mörg tungumál|tungum,latin,fronsk|Hún þýddi til dæmis latneska höfunda sér til gamans. Hún svaraði pólskum sendiherra fullum hálsi á latínu árið 1597.
60|Var síðasti Túdorinn|tudor,siðast|Ættin hafði setið á valdastóli frá 1485. Þegar hún dó tók Stúartættin við.
60|Shakespeare var uppi á hennar dögum|shakesp,sjeiksp,leikh|Leikhópur hans sýndi við hirðina. Tímabilið er oft kallað gullöld enskrar leiklistar.
60|Cate Blanchett lék hana í kvikmynd|blanch,judi,dench,kvikm,leikko|Myndirnar komu út 1998 og 2007. Judi Dench fékk Óskarsverðlaun fyrir að leika hana í um átta mínútur í Shakespeare in Love.
60|Tók við af Maríu blóðugu, systur sinni|mariu bl,maria bl,bloð,syst|María var hálfsystir hennar og kaþólsk. Hún lét brenna um 280 mótmælendur.
60|Gerði England aftur að mótmælendaríki|motmæl,kirkj,truar,siðask|Hún varð æðsti stjórnandi ensku kirkjunnar 1559. Páfi bannfærði hana 1570.
60|Var rauðhærð|rauð,har|Hárið erfði hún frá föður sínum. Þegar hún eltist gekk hún með rauðar hárkollur og átti þær í tugatali.
30|Giftist aldrei og var kölluð meydrottningin|gift,mey,ogift,einhleyp|Hún sagðist gift Englandi. Biðlarnir voru margir, þar á meðal Filippus II Spánarkonungur og Eiríkur XIV Svíakonungur.
30|Sigraði flotann ósigrandi|flot,osigrandi,spann,spæn,armad|Um 130 spænsk skip sigldu á móti Englandi 1588. Óveður á leiðinni heim eyðilagði fleiri skip en Englendingar.
30|Var dóttir Hinriks VIII|hinrik,henry,dott|Hann hafði óskað sér sonar og fæðing hennar voru vonbrigði. Hún varð þriðja barn hans til að bera krúnuna.
10|Var drottning Englands|drottn,englan,ensk,bret|Hún réð yfir Englandi og Írlandi en ekki Skotlandi. Bretland varð ekki til sem eitt ríki fyrr en 1707.` },
{ n: "Galileo Galilei", h: "https://en.wikipedia.org/wiki/Galileo_Galilei", l: `100|Sendi uppgötvanir sínar út sem stafarugl|stafar,dulm,rugl,anagr|Þannig gat hann sannað síðar að hann hefði verið fyrstur án þess að segja strax hvað hann sá. Kepler reyndi að ráða eina þrautina og fékk ranga lausn.
100|Hélt að hringir Satúrnusar væru tvö tungl eða eyru|eyru,saturn,hringi,hringir|Hann sá hringina 1610 en sjónaukinn var ekki nógu góður. Tveimur árum síðar sneru þeir röndinni að jörðu og hann skildi ekkert í því að þeir voru horfnir.
100|Lagði orð páfa í munn einfeldnings|einfeld,simplic,kjana,heimsk|Persónan í bókinni frá 1632 hét Simplicio. Úrbanus VIII páfi hafði verið vinur hans en tók þetta óstinnt upp.
100|Nefndi tungl eftir Medici-ættinni til að fá vinnu|medic|Hann kallaði tungl Júpíters Medici-stjörnurnar árið 1610. Skömmu síðar var hann ráðinn til hirðarinnar í Flórens.
100|Pabbi hans var tónlistarmaður|pabbi,faðir,tonl,lutu|Vincenzo Galilei lék á lútu og skrifaði um tónfræði. Hann gerði tilraunir með strengi og sonurinn er talinn hafa lært af því.
85|Fingur hans er til sýnis á safni|fing,putt|Aðdáandi tók fingur af líkinu þegar það var flutt til 1737. Hann er nú undir glerkúlu í Galileo-safninu í Flórens ásamt tveimur öðrum og tönn.
85|Geimfari prófaði kenningu hans á tunglinu|geimf,apoll,hamar,hamri,fjoð|David Scott lét hamar og fjöður falla samtímis í Apollo 15 árið 1971. Þau lentu á sama tíma því þar er ekkert loft.
85|Dætur hans urðu nunnur|nunn,dætur,dott|Hann eignaðist þrjú börn með Marinu Gamba en þau giftust ekki. Bréfin frá eldri dótturinni, Maríu Celeste, eru varðveitt.
85|Hætti í læknanámi|lækn|Faðir hans vildi að hann yrði læknir. Hann heillaðist af stærðfræði í Písa og hætti án þess að ljúka prófi.
85|Dó sama ár og Newton fæddist|newton|Það var árið 1642 eftir gamla enska tímatalinu. Samkvæmt okkar tímatali fæddist Newton þó í janúar 1643.
60|Páfi viðurkenndi mistökin rúmum 350 árum síðar|350,1992,johannes pall,viðurkenn,afsok|Jóhannes Páll II lýsti því yfir 1992 að dómararnir hefðu haft rangt fyrir sér. Nefnd hafði þá skoðað málið í meira en áratug.
60|Varð blindur|blind,sjonin|Hann missti sjónina að fullu um 1638. Það var ekki vegna sólarinnar heldur líklega vegna augnsjúkdóma.
60|Sá fjöll og gíga á tunglinu|fjoll,giga,giga a tung|Áður töldu menn að tunglið væri slétt og fullkomin kúla. Hann mat hæð fjallanna út frá skuggunum.
60|Rannsakaði pendúla|pendul,ljosakr,sveifl|Sagan segir að hann hafi fengið hugmyndina af ljósakrónu í dómkirkjunni í Písa. Undir lok ævinnar hannaði hann gangverk fyrir pendúlklukku en smíðaði hana ekki.
60|Var í stofufangelsi síðustu árin|stofuf,fangel,dæmd|Hann var dæmdur 1633 og bjó lengst af eftir það undir eftirliti í Arcetri við Flórens. Þar skrifaði hann eitt mikilvægasta rit sitt um eðlisfræði.
60|Fann fjögur tungl Júpíters|jupit,tungl jup,fjogur tungl,evropa,io,ganym|Hann sá þau í janúar 1610 og heita þau nú Íó, Evrópa, Ganýmedes og Kallistó. Þau sönnuðu að ekki snerist allt um jörðina.
60|Er nefndur í Bohemian Rhapsody|bohem,queen,lag|Nafn hans er sungið á víxl í óperukaflanum. Gítarleikarinn Brian May er sjálfur stjarneðlisfræðingur.
60|Er sagður hafa látið kúlur falla úr turninum í Písa|pisa,turn,kulur,kulum|Lærisveinn hans, Viviani, sagði söguna eftir dauða hans. Flestir telja að tilraunin hafi verið hugsuð en ekki gerð þar.
30|Er sagður hafa sagt: hún snýst nú samt|snyst,snyr,samt|Hann átti að hafa muldrað þetta eftir að hann afneitaði kenningunni 1633. Setningin sést fyrst á prenti meira en öld síðar.
30|Bætti sjónaukann og beindi honum að himninum|sjonauk,kiki|Sjónaukinn var fundinn upp í Hollandi 1608. Hans besti stækkaði um það bil þrítugfalt.
30|Sagði að jörðin snerist um sólina|sol,snuist,miðju,kopern/miðj+alheim|Kópernikus hafði sett kenninguna fram 1543. Galileo fann rök fyrir henni með sjónaukanum.
30|Lenti í deilum við kirkjuna|kirkj,paf,rannsoknarr,truv|Rannsóknarrétturinn bannaði honum fyrst að halda fram sólmiðjukenningunni 1616. Bókin hans var bönnuð til 1835.
10|Var stjörnufræðingur|stjornuf,stjorn,geim|Hann lýsti því sem hann sá í Sendiboða stjarnanna 1610. Bókin gerði hann frægan um alla Evrópu.
10|Var ítalskur|ital|Hann fæddist í Písa 1564, sama ár og Shakespeare. Hann er oftast nefndur skírnarnafni sínu.
10|Var eðlisfræðingur og vísindamaður|eðlis,visind,stærðf|Einstein kallaði hann föður nútímavísinda. Hann lagði áherslu á mælingar og stærðfræði.` },
{ n: "Loðvík XIV", h: "https://en.wikipedia.org/wiki/Louis_XIV", l: `100|Aðgerð á endaþarmi hans varð að tískubylgju|endaþ,rass,aðgerð,skurð,fistil|Læknirinn æfði sig á sjúklingum áður en hann skar konunginn 1686. Hirðmenn eru sagðir hafa beðið um sams konar aðgerð þótt ekkert amaði að þeim.
100|Fæddist með tennur|tenn,tonn|Þær voru tvær og brjóstmæðurnar kvörtuðu sáran. Seinna missti hann flestar tennurnar og hluta af gómnum við tanndrátt.
100|Kveikt var á gosbrunnunum í Versölum bara þegar hann gekk hjá|gosbr,flaut,blistr,vatn|Ekki var til nóg vatn til að hafa þá alla í gangi í einu. Garðyrkjumenn gáfu merki með flautu þegar konungur nálgaðist.
85|Gekk í skóm með rauðum hælum|hæl,sko|Aðeins þeir sem voru í náðinni við hirðina máttu ganga á slíkum hælum. Hann var auk þess með háa hárkollu.
85|Hirðmenn fylgdust með honum vakna og klæða sig|vakna,klæða,fotum,rum,hatta|Athöfnin fór fram á hverjum morgni og önnur á kvöldin. Það þótti mikill heiður að fá að rétta honum skyrtuna.
85|Dansaði ballett|ballet,dans|Hann kom fram í tugum ballettverka. Hann stofnaði líka dansakademíu 1661 og þess vegna eru heitin í ballett á frönsku.
85|Er sagður hafa baðað sig mjög sjaldan|bað,þvo,skit,lykt|Læknar töldu að vatn opnaði húðina fyrir sjúkdómum. Hann lét nudda sig með klútum og skipti oft um skyrtu.
85|Giftist ástkonu sinni á laun|laun,maintenon,leynil,astkon|Madame de Maintenon hafði áður verið barnfóstra óskilgetinna barna hans. Þau giftust líklega 1683 en það var aldrei tilkynnt.
85|Langafabarnið tók við af honum|langaf,barnab,loðvik xv,15|Sonur hans, sonarsonur og eldra langafabarn dóu öll á árunum 1711–1712. Loðvík XV var fimm ára þegar hann varð konungur.
60|Hrakti húgenotta úr landi|hugen,motmæl,nantes|Hann afturkallaði Nantes-tilskipunina 1685. Um 200.000 mótmælendur flúðu og tóku iðnþekkingu með sér.
60|Var með hárkollu|harkoll,koll,harið|Hann fór snemma að missa hárið og var með tugi hárkollugerðarmanna í vinnu. Siðurinn breiddist út um alla Evrópu.
60|Studdi leikskáldið Molière|molier,leikskald,listam|Hann var guðfaðir fyrsta barns skáldsins. Molière hneig niður á sviði 1673 og konungur sá til þess að hann fengi kristilega greftrun.
60|Varð konungur fjögurra ára|fjogurra,4 ara,barn|Faðir hans, Loðvík XIII, dó í maí 1643. Móðir hans, Anna af Austurríki, stýrði landinu með Mazarin kardínála.
60|Louisiana heitir eftir honum|louis,luis|La Salle gaf svæðinu nafnið 1682. Það var þá miklu stærra en fylkið er nú og náði yfir allt vatnasvið Mississippi.
60|Maðurinn með járngrímuna sat í fangelsi hans|grim,jarngr,bastil|Fanginn dó í Bastillunni 1703 og enginn veit með vissu hver hann var. Gríman var líklega úr svörtu flaueli en ekki járni.
60|Dó úr drepi í fæti|drep,fæti,fot|Læknarnir töldu lengi að þetta væri þursabit. Hann dó 1. september 1715, fjórum dögum fyrir 77 ára afmælið.
60|Ríkti í 72 ár|72,sjotiu,lengst|Enginn þjóðhöfðingi sem vitað er um með vissu hefur ríkt lengur. Elísabet II komst næst með rúm 70 ár.
30|Háði mörg stríð|strið,erfðast,her|Hann er sagður hafa viðurkennt á dánarbeði að hafa elskað stríð um of. Frakkland var stórskuldugt þegar hann dó.
30|Var einvaldur|einv,einræð,valdam|Hann stjórnaði án forsætisráðherra frá 1661. Hann hélt aðlinum uppteknum við hirðina svo hann gerði ekki uppreisn.
30|Á að hafa sagt: ríkið, það er ég|rikið,etat|Hann er sagður hafa sagt þetta í þinginu í París 1655, þá 16 ára. Engin samtímaheimild styður það.
30|Var kallaður sólkonungurinn|solk,sol,solkon|Hann lék Apollon, guð sólarinnar, í ballett þegar hann var 14 ára. Sólin varð svo tákn hans um alla höllina.
30|Lét byggja Versali|versa,holl|Þar var áður veiðihús föður hans. Hirðin flutti þangað 1682 og þúsundir manna bjuggu í höllinni.
10|Var konungur Frakklands|konung,frakk,fransk|Hann fæddist 1638 eftir að foreldrar hans höfðu verið gift í 23 ár án þess að eiga barn á lífi. Hann var því kallaður hinn guðgefni.` },
{ n: "Pétur mikli", h: "https://en.wikipedia.org/wiki/Peter_the_Great", l: `100|Dró tennur úr hirðmönnum og safnaði þeim|tenn,tonn,tannl|Hann lærði þetta í Evrópuferðinni og bar oft töng á sér. Tennurnar fóru í furðusafnið hans í Sankti Pétursborg.
100|Hélt brúðkaup fyrir tugi dverga|dverg|Hann lét safna saman um 70 lágvöxnum mönnum til Pétursborgar árið 1710. Hirðin sat umhverfis og hafði þá að skemmtun.
100|Lagði hús í London í rúst með hjólbörukappakstri|hjolb,london,garð,rust,evelyn|Hann gisti í húsi rithöfundarins Johns Evelyn 1698. Sagan segir að þeir hafi ekið hjólbörum í gegnum limgerðið, og þrjár ónýtar hjólbörur eru á reikningnum fyrir skemmdirnar.
100|Stofnaði drykkjuklúbb sem gerði grín að kirkjunni|drykkj,klubb,fylli,drakk|Félagarnir báru kirkjulega titla og sá æðsti kallaðist fursta-páfi. Samkomurnar gátu staðið dögum saman.
85|Safnaði furðum, meðal annars fóstrum í krukkum|furð,krukk,fostr,kunstk,skrytn|Safnið heitir Kunstkamera og er fyrsta almenningssafn Rússlands. Gestum var boðið upp á veitingar til að fá þá til að koma.
85|Sonur hans dó eftir pyntingar|sonur,son,alex|Alexei flúði til Austurríkis en var lokkaður heim. Hann var dæmdur til dauða 1718 en lést í fangelsinu áður en dómnum var fullnægt.
85|Seinni konan hans hafði verið þjónustustúlka|katrin,þjonust,þvott,kona,konu|Hún hét Marta og var bóndadóttir frá Eystrasaltslöndunum. Hún tók við af honum sem Katrín I árið 1725.
85|Ríkti fyrst með hálfbróður sínum|bræðr,broð,ivan|Pétur var tíu ára og Ívan V fimmtán ára. Smíðað var tvöfalt hásæti með gati í bakinu svo hægt væri að hvísla að þeim.
60|Lét Rússa taka upp nýtt tímatal|timatal,aramot,nyar,dagat|Árið 7208 frá sköpun heimsins varð að árinu 1700. Um leið færðist nýársdagur frá 1. september til 1. janúar.
60|Stofnaði rússneska sjóherinn|sjoher,flota,flott,skip|Áhuginn kviknaði þegar hann fann gamlan enskan bát í skemmu. Báturinn er kallaður afi rússneska flotans.
60|Lagði skatt á skegg|skegg|Þeir sem vildu halda skegginu borguðu árlega og fengu málmpening sem kvittun. Hann klippti sjálfur skeggið af hirðmönnum þegar hann kom heim 1698.
60|Ferðaðist um Evrópu undir dulnefni|dulnef,dulbu,evropu,ferðað|Hann kallaði sig Mikhajlov í ferðinni 1697–1698. Dulargervið dugði illa því hann var rúmir tveir metrar á hæð.
60|Vann í skipasmíðastöð í Hollandi|skipas,holl,smið,amster,zaandam|Hann vann þar í um fjóra mánuði sem smiður. Húsið sem hann gisti fyrst í, í Zaandam, er nú safn.
60|Var rúmir tveir metrar á hæð|havax,hæð,metr,stor,203|Hann er talinn hafa verið um 203 sentimetrar. Hann var þó með litla fætur og mjóar axlir miðað við hæðina.
60|Sigraði Svía við Poltava|poltav,karl xii,karl 12|Orustan var árið 1709 og Karl XII Svíakonungur flúði til Tyrkjaveldis. Hún markaði endalok Svíþjóðar sem stórveldis.
60|Fyrstur Rússa til að kalla sig keisara|fyrsti keis,fyrstur,titil,imper|Hann tók upp titilinn imperator árið 1721 eftir sigurinn á Svíum. Áður hétu rússneskir þjóðhöfðingjar tsarar.
60|Skipaði Rússum að klæðast á vestrænan hátt|fot,foto,klæð,tisk|Brúður í nýju fötunum voru hengdar upp við borgarhliðin sem sýnishorn. Þeir sem komu inn í síðum kuflum voru sektaðir.
60|Var af Romanov-ættinni|roman|Ættin ríkti frá 1613 til byltingarinnar 1917. Pétur var sonur Alexeis, annars tsarsins af ættinni.
30|Stofnaði Sankti Pétursborg|peturs,petersb|Borgin var reist á mýrlendi frá 1703 og þúsundir verkamanna dóu. Hún er kennd við Pétur postula en ekki hann sjálfan.
30|Færði Rússland í nútímalegra horf|nutim,vestræn,umbæt,evropuv|Hann stofnaði skóla, einfaldaði stafrófið og kom á embættismannakerfi. Fyrsta rússneska dagblaðið kom út á hans dögum.
30|Barðist lengi við Svía|svi,norðurl|Norðurlandaófriðurinn mikli stóð 1700–1721. Rússar fengu þá aðgang að Eystrasalti.
10|Var keisari Rússlands|keisar,tsar,russ|Hann réð landinu frá 1682 til dauðadags 1725. Ríkið náði þá þegar yfir Síberíu til Kyrrahafs.` },
{ n: "Katrín II mikla", h: "https://en.wikipedia.org/wiki/Catherine_the_Great", l: `100|Keypti bókasafn heimspekings og leyfði honum að halda því|bokas,diderot,bokav|Denis Diderot vantaði peninga fyrir heimanmundi dóttur sinnar árið 1765. Katrín keypti safnið en bað hann að geyma það og borgaði honum laun sem bókaverði.
100|Lét byggja rússíbana handa sér|russib,renni,sleð|Brautin var við höllina Oranienbaum og vagnarnir runnu niður hæðir á hjólum. Rússneskar ísrennibrautir eru oft taldar forverar rússíbana, þótt orðið sjálft komi úr dönsku, rutschebane.
100|Samdi leikrit og óperutexta|leikrit,oper,skrifað|Hún skrifaði á þriðja tug verka fyrir svið, meðal annars gamanleiki um hjátrú. Hún skrifaði líka endurminningar sínar.
85|Stofnaði fyrsta ríkisskóla fyrir stúlkur í Rússlandi|stulkn,stelpu,skola,smoln|Smolníj-stofnunin í Pétursborg tók til starfa 1764. Hún var ætluð dætrum aðalsmanna.
85|Rússar námu land í Alaska á hennar tíma|alask|Fyrsta varanlega byggðin var á Kodiak-eyju 1784. Rússar seldu Bandaríkjunum Alaska 1867.
85|Lét bólusetja sig til að sýna að það væri óhætt|boluse,bolus,sprau|Enski læknirinn Thomas Dimsdale gerði það 1768 með efni úr bólusóttarsjúklingi. Hestvagnar biðu til að koma honum úr landi ef hún dæi.
85|Páll sonur hennar tók við|pall,sonur,paul|Þau voru lítt hrifin hvort af öðru. Hann breytti lögunum svo konur gætu varla tekið við krúnunni og var svo myrtur 1801.
85|Hét alls ekki Katrín|sophi,sofi,soffi,het ekki,rettu nafni|Hún hét Sophie af Anhalt-Zerbst. Hún fékk nafnið Katrín þegar hún tók rétttrúnað 1744.
60|Stofnaði Hermitage-safnið|hermit,listas,malverk,safn|Það hófst með því að hún keypti málverkasafn frá Berlín árið 1764. Þar eru nú um þrjár milljónir gripa.
60|Lagði Krímskaga undir Rússland|krim,svartah|Það gerðist 1783 eftir stríð við Tyrki. Rússar fengu þannig hafnir við Svartahaf.
60|Tók þátt í að skipta Póllandi upp|poll,polsk|Rússland, Prússland og Austurríki skiptu landinu á milli sín í þremur áföngum. Eftir 1795 var Pólland ekki til á kortinu í 123 ár.
60|Elle Fanning lék hana í þáttum|fanning,mirren,þætt,the great|Þættirnir heita The Great og fara mjög frjálslega með söguna. Helen Mirren lék hana í annarri þáttaröð 2019.
60|Ríkti í 34 ár|34,lengi|Engin kona hefur ríkt lengur í Rússlandi. Hún tók við 33 ára og dó 67 ára.
60|Fræg saga um hest og dauða hennar er uppspuni|hest|Óvinir hennar breiddu út alls kyns slúður um hana. Hún fékk í raun heilablóðfall og dó í rúmi sínu í nóvember 1796.
60|Skrifaðist á við Voltaire|voltair|Þau skrifuðust á í um fimmtán ár en hittust aldrei. Hún keypti bókasafnið hans eftir að hann dó.
60|Steypti eiginmanni sínum af stóli|steypt,valdar,petri iii,petur iii,petri 3,eiginm,manni sin,mannin|Pétur III hafði aðeins ríkt í sex mánuði árið 1762. Hann lést í haldi rúmri viku síðar og hún sagði hann hafa dáið úr magakveisu.
60|Var í raun þýsk|þysk,þyskal,pruss|Hún fæddist í Stettin í Prússlandi 1729, þar sem nú er Szczecin í Póllandi. Hún lærði rússnesku á nóttunni og var alltaf með hreim.
60|Potemkíntjöldin eru kennd við tíma hennar|potemkintj,tjold,leiktj|Potemkin er sagður hafa reist gerviþorp til að heilla hana í ferð til Krímskaga 1787. Sagan er að mestu talin ýkjur.
60|Bældi niður uppreisn Púgatsjovs|puga,uppreisn,bænd|Hann var kósakki sem þóttist vera Pétur III, látinn eiginmaður hennar. Hann var tekinn af lífi í Moskvu 1775.
30|Átti marga elskhuga|elskh,astm,kærast,framhj|Um tólf eru þekktir með nafni. Þeir fengu gjarnan lönd og háar stöður að skilnaði.
30|Átti í sambandi við Potemkin|potem|Hann var hershöfðingi og helsti ráðgjafi hennar. Þau giftust hugsanlega á laun um 1774.
30|Var upplýstur einvaldur|upplys,einv|Hún las heimspekinga Frakklands og samdi tillögur að nýjum lögum. Kjör bænda í ánauð versnuðu samt á hennar tíma.
30|Stækkaði Rússland mikið|stækk,utþensl,land|Um 520.000 ferkílómetrar bættust við, sem er fimmfalt Ísland. Mest var það í suðri og vestri.
10|Var keisaraynja Rússlands|keisar,russ,drottn|Hún réð landinu 1762–1796. Fjórar konur ríktu í Rússlandi á 18. öld og hún var sú síðasta.` },
{ n: "George Washington", h: "https://en.wikipedia.org/wiki/George_Washington", l: `100|Rak eitt stærsta viskíbrugghús landsins|viski,whisk,brugg,afeng|Skoski bústjórinn hans stakk upp á þessu. Árið 1799 voru framleiddir um 40.000 lítrar á búgarðinum Mount Vernon.
100|Skilaði aldrei bókasafnsbók|bokas,skilað,bok|Hann fékk hana að láni í New York í október 1789. Safnið fékk annað eintak frá Mount Vernon árið 2010 og felldi niður sektina.
100|Fékk asna að gjöf frá Spánarkonungi|asna,asni,muld|Asninn kom 1785 og hét Royal Gift. Washington notaði hann til að rækta múldýr sem breiddust út um landið.
100|Læknar tóku úr honum mikið blóð rétt áður en hann dó|bloð,tappað,tæm,lækn|Hann fékk slæma hálsbólgu í desember 1799. Um 40% af blóðinu er talið hafa verið tekið á hálfum degi.
85|Lét bólusetja herinn|boluse,bolus|Bólusótt drap fleiri hermenn en Bretar. Hann fyrirskipaði þetta 1777 og það er talið hafa skipt miklu í stríðinu.
85|Var ekki með hárkollu heldur púðraði hárið|harkol,puðr,harið,koll|Hann var rauðbrúnn á hár sem ungur maður. Hárið var tekið saman í tagl að aftan.
85|Var landmælingamaður|landmæl,kort|Hann byrjaði á því 16 ára og fékk opinbera stöðu 17 ára. Þannig kynntist hann landinu í vestri og keypti sér jarðir.
85|Eignaðist engin börn sjálfur|born,barnl,barn|Hann ól upp tvö börn Mörthu konu sinnar og síðar tvö barnabörn hennar. Hann er stundum talinn hafa verið ófrjór eftir berkla.
60|Átti þræla|þræl|Yfir 300 þrælar voru á Mount Vernon þegar hann dó. Hann kvað á um í erfðaskrá að þeir sem hann átti sjálfur skyldu fá frelsi.
60|Var kosinn með öllum atkvæðum kjörmanna|einrom,ollum atkv,atkvæð,kjorm|Það gerðist bæði 1789 og 1792. Enginn annar forseti hefur náð því.
60|Gervitennurnar voru úr fílabeini og mannstönnum|tenn,tonn,gervit,tann,filab,flodh,tretenn,tretonn|Þær voru líka úr málmi en aldrei úr tré eins og oft er sagt. Bókhald hans sýnir að hann keypti tennur af þrælum.
60|Sagan um kirsuberjatréð er uppspuni|kirsub|Ævisöguritarinn Mason Locke Weems bætti henni við 1806. Þar viðurkennir drengurinn að hafa höggvið tréð því hann geti ekki logið.
60|Bjó aldrei í Hvíta húsinu|hvita hus|Hann valdi staðinn en John Adams flutti fyrstur inn árið 1800. Washington bjó í New York og Fíladelfíu sem forseti.
60|Fór með herinn yfir Delaware-ána á jólanótt|delaw,jol|Þetta var 1776 og hermennirnir komu Hessum í Trenton að óvörum. Frægt málverk af ferðinni var málað í Þýskalandi 1851.
60|Vildi ekki sitja þriðja kjörtímabilið|þriðja,kjort,tvo,hætti|Hann hætti 1797 og það varð að hefð. Franklin D. Roosevelt var sá eini sem rauf hana áður en hún varð að lögum 1951.
60|Bjó á Mount Vernon|mount v,vernon,virgin|Búgarðurinn er í Virginíu við Potomac-ána. Hann er grafinn þar og staðurinn er opinn gestum.
60|Var giftur Mörthu|marth,mortu,morthu,gift,kona,konu|Hún var rík ekkja þegar þau giftust 1759. Hún fylgdi honum í vetrarbúðir hersins í stríðinu.
30|Er á eins dollara seðlinum|dollar,seðl,seðil,pening|Myndin er eftir ófullgerðu málverki Gilberts Stuart. Hann er líka á 25 senta peningnum.
30|Er á Rushmore-fjalli|rushm,fjall|Hann er þar með Jefferson, Roosevelt og Lincoln. Andlitin eru um 18 metra há og voru gerð 1927–1941.
30|Höfuðborg Bandaríkjanna heitir eftir honum|hofuðb,washington d,borg|Hann valdi henni stað við Potomac-ána 1791. Ríkið Washington á vesturströndinni heitir líka eftir honum.
30|Stýrði hernum í frelsisstríðinu|frelsis,sjalfst,hersh,hernum,breta,bretum|Hann var yfirhershöfðingi frá 1775. Bretar gáfust upp við Yorktown 1781.
10|Var fyrsti forseti Bandaríkjanna|fyrsti,forset|Hann tók við embætti 30. apríl 1789 í New York. Hann vildi láta ávarpa sig einfaldlega herra forseti.
10|Var bandarískur|bandar,amer|Hann fæddist í Virginíu 1732, sem var þá bresk nýlenda. Hann er kallaður faðir þjóðarinnar.` },
{ n: "Mahatma Gandhi", h: "https://en.wikipedia.org/wiki/Mahatma_Gandhi", l: `100|Tók þátt í fótboltafélögum í Suður-Afríku|fotbolt,fotb,knattsp|Félögin eru sögð hafa heitið Passive Resisters eftir baráttuaðferð hans. Leikirnir voru notaðir til að dreifa boðskapnum.
100|Drakk geitamjólk þótt hann hefði heitið að hætta að drekka mjólk|geit,mjolk|Hann var fárveikur 1918 og neitaði mjólk. Konan hans benti á að heitið hefði snúist um kýr og hann lét undan en sá eftir því.
100|Hitti Charlie Chaplin|chaplin|Þeir hittust í Lundúnum 1931 og Gandhi hafði aldrei séð mynd með honum. Þeir ræddu um vélar og áhrif þeirra á vinnandi fólk.
85|Er frægur fyrir kjarnorkuárásir í tölvuleik|tolvul,civil,kjarn|Brandarinn er úr leikjaröðinni Civilization. Lengi var sagt að forritunarvilla ylli þessu en höfundurinn Sid Meier segir að hún hafi aldrei verið til.
85|Skrifaði Hitler bréf|hitler,bref|Hann ávarpaði hann sem vin og bað hann um að afstýra stríði í júlí 1939. Bresk yfirvöld hleyptu bréfinu ekki áfram.
85|Giftist 13 ára|13 ara,þrettan,gift,barnab,kvænt|Kasturba var á svipuðum aldri og hjónabandið var ákveðið af foreldrum. Hann gagnrýndi síðar barnabrúðkaup harðlega.
85|Var ekki skyldur Indiru Gandhi|indir,skyld|Hún var dóttir Nehrus og fékk nafnið frá manni sínum, Feroze Gandhi. Hún var forsætisráðherra Indlands í tæp 16 ár.
60|Var grænmetisæta|grænm,kjot|Hann prófaði kjöt á laun sem unglingur og sagðist hafa dreymt jarmandi geit í maganum. Í Lundúnum gekk hann í félag grænmetisæta.
60|Afmælisdagur hans er alþjóðadagur|afmæl,2 okt,alþjoð|Alþjóðlegur dagur án ofbeldis er 2. október. Sameinuðu þjóðirnar ákváðu það 2007.
60|Fékk aldrei friðarverðlaun Nóbels|nobel,friðarv|Hann var tilnefndur fimm sinnum, síðast 1948, árið sem hann var myrtur. Þá voru verðlaunin ekki veitt og sagt að enginn lifandi maður verðskuldaði þau.
60|Var hent út úr lest í Suður-Afríku|lest|Hann var með miða á fyrsta farrými 1893 en það var ætlað hvítum. Hann sagði atvikið hafa breytt lífi sínu.
60|Var lögfræðingur|logfr,logm,london|Hann lærði í Lundúnum 1888–1891. Hann var svo feiminn að hann kom ekki upp orði þegar hann átti að yfirheyra vitni í Bombay.
60|Bjó í Suður-Afríku í um 20 ár|suður af,suðuraf,afrik|Hann fór þangað 1893 til að sinna einu dómsmáli og var að mestu til 1914. Þar mótaði hann baráttuaðferð sína.
60|Spann sjálfur þráð í fötin sín|spann,spuna,rokk,vef|Hann vildi að Indverjar hættu að kaupa breska vefnaðarvöru. Fyrsta útgáfa af fána hreyfingarinnar var með rokki.
60|Var myrtur 1948|myrt,skot,drep,1948|Nathuram Godse, þjóðernissinnaður hindúi, skaut hann á leið til bænastundar í Delí. Honum þótti Gandhi of hliðhollur múslimum.
60|Ben Kingsley lék hann í kvikmynd|kingsl,kvikm,biom,mynd|Myndin er frá 1982 og fékk átta Óskarsverðlaun. Um 300.000 manns komu fram í jarðarfararatriðinu.
60|Hét ekki Mahatma í raun|mahat,mohan,titil|Mahatma er heiðursheiti og merkir mikil sál. Hann hét Mohandas Karamchand Gandhi.
60|Er á indverskum peningaseðlum|seðl,pening,rupi|Hann hefur verið á öllum seðlum í almennri útgáfu frá 1996. Myndin er tekin af ljósmynd frá 1946.
60|Var fyrirmynd Martins Luthers King|king,mandel,fyrirm|King fór til Indlands 1959 til að kynna sér aðferðir hans. Nelson Mandela nefndi hann líka sem fyrirmynd.
30|Fór í hungurverkföll|hungur,fasta,svelt|Hann fastaði á annan tug sinnum í baráttunni. Í janúar 1948 gerði hann það til að stöðva átök hindúa og múslima.
30|Leiddi saltgönguna|salt,ganga,gong|Hann gekk um 390 kílómetra til sjávar 1930 til að mótmæla breskum saltskatti. Tugþúsundir voru handteknar í kjölfarið.
30|Barðist fyrir sjálfstæði Indlands|sjalfst,bret,frelsi,nylend|Landið fékk sjálfstæði 1947 en var þá skipt í Indland og Pakistan. Hann var andvígur skiptingunni.
30|Beitti friðsamlegri baráttu|frið,ofbeld,borgarar,ohlyð|Aðferðina kallaði hann satyagraha, sem merkir að halda fast í sannleikann. Hann hvatti fólk til að hlýða ekki ranglátum lögum.
30|Var með kringlótt gleraugu og í lendaskýlu|glerau,lendask,lendak,skoll,klæð|Hann tók upp þann klæðnað 1921 til að sýna samstöðu með fátækum. Churchill kallaði hann hálfnakinn fakír.
10|Var indverskur|indv,indl|Hann fæddist í Porbandar í Gújarat 1869. Faðir hans var forsætisráðherra í litlu furstadæmi.
10|Var friðarsinni og leiðtogi|leiðtog,friðars,barattu,stjornm|Hann er oft kallaður faðir indversku þjóðarinnar. Hann gegndi þó aldrei opinberu embætti.` },
{ n: "Roald Amundsen", h: "https://en.wikipedia.org/wiki/Roald_Amundsen", l: `100|Ísbjörn réðst á hann|isbj,bjorn,birn|Birnan var með hún og kom að honum við skipið Maud haustið 1918. Hundurinn hans dró athygli hennar frá honum og hann slapp með djúp sár á bakinu.
100|Fékk fyrsta flugskírteini almenns borgara í Noregi|flugsk,flugmann,flugp,flugprof|Það var árið 1914. Hann keypti sér líka flugvél en gaf hernum hana þegar fyrri heimsstyrjöldin hófst.
100|Svaf við opinn glugga sem strákur til að herða sig|glugga,gluggi,herða,kuld|Hann vildi venjast kulda því hann ætlaði að verða heimskautafari. Mamma hans hélt að hann væri bara hrifinn af fersku lofti.
85|Varð gjaldþrota|gjaldþ,skuld,blank,fatæk|Það gerðist um 1924 eftir misheppnaða flugleiðangra. Auðmaðurinn Lincoln Ellsworth bjargaði næstu ferð.
85|Giftist aldrei|gift,kvænt,einhleyp,ogift,okvænt|Hann átti þó í samböndum við giftar konur. Hann tók líka að sér um tíma tvær stúlkur frá austasta hluta Síberíu.
85|Borðaði sleðahundana sína á leiðinni|borð,ataði,atu,slatr/at,eta+hund|Lagt var af stað í lokaferðina með 52 hunda og 11 komu til baka. Flestir voru felldir á fyrir fram ákveðnum stað til matar.
85|Sagði áhöfninni ekki að þeir væru á leið á suðurpólinn|ahofn,leynd,laug,madeir,sagði ekki|Allir héldu að stefnan væri á norðurpólinn. Hann sagði frá því við Madeira og sendi Scott skeyti um að hann væri á leiðinni.
85|Lærði af Inúítum að klæða sig|inuit,eskim,netsil,skinn,klæð|Hann dvaldi í tvo vetur hjá Netsilik-fólki í Norður-Kanada. Hann lærði að nota hreindýraskinn og stýra hundasleðum.
85|Var í fyrsta leiðangrinum sem hafði vetursetu á Suðurskautinu|belgic,vetur|Skipið Belgica festist í ís 1898 og áhöfnin fékk skyrbjúg. Hann og læknirinn Frederick Cook fengu menn til að borða ferskt sela- og mörgæsakjöt.
60|Skildi eftir bréf handa Scott á pólnum|bref,hakon|Hann bað Scott að koma bréfi til Hákonar Noregskonungs ef hann færist sjálfur á heimleiðinni. Bréfið fannst síðar í síðustu tjaldbúðum Scotts.
60|Hvarf við leit að öðrum landkönnuði|hvarf,leit,nobil,tynd,flugsl|Hann fór í júní 1928 í flugvél að leita að Ítalanum Umberto Nobile. Nobile bjargaðist en vél Amundsens fannst aldrei.
60|Flaug yfir norðurpólinn í loftskipi|loftsk,norge,norðurp,flaug|Skipið hét Norge og ferðin var farin í maí 1926 með Nobile. Þetta er oft talið fyrsta óumdeilda ferðin á pólinn.
60|Sigldi fyrstur Norðvesturleiðina|norðvest|Hann fór á litla skipinu Gjøa 1903–1906 norður fyrir Ameríku. Margir höfðu farist við að reyna þetta á undan honum.
60|Hætti í læknanámi|lækn|Hann hafði lofað mömmu sinni að verða læknir. Hann hætti um leið og hún dó, 21 árs gamall.
60|Notaði skipið Fram|fram|Fridtjof Nansen lánaði honum það. Skipið er nú til sýnis á safni í Ósló.
60|Rannsóknarstöð á suðurpólnum heitir eftir honum|stoð,rannsoknars|Hún heitir Amundsen-Scott og er bandarísk. Þar hefur verið búið samfellt frá 1956.
60|Komst á pólinn 14. desember 1911|1911,14 des,desem|Fimm menn komust þangað saman. Scott kom fimm vikum síðar, 17. janúar 1912.
30|Fór um á skíðum|skið|Ólafur Bjaaland, sem var með í för, var skíðameistari. Hann heflaði sleðana á leiðinni til að létta þá.
30|Vann kapphlaupið við Scott|scott,kapphl,skott,enskur|Scott og fjórir félagar hans dóu allir á bakaleiðinni. Amundsen sagðist mundu hafa gefið frá sér frægðina til að fá hann aftur.
30|Notaði hundasleða|hund,sleð|Scott treysti á vélsleða, smáhesta og að menn drægju sleðana sjálfir. Hundarnir réðu miklu um að Amundsen varð á undan.
30|Skildi eftir tjald og norska fánann|tjald,fan|Tjaldið var kallað Polheim. Það er enn á staðnum en grafið undir marga metra af snjó.
10|Komst fyrstur á suðurpólinn|suðurp,suðursk,fyrstur,polinn,pol|Ferðin fram og til baka tók 99 daga. Fréttin barst heiminum í mars 1912 þegar hann kom til Tasmaníu.
10|Var norskur|norsk,noreg|Hann fæddist í Borge sunnan við Ósló árið 1872. Fjölskyldan átti skip og stundaði siglingar.
10|Var landkönnuður|landkonn,konnuð,heimsk,ferðal|Hann ákvað það um 15 ára aldur eftir lestur um John Franklin. Hann leiddi eða tók þátt í leiðöngrum í meira en 30 ár.` },
{ n: "Júlíus Sesar", h: "https://en.wikipedia.org/wiki/Julius_Caesar", l: `100|Færði gíraffa til Rómar|giraf|Þetta var árið 46 f.Kr. og er fyrsti gíraffinn sem vitað er um í Evrópu. Rómverjar kölluðu hann úlfaldapardus því þeim þótti hann líkur báðum dýrum.
100|Skildi við konuna sína eftir að maður laumaðist dulbúinn á kvennahátíð|pompeia,kvennahat,dulbu,clodius,klodius/skild+kon|Clodius laumaðist dulbúinn sem kona á hátíð á heimili Sesars árið 62 f.Kr. Sesar skildi við Pompeiu og sagði að kona hans yrði að vera hafin yfir allan grun.
85|Lét byggja brú yfir Rín á tíu dögum|bruna,bruar,bru yfir,rin,rinar|Þetta var árið 55 f.Kr. og brúin var úr timbri. Hann fór yfir með herinn, dvaldi þar í 18 daga og reif svo brúna á eftir sér.
85|Sagði sjóræningjum sem rændu honum að heimta hærra lausnargjald|lausnarg/ræning+lausn,meira,hærra|Sjóræningjar tóku hann á Eyjahafi þegar hann var um 25 ára og vildu fá 20 talentur. Hann móðgaðist og sagði þeim að biðja um 50.
85|Lét taka sjóræningjana sem rændu honum af lífi|sjoræn,piræt|Hann hafði lofað þeim því í gríni á meðan hann var fangi þeirra. Þegar lausnargjaldið var greitt safnaði hann skipum, elti þá uppi og lét krossfesta þá.
85|Er sagður hafa borið lárviðarsveig til að fela skallann|skall,skoll,larvið,harlaus|Sagnaritarinn Svetóníus segir að skallinn hafi angrað hann mjög. Hann greiddi hárið fram yfir enni og tók því fagnandi að mega alltaf bera sveiginn.
85|Skrifaði um sjálfan sig í þriðju persónu|þriðju pers,3 pers|Í Gallastríðinu skrifar hann alltaf „Sesar gerði“ en ekki „ég gerði“. Þannig hljómaði sjálfshólið eins og hlutlaus frásögn.
60|Fór með her til Bretlands|bretland,britann,englands|Hann fór þangað tvisvar, árin 55 og 54 f.Kr. Hann settist ekki að og Rómverjar lögðu landið ekki undir sig fyrr en tæpri öld síðar.
60|Kom á júlíanska tímatalinu|dagatal,timatal,juliansk,hlaupar|Það tók gildi 45 f.Kr. og byggði á 365 dögum og hlaupári fjórða hvert ár. Til að leiðrétta skekkjuna varð árið á undan 445 daga langt.
60|Átti soninn Caesarion með Kleópötru|caesarion,sesarion,kaisarion/son,barn+kleop|Drengurinn fæddist 47 f.Kr. og hét fullu nafni Ptólemeus Sesar. Hann var síðasti faraóinn að nafninu til og Oktavíanus lét drepa hann árið 30 f.Kr.
60|Var útnefndur einræðisherra til lífstíðar|einræð,diktator,alræð|Það gerðist snemma árs 44 f.Kr., aðeins fáum vikum áður en hann var myrtur. Margir öldungaráðsmenn óttuðust að hann ætlaði sér að verða konungur.
60|Var í þrístjóraveldi með Pompeiusi og Crassusi|þrist,þriveld,crassus,krassus,pompeius|Bandalagið varð til um 60 f.Kr. og var óformlegt. Það leystist upp eftir að Crassus féll í stríði við Parþa og Sesar og Pompeius urðu óvinir.
60|Dulmál er kennt við hann|dulmal,dulkoð|Í Sesarsdulmáli er hver stafur færður um fast bil í stafrófinu. Sesar færði þá um þrjá stafi þegar hann sendi leynileg bréf.
60|Shakespeare skrifaði leikrit um hann|shakesp,sjeiksp,leikrit|Leikritið er frá um 1599. Sesar deyr í miðju verki og aðalpersónan er í raun Brútus.
30|Mánuðurinn júlí heitir eftir honum|manuð|Mánuðurinn hét áður Quintilis, sem merkir sá fimmti, því rómverska árið hófst áður í mars. Nafninu var breytt árið 44 f.Kr. því Sesar var fæddur í mánuðinum.
30|Var myrtur 15. mars|mars,idus|Dagurinn var kallaður idus marsmánaðar. Sagt er að spámaður hafi varað Sesar við honum en hann ekki tekið mark á því.
30|Sagði: teningunum er kastað|tening,alea,kastað|Hann á að hafa sagt þetta þegar hann fór með her yfir Rúbíkon árið 49 f.Kr. Þar með var borgarastríð óumflýjanlegt.
30|Sagði: ég kom, ég sá, ég sigraði|eg kom,veni,vidi,vici,sigraði|Á latínu er það „veni, vidi, vici“. Hann lýsti þannig skjótum sigri á Farnakesi II við Zela árið 47 f.Kr.
30|Fór yfir Rúbíkon|rubik|Áin markaði mörk Ítalíu og þangað mátti hershöfðingi ekki fara með her sinn. Enn er talað um að fara yfir Rúbíkon þegar ekki verður aftur snúið.
30|Lagði Gallíu undir sig|galli,gallverj,frakkland|Stríðið stóð 58–50 f.Kr. og náði yfir svæðið þar sem Frakkland er nú. Hann sigraði gallverska höfðingjann Vercingetorix við Alesíu.
30|Átti í ástarsambandi við Kleópötru|kleop|Þau kynntust í Alexandríu 48 f.Kr. þegar hún deildi um völdin við bróður sinn. Hún var stödd í Róm þegar Sesar var myrtur.
30|Sagði: Og þú líka, Brútus|brutus,og þu|Setningin er þekktust úr leikriti Shakespeares. Svetóníus segir að Sesar hafi líklega dáið þegjandi en nefnir líka þá sögu að hann hafi ávarpað Brútus á grísku.
30|Var stunginn til bana|stung,hnif,drepinn,myrt,rytin|Um sextíu menn tóku þátt í samsærinu og hann fékk 23 stungur. Hann féll við styttu af Pompeiusi, gömlum keppinaut sínum.
10|Var leiðtogi Rómar|rom,keisar,leiðtog,konsul|Hann varð einráður en aldrei keisari. Orðið keisari er samt dregið af nafni hans og sömuleiðis rússneska orðið tsar.
10|Var hershöfðingi|hersh,herfor,herma,strið|Hann var annálaður fyrir hraða og fyrir að deila kjörum með hermönnunum. Hann skrifaði sjálfur bækur um stríðin sín.` },
{ n: "Charles Darwin", h: "https://en.wikipedia.org/wiki/Charles_Darwin", l: `100|Borðaði framandi dýr, meðal annars uglu, í sérstökum klúbbi|uglu,ugla,klubb,borð,bragð,smakk|Klúbburinn var í Cambridge og félagarnir borðuðu fugla og dýr sem fólk lagði sér ekki venjulega til munns. Darwin sagði bragðið af brúnu uglunni ólýsanlegt.
100|Tók saman lista yfir kosti og galla þess að gifta sig|kosti,galla,lista|Listinn er frá 1838. Með hjónabandi mælti meðal annars að kona væri betri félagsskapur en hundur en á móti kom minni tími til lestrar.
100|Lét leika á fagott fyrir ánamaðka til að prófa heyrn þeirra|fagott,anamað,maðk,orma|Francis sonur hans blés í fagottið. Ormarnir létu sér fátt um finnast en brugðust strax við titringi þegar pottarnir stóðu á píanói.
100|Var næstum hafnað út af nefinu|nef|FitzRoy skipstjóri á Beagle trúði því að lesa mætti skapgerð manna úr andlitinu. Honum fannst nef Darwins benda til þess að hann skorti þrek í ferðina.
100|Safnaði bjöllum og stakk einni upp í sig|bjoll|Hann var með sitt hvora bjölluna í höndunum þegar hann sá þá þriðju. Hann stakk þá einni upp í sig en hún spýtti brennandi vökva á tunguna.
100|Skrifaði um kjötætuplöntur|kjotæt,plont|Bókin kom út 1875. Hann gaf sóldögg meðal annars kjöt og ost til að sjá hvað hún gæti melt.
85|Fæddist sama dag og Abraham Lincoln|lincoln|Þeir fæddust báðir 12. febrúar 1809. Darwin fæddist í Shrewsbury á Englandi en Lincoln í bjálkakofa í Kentucky.
85|Hætti í læknanámi því hann þoldi ekki blóð|bloð,lækn|Hann lærði í Edinborg og flúði út af tveimur skurðaðgerðum sem voru gerðar án svæfingar. Önnur þeirra var á barni.
85|Giftist frænku sinni|frænk,emma,emmu,gift|Hann giftist Emmu Wedgwood 1839. Þau voru systkinabörn og afi þeirra stofnaði postulínsverksmiðjuna Wedgwood.
85|Var oft veikur|veik,heilsu,sjuk|Hann þjáðist áratugum saman af ógleði, hjartslætti og þreytu. Enn er deilt um hvað amaði að honum.
85|Átti tíu börn|tiu born,10 born,born|Þrjú þeirra dóu ung. Dauði Annie, sem varð tíu ára, fékk mjög á hann.
85|Lærði til prests|prest,guðfr|Faðir hans sendi hann í Cambridge þegar læknanámið gekk ekki. Hann lauk prófi 1831 og fór um borð í Beagle síðar sama ár.
60|Beið í tuttugu ár með að birta kenninguna|beið,tuttugu,20 ar,frest|Hann skrifaði fyrstu drög að kenningunni 1842 en bókin kom út 1859. Hann vissi að hugmyndin yrði umdeild og vildi safna meiri gögnum.
60|Var á peningaseðli í Bretlandi|seðl,seðil,peningas|Hann var á bakhlið tíu punda seðilsins frá 2000 til 2018. Jane Austen kom svo í hans stað.
60|Er grafinn í Westminster Abbey|westminst,grafinn|Hann var jarðsettur þar 1882, skammt frá Isaac Newton. Sjálfur hafði hann búist við að hvíla í kirkjugarðinum í þorpinu sínu.
60|Rannsakaði hrúðurkarla í átta ár|hruður|Hann skrifaði fjögur rit um þá á árunum 1846–1854. Sagan segir að sonur hans hafi haldið að allir feður ynnu við hrúðurkarla.
60|Alfred Wallace fékk sömu hugmynd|wallace,wallas|Wallace sendi honum ritgerð frá Austur-Indíum 1858. Hugmyndir beggja voru kynntar á sama fundi í Lundúnum það sumar.
60|Rannsakaði finkur|fink,fugl|Goggar þeirra eru misjafnir eftir því hvað þær éta. Fuglafræðingurinn John Gould benti honum á að þær væru aðskildar tegundir.
60|Sigldi með skipinu Beagle|beagle,bigl,sigld,skip|Ferðin átti að taka tvö ár en stóð í nærri fimm, 1831–1836. Hann var sjóveikur nánast allan tímann.
60|Deildi við kirkjuna|kirkj,guð,trua,bibli|Frægust er rökræðan í Oxford 1860 milli Huxleys og Wilberforce biskups. Darwin var sjálfur veikur heima.
30|Fór til Galapagoseyja|galap|Hann var þar í fimm vikur haustið 1835. Hann tók eftir því að dýrin voru örlítið ólík frá einni eyju til annarrar.
30|Skrifaði Uppruna tegundanna|uppruna,tegund,bok|Bókin kom út 24. nóvember 1859 og fyrsta prentun, 1.250 eintök, seldist strax. Orðið þróun kom varla fyrir í henni í fyrstu.
30|Var með mikið skegg|skegg|Hann lét það vaxa eftir fimmtugt, meðal annars vegna exems. Sumir vinir hans þekktu hann ekki þegar þeir sáu hann aftur.
10|Setti fram þróunarkenninguna|þroun,nattur,natturuval|Kjarninn er náttúruval: þeir einstaklingar sem henta umhverfinu best eignast fleiri afkomendur. Þannig breytast tegundir á löngum tíma.
10|Sagði að menn og apar væru skyldir|apa,apar,opum,simpans|Hann fjallaði um þetta í bókinni um ætt mannsins 1871. Hann hélt því ekki fram að menn væru komnir af núlifandi öpum heldur ættu þeir sameiginlegan forföður.
10|Var enskur vísindamaður|ensk,englend,bret,bresk,visindam,liffræð|Hann var náttúrufræðingur og safnaði bæði dýrum, plöntum og steingervingum. Hann fékkst líka mikið við jarðfræði.` },
{ n: "Ludwig van Beethoven", h: "https://en.wikipedia.org/wiki/Ludwig_van_Beethoven", l: `100|Taldi nákvæmlega 60 kaffibaunir í hvern bolla|kaffi,baun|Ritari hans, Anton Schindler, segir frá þessu. Beethoven taldi baunirnar sjálfur, einkum þegar gestir voru í heimsókn.
100|Hellti yfir sig vatni á meðan hann samdi|vatn,hellti|Hann stóð við vaskinn, hellti yfir hendurnar á sér og söng hástöfum. Vatnið lak niður til nágrannanna og leigusalar voru lítt hrifnir.
100|Var handtekinn því hann leit út eins og flækingur|handtek,flæk,loggu,logreg|Þetta var í Wiener Neustadt um 1820. Hann sagðist vera Beethoven en lögreglan trúði honum ekki fyrr en tónlistarmaður í bænum staðfesti það.
100|Hárlokkur hans sýndi mikið blý|bly,harlokk,harið|Rannsókn frá 2024 á lokkum sem taldir eru ósviknir sýndi blý langt yfir eðlilegu marki. Frægasti lokkurinn reyndist hins vegar vera úr konu.
85|Barðist um forræði yfir bróðursyni sínum|bræðr,broðurs,frænd,forræð|Karl missti föður sinn 1815 og Beethoven stóð í málaferlum við móður hans í nokkur ár. Sambandið við drenginn var erfitt.
85|Tónlist hans er á gullplötum Voyager-geimfaranna|voyager,geim|Þar eru fyrsti kafli fimmtu sinfóníunnar og Cavatina úr strengjakvartett opus 130. Geimförunum var skotið á loft 1977.
85|Lengd geisladisksins er sögð miðuð við níundu sinfóníuna|geisladisk,diskur,cd|Sagan segir að diskurinn hafi þurft að rúma 74 mínútna upptöku af sinfóníunni. Verkfræðingar sem unnu að honum hafa sagt að ástæðurnar hafi verið flóknari.
85|Skrifaði Heiligenstadt-erfðaskrána um heyrnarmissinn|heiligen,erfðask|Hann skrifaði hana 1802 til bræðra sinna. Hann sagði listina eina hafa haldið í sér lífinu en sendi bréfið aldrei.
85|Giftist aldrei|gift,kvænt,einhleyp,ogift,okvænt|Hann varð oft ástfanginn, gjarnan af aðalskonum sem hann gat ekki gifst. Hann bar upp bónorð oftar en einu sinni.
85|Þurfti að láta snúa sér við til að sjá klappið|klapp,snua,snuið|Þetta var við frumflutning níundu sinfóníunnar í Vín 1824. Söngkonan Caroline Unger sneri honum að salnum.
85|Faðir hans var drykkfelldur og strangur|faðir,pabbi,foður,drykkf|Johann vildi gera úr honum nýjan Mozart og sagði hann yngri en hann var. Hann er sagður hafa dregið drenginn fram úr á nóttunni til að æfa sig.
85|Lærði hjá Haydn|haydn|Hann kom til Vínar 1792 og var í tímum hjá honum í rúmt ár. Honum fannst Haydn ekki leiðrétta sig nægilega vel og leitaði til annarra á laun.
60|Tileinkaði Napóleoni sinfóníu en strikaði nafnið út|napol,strik,eroic,hetjusinf|Hann reiddist þegar Napóleon gerðist keisari 1804 og strikaði svo fast að gat kom á blaðið. Verkið er þriðja sinfónían, Eroica.
60|Bréf til ódauðlegu ástkonunnar fannst eftir dauða hans|odauð,astkon,astarbr,bref|Bréfið er frá júlí 1812 og var líklega aldrei sent. Fræðimenn deila enn um hver konan var.
60|Samdi aðeins eina óperu|oper,fidelio|Hún heitir Fidelio og segir frá konu sem dulbýst sem karl til að bjarga manni sínum úr fangelsi. Hann endursamdi hana tvisvar.
60|Hundurinn í kvikmyndinni Beethoven heitir eftir honum|hund|Kvikmyndin er frá 1992 og hundurinn er af tegundinni sankti Bernharðshundur. Hann geltir með þegar fimmta sinfónían er leikin.
60|Bjó í Vín|i vin,til vin,vinarb,austurr|Hann settist þar að 22 ára og bjó þar til æviloka. Hann flutti tugum sinnum innan borgarinnar.
60|Fæddist í Bonn|bonn|Hann var skírður þar 17. desember 1770. Bonn varð löngu síðar höfuðborg Vestur-Þýskalands.
30|Notaði heyrnarhorn|horn,heyrnart,heyrnarh|Johann Nepomuk Mälzel smíðaði hornin, sá sami og fékk einkaleyfi á taktmælinum. Síðustu árin skrifuðu gestir í samtalsbækur í staðinn.
30|Samdi níu sinfóníur|niu,sinfon|Sú fyrsta var frumflutt 1800 og sú níunda 1824. Hann skildi eftir sig drög að þeirri tíundu.
30|Samdi Tunglskinssónötuna|tungl,sonat|Hún er frá 1801 og hann kallaði hana það aldrei sjálfur. Nafnið kom frá gagnrýnandanum Ludwig Rellstab eftir dauða Beethovens.
30|Samdi Für Elise|elise,elis|Verkið er frá 1810 en kom ekki út fyrr en 1867. Enginn veit með vissu hver Elise var og mögulega misritaðist nafnið Therese.
30|Níunda sinfónían geymir Óðinn til gleðinnar|niund,gleði,9 sinf,evropusam|Textinn er eftir Friedrich Schiller. Laglínan er nú einkennislag Evrópusambandsins.
30|Samdi fimmtu sinfóníuna|fimmtu,5 sinf,orlaga|Hún var frumflutt 1808 á fjögurra tíma tónleikum í ísköldum sal. Upphafstaktarnir fjórir eru stundum kallaðir örlögin að berja að dyrum.
10|Lék á píanó|piano|Hann varð fyrst frægur í Vín sem píanóleikari og var sérlega góður í að spinna. Hann samdi 32 píanósónötur.
10|Missti heyrnina|heyrn,heyrð,heyrna|Hún fór að dofna fyrir þrítugt og hann var orðinn nær heyrnarlaus síðustu tíu árin. Hann samdi samt mörg af sínum bestu verkum þá.
10|Var tónskáld|tonsk,tonlist,samdi|Verk hans brúa bilið milli klassíska og rómantíska tímans. Hann lifði að miklu leyti á styrkjum frá aðalsmönnum og sölu nótna.
10|Var þýskur|þysk,þjoðv|Afi hans og nafni kom frá Mechelen, þar sem Belgía er nú. Þaðan er „van“ í nafninu en það er ekki aðalstitill.` },
{ n: "Pablo Picasso", h: "https://en.wikipedia.org/wiki/Pablo_Picasso", l: `100|Fyrsta orðið hans er sagt hafa verið blýantur|fyrsta orð,blyant|Móðir hans sagði að hann hefði sagt „piz“, sem er stytting á spænska orðinu lápiz. Það merkir blýantur.
100|Bjó með greifingjahundinum Lump|hund,lump,greif|Ljósmyndarinn David Douglas Duncan kom með hundinn í heimsókn 1957 og hann settist þar að. Lump birtist í mörgum mynda Picassos eftir Las Meninas.
100|Er sagður hafa brennt eigin teikningar til að halda á sér hita|brenn,hita,kveikt|Hann var ungur og blankur í París og deildi herbergi með skáldinu Max Jacob. Þeir áttu eitt rúm og skiptust á að sofa í því.
100|Skrifaði leikrit og ljóð|leikr,ljoð|Hann byrjaði að yrkja um 1935. Leikrit hans um þrána var lesið upp í París 1944 og Camus, Sartre og de Beauvoir tóku þátt.
100|Ljósmóðirin hélt að hann væri andvana fæddur|andvan,ljosmoð,vindl,fæddist dain|Frændi hans, sem var læknir, er sagður hafa blásið vindlareyk framan í barnið. Þá fór það að gráta.
85|Átti fjögur börn með þremur konum|fjogur born,4 born,born|Þau heita Paulo, Maya, Claude og Paloma. Hann var 67 ára þegar sú yngsta fæddist.
85|Gerði stóran skúlptúr í Chicago|skulpt,chicago,styttu,hoggm|Verkið er 15 metra hátt, úr stáli og stendur á torgi í miðborginni frá 1967. Hann þáði enga greiðslu og sagði aldrei hvað það sýndi.
85|Fullt nafn hans er yfir tuttugu orð|fullt nafn/nafn+lang,orð,tuttugu|Hann var skírður eftir dýrlingum og ættingjum og nafnið byrjar á Pablo Diego José Francisco de Paula. Picasso er ættarnafn móður hans.
85|Var yfirheyrður vegna þjófnaðar á Mónu Lísu|mona,monu,lisu,þjofn,stolið,yfirheyr|Þetta var 1911. Vinur hans, skáldið Apollinaire, var handtekinn og Picasso yfirheyrður, en þjófurinn reyndist vera starfsmaður safnsins.
85|Nefndi dótturina Paloma|paloma|Nafnið merkir dúfa á spænsku. Hún fæddist í apríl 1949, um sama leyti og friðarþingið með dúfunni á veggspjaldinu, og varð þekktur skartgripahönnuður.
85|Pabbi hans kenndi honum að mála|pabbi,faðir,foður|Faðir hans var myndlistarkennari og málaði helst dúfur. Sagan segir að hann hafi hætt að mála þegar sonurinn, 13 ára, var orðinn betri.
85|Lifði til 91 árs|91|Hann dó í Mougins í Frakklandi 8. apríl 1973. Hann skildi eftir sig tugi þúsunda verka en enga erfðaskrá.
60|Var í Kommúnistaflokknum|kommun|Hann gekk í franska flokkinn 1944 og var í honum til dauðadags. Hann fékk friðarverðlaun Leníns.
60|Gerði friðardúfuna|dufu,dufa,frið|Fyrsta myndin var á veggspjaldi fyrir friðarþing í París 1949. Dúfan varð síðan alþjóðlegt tákn friðar.
60|Hannaði leiktjöld fyrir ballett|leiktj,ballet|Hann hannaði leikmynd og búninga við Parade 1917 fyrir Rússneska ballettinn. Þar kynntist hann fyrri eiginkonu sinni, dansaranum Olgu Khokhlovu.
60|Fæddist í Málaga|malaga|Hann fæddist þar 25. október 1881. Fjölskyldan flutti til La Coruña þegar hann var tæplega tíu ára og síðar til Barselóna.
60|Vann með Georges Braque|braque,brak|Þeir unnu svo náið saman 1908–1914 að erfitt er að þekkja verk þeirra í sundur. Braque líkti þeim við fjallgöngumenn í sama bandi.
30|Málaði Ungfrúrnar í Avignon|avignon,ungfru|Myndin er frá 1907 og sýnir fimm konur á vændishúsi í Barselóna. Vinir hans voru hneykslaðir en hún er nú talin marka upphaf nútímalistar.
30|Átti mörg ástarsambönd|astarsamb,astkon,kvennam,kærust,framhj|Þekktastar eru Fernande Olivier, Marie-Thérèse Walter, Dora Maar og Françoise Gilot. Gilot var sú eina sem fór frá honum að fyrra bragði.
30|Bjó lengi í Frakklandi|paris,frakkl|Hann settist að í París 1904 og var þar líka á hernámsárunum. Hann sótti um franskan ríkisborgararétt 1940 en fékk ekki.
30|Átti blátt tímabil|blatt,blaa,blau|Það stóð um það bil 1901–1904. Hann málaði fátækt og einmana fólk í bláum tónum eftir að vinur hans Casagemas svipti sig lífi.
30|Átti bleikt tímabil|bleik,rosa|Það tók við um 1904–1906 og myndefnið varð léttara. Hann málaði þá mikið af trúðum og fjöllistafólki.
30|Málverk hans seljast á metfé|dyrar,dyrust,dyrt,metfe,milljon|Mynd úr röðinni Konurnar í Alsír seldist á 179 milljónir dollara árið 2015. Það var þá hæsta verð sem fengist hafði fyrir málverk á uppboði.
10|Málaði Guernica|guern,gernik|Myndin er frá 1937 og sýnir loftárás á baskneskan bæ í spænska borgarastríðinu. Hún er 7,8 metra breið og hangir í Madrid.
10|Var kúbisti|kub|Í kúbisma er myndefnið brotið upp og sýnt frá mörgum hliðum í einu. Hann mótaði stefnuna með Georges Braque.
10|Var málari|malar,malað,malv,mynd,list|Hann gerði líka höggmyndir, leirmuni og grafík. Hann er oft talinn áhrifamesti myndlistarmaður 20. aldar.
10|Var spænskur|span,spæn|Hann sór þess eið að snúa ekki heim á meðan Franco væri við völd. Franco lifði hann, svo hann komst aldrei aftur.` },
{ n: "Nelson Mandela", h: "https://en.wikipedia.org/wiki/Nelson_Mandela", l: `100|Kom fram í kvikmynd um Malcolm X|malcolm|Myndin er eftir Spike Lee og kom út 1992. Hann leikur kennara í lokaatriðinu en vildi ekki fara með síðustu orðin í frægri setningu Malcolms.
100|Dulbjó sig sem bílstjóri|dulbj,dulbu,bilstj|Hann fór huldu höfði 1961–1962 og fjölmiðlar kölluðu hann svörtu akurliljuna. Hann var í gervi bílstjóra þegar hann var handtekinn.
85|Giftist á áttræðisafmælinu|attræð,80,graca,machel,þrisv,þrjar kon|Hann giftist Graçu Machel 18. júlí 1998. Hún hafði áður verið gift forseta Mósambík og er því fyrrverandi forsetafrú tveggja landa.
85|Var á hryðjuverkalista Bandaríkjanna til 2008|hryðju,lista,terror|Flokkur hans, ANC, hafði verið settur á listann á tímum aðskilnaðarstefnunnar. Nafn Mandela var tekið af honum skömmu fyrir níræðisafmælið.
85|Skírnarnafn hans merkir vandræðagemsi|vandræð,rolih,oþekk|Hann hét Rolihlahla, sem merkir bókstaflega að toga í trjágrein. Orðið er notað um þá sem koma sér í klandur.
85|Æfði hnefaleika|hnefal,box|Hann var hrifnari af tækninni en ofbeldinu í íþróttinni. Hann gerði æfingar í klefanum á hverjum morgni í fangelsinu.
85|Fékk nafnið Nelson frá kennara|kennar,nafnið|Það var siður að gefa afrískum börnum ensk nöfn þegar þau byrjuðu í skóla. Hann sagðist ekki vita hvers vegna hún valdi Nelson.
60|Var lögfræðingur|logfr,logm|Hann og Oliver Tambo opnuðu stofu í Jóhannesarborg snemma á sjötta áratugnum. Hún var sú fyrsta í landinu sem svartir menn ráku.
60|Sat bara eitt kjörtímabil|kjort,eitt timab,hætti|Hann var forseti 1994–1999 og bauð sig ekki fram aftur. Það þótti óvenjulegt og gott fordæmi.
60|Alþjóðadagur er kenndur við hann|dagur,18 jul,afmæl|Hann er 18. júlí, á afmælisdegi hans. Fólk er hvatt til að gefa 67 mínútur af tíma sínum, eina fyrir hvert ár sem hann barðist.
60|Var þekktur fyrir litríkar skyrtur|skyrt,litrik|Þær voru úr silki með mynstri og eru kallaðar Madiba-skyrtur. Hann gekk helst ekki með bindi eftir að hann varð forseti.
60|Mandela-áhrifin eru kennd við hann|ahrif,effect,minning,misminn|Það er þegar margir muna sama hlutinn vitlaust. Nafnið kom til því fjöldi fólks taldi sig muna að hann hefði dáið í fangelsi á níunda áratugnum.
60|Klæddist rúgbítreyju til að sameina þjóðina|rugb,ruðn,invict,springb|Suður-Afríka vann HM í rúgbí á heimavelli 1995. Hann afhenti bikarinn í treyju liðsins, sem margir svartir höfðu tengt við kúgun.
60|Var giftur Winnie|winni,gift,kona,konu|Þau giftust 1958 og hún hélt nafni hans á lofti á meðan hann sat inni. Þau skildu 1996.
60|Morgan Freeman lék hann|morgan,freeman,idris,elba,kvikm,leik|Freeman lék hann í Invictus 2009. Idris Elba lék hann í annarri mynd fjórum árum síðar.
60|Var fangi númer 46664|466,numer|Hann var fangi 466 árið 1964, og þannig varð talan til. Hún var síðar notuð sem heiti á baráttu gegn alnæmi.
60|Var kallaður Madiba|madib|Það er nafn ættarinnar hans og er notað af virðingu. Hann er líka oft kallaður faðir þjóðarinnar.
60|Dó 95 ára|95,2013|Hann dó í Jóhannesarborg 5. desember 2013. Tugir þjóðhöfðingja komu í minningarathöfnina.
30|Var fangi á Robben-eyju|robben,eyju|Hann var þar í 18 ár og vann í kalknámu. Birtan þar skaðaði augu hans.
30|Leiddi flokkinn ANC|anc,þjoðarr,flokk|Afríska þjóðarráðið var stofnað 1912 og bannað 1960. Það vann fyrstu frjálsu kosningarnar 1994.
30|Sat í fangelsi í 27 ár|27,fangel,fangi|Hann var handtekinn 1962 og sleppt 11. febrúar 1990. Útsendingin frá því þegar hann gekk út var sýnd um allan heim.
30|Fékk friðarverðlaun Nóbels|nobel,friðarv,klerk|Hann deildi þeim 1993 með F.W. de Klerk, síðasta forseta aðskilnaðarstjórnarinnar. Þeir höfðu samið um lok hennar.
30|Barðist gegn aðskilnaðarstefnunni|aðskiln,apart,kynþ,rasis|Stefnan var lögfest frá 1948 og skildi að svarta og hvíta á öllum sviðum. Hún leið undir lok í byrjun tíunda áratugarins.
10|Var forseti Suður-Afríku|forset,leiðtog|Hann tók við 10. maí 1994. Hann varð fyrsti svarti forseti landsins og sá fyrsti sem allir landsmenn máttu kjósa.
10|Var frá Suður-Afríku|suður af,suðuraf,afrik|Hann fæddist í þorpinu Mvezo 1918. Faðir hans var höfðingi og hann ólst upp hjá höfðingja Thembu-fólksins eftir að faðirinn dó.` },
{ n: "Reykjavík", h: "https://en.wikipedia.org/wiki/Reykjav%C3%ADk", l: `100|Stjórnarráðið er í gömlu fangelsi|fangels,tugth,tukth,stjornarr|Húsið við Lækjargötu var reist sem tugthús á árunum 1761–1771. Fangelsið var formlega lagt niður 1816.
85|Hundahald var bannað í um 60 ár|hund|Bannið tók gildi 1924, meðal annars til að verjast sullaveiki. Það var rýmkað 1984 en hundar þurftu þá sérstakt leyfi.
85|Flokkur lofaði ísbirni í dýragarðinn og vann kosningarnar|isbj,isbirn,husdyra,handklæ|Það var Besti flokkurinn 2010. Hann lofaði líka ókeypis handklæðum á sundstöðum og fékk sex af fimmtán borgarfulltrúum.
85|Bill Clinton fékk sér pylsu með eintómu sinnepi þar|clint,pyls,sinnep,bæjarins|Hann kom við á Bæjarins beztu árið 2004. Enn er hægt að biðja um eina Clinton.
85|Hallgrímskirkja var rúm 40 ár í byggingu|40 ar,41,lengi,bygg+hallg|Framkvæmdir hófust 1945 og kirkjan var vígð 1986. Arkitektinn, Guðjón Samúelsson, dó löngu áður, árið 1950.
85|Bretar gengu þar á land 1940|hernam,1940,bretar|Það var að morgni 10. maí og enginn skaut á þá. Bandaríkjamenn tóku við vörnunum árið eftir.
60|Fékk kaupstaðarréttindi 1786|1786,kaupst,afmæli|Afmælið er 18. ágúst og Menningarnótt er haldin í kringum það. Þar bjuggu þá innan við 200 manns.
60|Er bókmenntaborg UNESCO|bokmennt,unesco|Borgin fékk titilinn 2011 og var sú fimmta í heiminum. Hún var sú fyrsta þar sem enska er ekki móðurmál.
60|Skúli fógeti er kallaður faðir borgarinnar|skul,foget,innrett|Hann stóð fyrir Innréttingunum um miðja 18. öld, einkum ullarvinnslu. Elsta hús miðborgarinnar, Aðalstræti 10, er frá þeim tíma.
60|Grínisti varð borgarstjóri|grinist,gnarr,jon gn,leikar|Jón Gnarr var borgarstjóri 2010–2014. Hann mætti meðal annars í kjól í gleðigönguna.
60|Þar er safn með typpum|typp,reða,lim,phall|Hið íslenzka reðasafn sýnir hundruð sýna úr spendýrum. Það var stofnað 1997 og var um tíma á Húsavík.
60|Einvígi Fischers og Spasskíjs var haldið þar|fischer,fisher,spass,einvig,skak|Það var 1972 í Laugardalshöll og hefur verið kallað einvígi aldarinnar. Fischer er grafinn á Íslandi, í Laugardælum við Selfoss.
60|Reagan og Gorbatsjov hittust í Höfða|reagan,regan,gorb,hofða,hofði|Leiðtogafundurinn var í október 1986 og lauk án samkomulags. Hann er samt talinn hafa flýtt fyrir lokum kalda stríðsins.
60|Friðarsúla Yoko Ono er í Viðey|friðars,yoko,ono,lennon,viðey|Hún var fyrst tendruð 2007. Ljósið logar frá 9. október, afmælisdegi Lennons, til 8. desember, dánardags hans.
60|Gangstéttir í miðbænum eru hitaðar|hitað,snjobr,gangst,hitav,heitt vatn|Notað er affallsvatn af húshitun. Nær öll hús borgarinnar eru hituð með jarðhita.
60|Björk er þaðan|bjork|Hún fæddist þar 1965 og gaf út fyrstu plötuna ellefu ára. Hljómsveitin Sigur Rós var líka stofnuð í borginni.
30|Er nyrsta höfuðborg sjálfstæðs ríkis|nyrst,norðlæg|Borgin er á 64. breiddargráðu norður. Nuuk er örlítið norðar en Grænland er ekki sjálfstætt ríki.
30|Nafnið kemur af gufu|gufu,gufa,reyk,nafnið|Landnámsmenn sáu gufu stíga upp af heitum laugum. Þvottalaugarnar í Laugardal eru líklega þær þekktustu.
30|Ingólfur Arnarson settist þar að|ingolf,ondveg,hallveig,landnam|Hann kastaði öndvegissúlum sínum fyrir borð og hét því að búa þar sem þær ræki á land. Samkvæmt Landnámu fundust þær þremur vetrum síðar.
30|Hallgrímskirkja er þar|hallgr|Turninn er 74,5 metrar á hæð. Formið minnir á stuðlaberg.
30|Harpa er þar|harp|Húsið var opnað 2011 og Ólafur Elíasson hannaði glerhjúpinn. Það fékk Mies van der Rohe-verðlaunin 2013.
30|Perlan er þar|perla|Hún stendur ofan á hitaveitutönkum í Öskjuhlíð. Hún var opnuð 1991.
30|Tjörnin er þar|tjorn,ond,andir,endur,raðhus|Ráðhúsið stendur að hluta úti í henni og var opnað 1992. Þar er hefð að gefa öndunum brauð.
30|Esjan blasir við þaðan|esja,esju|Fjallið er 914 metrar þar sem það er hæst. Gönguleiðin upp að Steini er ein sú vinsælasta í nágrenni borgarinnar.
30|KR og Valur eru þaðan|kr,valur,fram,vikingur,fotb|KR er elsta knattspyrnufélag landsins, stofnað 1899. Valur var stofnaður 1911 af drengjum í KFUM.
10|Er höfuðborg Íslands|hofuð,island|Þar búa um 140.000 manns. Á höfuðborgarsvæðinu öllu búa nærri tveir þriðju hlutar landsmanna.
10|Er stærsta borg Íslands|stærst,fjolm,borg|Lengi var hún eina borgin í landinu. Árið 1901 bjuggu þar innan við sjö þúsund manns.` },
{ n: "Kaupmannahöfn", h: "https://en.wikipedia.org/wiki/Copenhagen", l: `100|Pétur mikli reið hesti upp í turn þar|petur,sivalat,rundet,hest+turn|Það var í Sívalaturni 1716 og kona hans er sögð hafa komið á eftir í vagni. Í turninum er skábraut í stað stiga.
100|Jörundur hundadagakonungur fæddist þar|jorund,hundad|Hann var sonur úrsmiðs og fæddist 1780. Hann tók völdin á Íslandi sumarið 1809 og réð í um tvo mánuði.
85|Bretar létu sprengjum rigna yfir borgina 1807|1807,bretar,spreng,flugeld,herskip,flota|Þeir vildu ná danska flotanum svo Napóleon fengi hann ekki. Árásin stóð í þrjár nætur og var skotið eldflaugum meðal annars.
85|Þar er hægt að skíða á þaki sorpbrennslu|skið,sorp,brennsl,copenh,amager|Húsið heitir CopenHill og brekkan var opnuð 2019. Hún er klædd gerviefni svo hægt er að renna sér allt árið.
85|Elsti skemmtigarður heims er rétt fyrir utan borgina|bakken,elsti skemm,skemmtig|Hann heitir Dyrehavsbakken og rekur sögu sína til 1583. Fólk sótti fyrst í lind sem þar fannst.
85|Íslensk handrit brunnu þar 1728|handrit,arna magn,arni magn,brunn,brann,bruna|Eldurinn eyddi stórum hluta borgarinnar á þremur dögum. Árni Magnússon bjargaði flestum bestu handritunum en missti nær allar prentuðu bækurnar.
60|Höfðinu var stolið af Litlu hafmeyjunni|hofðin,hofuðið,hofuðl,afhofð,sagað,skemmd,haus+hafm/haus,hofði+stol,sag|Það var sagað af 1964 og aftur 1998. Hún hefur líka misst handlegg og verið sprengd af stallinum.
60|Tívolíið þar er sagt hafa veitt Walt Disney innblástur|disney|Hann kom þangað nokkrum árum áður en Disneyland var opnað 1955. Hann hreifst af því hve snyrtilegt og líflegt var þar.
60|Jónas Hallgrímsson datt þar í stiga og dó|jonas,stiga|Hann fótbrotnaði í maí 1845 og dó nokkrum dögum síðar úr blóðeitrun, 37 ára. Hann hafði búið í Sankti Pederstræti.
60|Fríríkið Kristjanía er þar|kristj,christi,fririk,hass|Hópur fólks settist að í yfirgefinni herstöð 1971. Íbúarnir keyptu landið af ríkinu 2012.
60|Fleiri hjól eru þar en bílar|fleiri hj,en bil|Hjólin fóru fram úr bílum í miðborginni 2016. Stór hluti íbúanna hjólar í vinnu og skóla.
60|Veitingastaðurinn Noma er þaðan|noma,veiting,redzep|Hann hefur fimm sinnum verið valinn besti veitingastaður heims. Nafnið er stytting á norrænum mat.
60|Brú liggur þaðan til Svíþjóðar|eyrars,bruin,bru til,the bridge,malm,sviþ|Eyrarsundsbrúin var opnuð 2000 og er tæpir átta kílómetrar. Hún endar á manngerðri eyju og þaðan er farið í göngum.
60|Christian Eriksen hneig niður á Parken|erikse,parken|Hann fór í hjartastopp í leik gegn Finnum á EM 2021. Hann sneri aftur á völlinn innan árs.
60|H.C. Andersen bjó þar|andersen|Hann flutti þangað 14 ára og bjó lengi við Nýhöfn. Hann er grafinn í Assistens-kirkjugarði.
60|Metróið þar er án lestarstjóra|metro,neðanj,lestarst|Það var opnað 2002 og gengur allan sólarhringinn. Hringlínan bættist við 2019.
30|Var höfuðborg Íslands|hofuðborg isl,isl,island|Þaðan var landinu stjórnað í margar aldir. Ísland varð fullvalda 1918 og lýðveldi 1944.
30|Carlsberg-bjórinn er þaðan|carls,bjor,tuborg|J.C. Jacobsen stofnaði brugghúsið 1847 og nefndi það eftir Carl syni sínum. Þar var pH-kvarðinn fundinn upp.
30|Nafnið þýðir höfn kaupmanna|nafnið,hofn,kaupm|Absalon biskup reisti þar virki um 1167. Rústirnar eru undir Kristjánsborgarhöll.
30|Litla hafmeyjan er þar|hafm|Hún var afhjúpuð 1913 og er aðeins 1,25 metrar á hæð. Edvard Eriksen gerði hana og kona hans sat fyrir.
30|Strikið er þar|strik|Það er rúmur kílómetri og varð göngugata 1962. Það er samsett úr nokkrum götum.
30|Tívolí er þar|tivol|Það var opnað 1843 við hliðina á þar sem aðallestarstöðin er nú. Rússíbani úr tré frá 1914 er enn í notkun.
30|Nýhöfn er þar|nyhofn,nyhavn,litrik|Skurðurinn var grafinn á 17. öld. Þar voru áður krár fyrir sjómenn en nú veitingastaðir í litríkum húsum.
30|Fólk hjólar mikið þar|hjol|Hjólastígar eru samtals nokkur hundruð kílómetrar. Borgin er oft efst á listum yfir bestu hjólaborgir heims.
30|Danska konungsfjölskyldan býr þar|konung,drottn,amal,margr,friðr,mary|Höllin heitir Amalíuborg og er í raun fjórar hallir við sama torg. Friðrik X tók við af móður sinni 14. janúar 2024.
10|Er höfuðborg Danmerkur|hofuð,danm,dan|Hún varð höfuðborg á 15. öld og tók við af Hróarskeldu. Hún er á eyjunum Sjálandi og Amager.
10|Þar er töluð danska|donsk,dansk|Íslenskir námsmenn hafa sótt þangað öldum saman. Hafnarháskóli var stofnaður 1479.` },
{ n: "London", h: "https://en.wikipedia.org/wiki/London", l: `100|Átta manns dóu þar í bjórflóði|bjor,floð|Risastór ámur sprungu í brugghúsi við Tottenham Court Road 1814. Hundruð þúsunda lítra flæddu um hverfið.
100|Fyrstu umferðarljósin þar sprungu|umferðarlj,gotulj,sprakk,sprung|Þau voru sett upp við þinghúsið í desember 1868 og gengu fyrir gasi. Þau sprungu nokkrum vikum síðar og lögregluþjónn slasaðist.
100|Tvö hús þar eru bara framhliðar|framhl,gervih,plathus,leinster,fals+hus|Þau eru við Leinster Gardens 23–24. Á bak við þau er op þar sem gufulestir gátu hleypt út gufu.
100|Haldnar voru hátíðir á ísilagðri Thames|isil,frostm,a isnum,fros,fil|Sú síðasta var 1814 og þá er fíll sagður hafa verið leiddur yfir ána. Áin rann hægar á þeim tíma og veturnir voru kaldari.
85|Hrafnar eru sagðir halda konungsríkinu uppi|hrafn,krumm|Minnst sex hrafnar eru alltaf í Tower. Þjóðsagan segir að ríkið falli ef þeir fara.
85|Mengunarþoka drap þar þúsundir árið 1952|þoka,þoku,smog,mengun|Hún lá yfir í fimm daga í desember. Talið er að 4.000 til 12.000 manns hafi dáið.
85|Leigubílstjórar þurfa að kunna um 25.000 götur utan að|leigub,taxi,cab,gotur|Prófið tekur mörg ár og heitir The Knowledge. Rannsókn sýndi að hluti heilans sem sér um rötun stækkar hjá þeim.
60|Big Ben er klukkan en ekki turninn|klukka,bjalla,ekki turn,elisabetart|Bjallan vegur um 13,7 tonn. Turninn fékk nafnið Elísabetarturn 2012.
60|Rómverjar stofnuðu hana|romv,londin,romar|Þeir kölluðu hana Londinium og stofnuðu hana um árið 47. Búdíka drottning lét brenna hana um 13 árum síðar.
60|Plága drap þar um 100.000 manns 1665|plag,pest,svartid,svarti dau|Það var nærri fjórðungur íbúanna. Hús þeirra veiku voru merkt með rauðum krossi.
60|Elsta neðanjarðarlestarkerfi heims er þar|neðanj,lest,tube,underg|Fyrsta línan var opnuð 1863 og gufulestir gengu eftir henni. Fólk svaf á stöðvunum í loftárásum í seinni heimsstyrjöld.
60|Stór hluti borgarinnar brann 1666|brann,bruni,eldur,1666,bakar|Eldurinn kviknaði í bakaríi í Pudding Lane og logaði í fjóra daga. Yfir 13.000 hús eyðilögðust.
60|Hefur haldið Ólympíuleikana þrisvar|olymp,þrisv,2012|Það var 1908, 1948 og 2012. Borgin varð fyrst til að halda þá þrisvar.
60|Þjóðverjar vörpuðu sprengjum á hana í stríðinu|blitz,loftar,spreng,þjoðv|Loftárásirnar hófust 7. september 1940 og stóðu 57 nætur í röð nær óslitið. Elísabet, móðir Elísabetar II, neitaði að fara úr borginni.
60|Lestin í Hogwarts fer þaðan|hogw,harry,potter,king,9|Brautarpallurinn er númer 9 og þrír fjórðu á King's Cross. Þar er nú kerra hálf inni í vegg fyrir ferðamenn.
60|Globe-leikhúsið er þar|globe,shakes,leikh|Upphaflega húsið brann 1613. Eftirlíkingin var opnuð 1997 og er eina húsið í borginni sem má vera með stráþak.
30|Kobbi kviðrista var þar|kobbi,jack the,ripper,kviðr|Hann myrti að minnsta kosti fimm konur í Whitechapel 1888. Enginn veit hver hann var.
30|Sherlock Holmes bjó þar|sherl,holmes,baker|Hann bjó við Baker Street 221b. Það heimilisfang var ekki til þegar Conan Doyle skrifaði sögurnar.
30|Áin Thames rennur þar|thames,temps,tems|Hún var lýst líffræðilega dauð 1957. Nú lifa þar yfir hundrað fisktegundir og selir.
30|Buckinghamhöll er þar|buck,holl,konung,lifv,drottn|Í henni eru 775 herbergi. Hún hefur verið aðsetur þjóðhöfðingjans frá 1837.
30|Þar eru rauðir tveggja hæða strætóar|stræt,rauð,rut,simakl|Fyrsti tveggja hæða strætóinn var dreginn af hestum. Rauði liturinn varð ráðandi 1907 þegar eitt félagið vildi skera sig úr.
30|London Eye er þar|eye,parisarh|Hjólið er 135 metrar á hæð og var opnað árið 2000. Það átti upphaflega að standa í fimm ár.
30|Arsenal, Chelsea og Tottenham eru þaðan|arsen,chels,totten,spurs,west ham,fotb,wembl|Fleiri lið í efstu deild koma þaðan en úr nokkurri annarri borg. Arsenal var stofnað af verkamönnum í vopnaverksmiðju.
30|Tower Bridge er þar|bridge,bru|Brúin var opnuð 1894 og opnast enn um 800 sinnum á ári. Strætó stökk yfir gapið 1952 þegar hún fór að lyftast.
30|Big Ben er þar|big ben,ben,þingh|Klukkan byrjaði að slá 1859. Hún heitir líklega eftir Benjamin Hall, sem stýrði framkvæmdunum.
10|Er höfuðborg Bretlands|hofuð,bret,englan,ensk|Þar búa um níu milljónir. Hún hefur verið miðstöð ríkisins frá miðöldum.
10|Er á Englandi og þar er töluð enska|engla,ensk|Þar eru líka töluð yfir 300 önnur tungumál. Meira en þriðjungur íbúanna fæddist utan Bretlands.` },
{ n: "Berlín", h: "https://en.wikipedia.org/wiki/Berlin", l: `100|Þúsundir kanína bjuggu á milli múranna|kanin/kanin+mur,vegg|Svæðið milli innri og ytri múrsins var lokað fólki en þar var gras og friður. Gerð var heimildamynd um kanínurnar 2009.
100|Þar var risastórt fangelsi með einum fanga|spand,hess,einn fang,einum fang|Rudolf Hess var einn í Spandau í rúm 20 ár. Fangelsið var rifið þegar hann dó 1987 svo það yrði ekki að pílagrímsstað nasista.
100|Er með fleiri brýr en Feneyjar|bryr,feney|Þær eru oft sagðar um 1.700 en í Feneyjum eru þær rúmlega 400. Borgin er full af ám, skurðum og vötnum.
85|Villisvín ganga þar um götur|villis,svin|Þúsundir þeirra lifa í skógunum í borginni. Árið 2020 stal eitt þeirra tölvu af manni sem elti það nakinn.
85|Nammi var varpað þar úr flugvélum handa börnum|nammi,sælg,sukkul,rusin,tyggj|Bandaríski flugmaðurinn Gail Halvorsen byrjaði á því í loftbrúnni 1948. Hann festi nammið við litlar fallhlífar úr vasaklútum.
85|Múrinn féll eftir mistök á blaðamannafundi|mistok,blaðam,schab,shab,misskiln|Günter Schabowski las tilkynningu sem hann hafði varla kynnt sér 9. nóvember 1989. Hann sagði að reglurnar tækju gildi strax og fólk þusti að múrnum.
85|David Bowie bjó þar|bowie|Hann flutti þangað 1976 og deildi íbúð með Iggy Pop. Lagið Heroes er um par við múrinn.
85|Brjóstmynd af Nefertítí er þar|nefer,brjostm,safnaey|Hún er um 3.300 ára gömul og er í Neues Museum. Egyptar vilja fá hana aftur.
60|Döner kebab varð vinsæll þar|kebab,doner|Tyrkneskir innflytjendur seldu hann í brauði frá því um 1970. Yfir þúsund kebabstaðir eru í borginni.
60|Karrípylsan var fundin upp þar|curry,karri,pyls|Herta Heuwer er sögð hafa blandað sósuna 1949. Hún fékk tómatsósuna eða kryddið hjá breskum hermönnum.
60|Karlinn á gönguljósunum varð að tákni|gongulj,ampel,karlinn,kallinn,græni kal,gangbr|Hann heitir Ampelmännchen, er með hatt og kemur frá Austur-Berlín. Honum var bjargað þegar átti að skipta honum út eftir sameininguna.
60|Kennedy sagðist vera Berlínarbúi þar|kenned,ich bin,bollu,bolla|Hann sagði það á þýsku í ræðu 26. júní 1963. Það er flökkusaga að fólk hafi talið hann segjast vera sultubolla.
60|Var haldið á floti með loftbrú|loftbr,flugv,umsat|Sovétmenn lokuðu leiðum að Vestur-Berlín 1948. Bandamenn flugu með mat og kol í tæpt ár, þegar mest var lenti vél á mínútu fresti.
60|Jesse Owens vann þar fern gullverðlaun|owens,jesse,1936,olymp|Það var á Ólympíuleikunum 1936. Nasistar höfðu ætlað að nota leikana til að sýna yfirburði aríska kynstofnsins.
60|Zidane skallaði mann þar|zidan,skall,2006,materaz|Það var í úrslitaleik HM 2006 á Ólympíuleikvanginum. Ítalir unnu Frakka í vítakeppni.
60|Er þekkt fyrir teknó og næturklúbba|tekno,techno,klubb,bergh,næturl,djamm|Frægastur er Berghain í gömlu orkuveri. Teknómenning borgarinnar komst á skrá Þjóðverja yfir óáþreifanlegan menningararf 2024.
60|Björn er tákn borgarinnar|bjorn,birn,bangs|Hann hefur verið í innsigli hennar frá 13. öld. Gullbjörninn er aðalverðlaun kvikmyndahátíðarinnar þar.
60|Glerhvolf er ofan á þinghúsinu|þingh,reichst,rikisþ,glerh,hvolf|Þinghúsið skemmdist í bruna 1933. Hvolfið er eftir Norman Foster og var opnað 1999.
60|Minnisvarði um helförina er þar|helfor,minnisv,gyðing|Hann er gerður úr 2.711 steinblokkum og var opnaður 2005. Hann er skammt frá Brandenborgarhliðinu.
30|Hitler dó þar í byrgi|hitler,byrgi,bunk|Það var 30. apríl 1945 þegar Rauði herinn var kominn inn í borgina. Þar er nú bílastæði og látlaust upplýsingaskilti.
30|Checkpoint Charlie var þar|checkp,charl,landamærast|Það var þekktasta landamærastöðin milli austurs og vesturs. Skriðdrekar stórveldanna stóðu þar hvorir á móti öðrum í október 1961.
30|Var skipt í fjóra hluta eftir stríðið|fjora,fjogur,skipt,hernams,austur og v|Bandaríkjamenn, Bretar, Frakkar og Sovétmenn fengu hver sinn hluta. Borgin var öll inni í miðju sovéska svæðinu.
30|Sjónvarpsturninn er þar|sjonvarpst,turn|Hann er 368 metrar og hæsta mannvirki Þýskalands. Austur-Þjóðverjar opnuðu hann 1969.
30|Berlínarmúrinn var þar|mur|Hann var reistur í ágúst 1961 og stóð í 28 ár. Hann umlukti alla Vestur-Berlín og var um 155 kílómetrar.
30|Brandenborgarhliðið er þar|brand,hlið|Það var reist um 1790. Napóleon tók hestvagninn ofan af því með sér til Parísar en honum var skilað.
30|Er stærsta borg Þýskalands|stærst,fjolm|Þar búa um 3,7 milljónir. Hún er fjölmennasta borg Evrópusambandsins.
10|Er höfuðborg Þýskalands|hofuð,þyskal|Hún varð það aftur við sameininguna 1990. Bonn var höfuðborg Vestur-Þýskalands þangað til.
10|Þar er töluð þýska|þysk|Mállýskan þar þykir hrjúf en skondin. Um fjórðungur íbúanna er með erlent ríkisfang.` },
{ n: "Róm", h: "https://en.wikipedia.org/wiki/Rome", l: `100|Dauður páfi var grafinn upp og dreginn fyrir rétt þar|dauð,lik,grafinn upp,formos/pafi,pafa+rett,dæmd|Formósus páfi hafði verið látinn í um sjö mánuði árið 897. Líkið var klætt í skrúða, sett í hásæti og sakfellt.
100|Kettir búa í rústunum þar sem Sesar var myrtur|kett,katt,kottur,kisu,argent|Svæðið heitir Largo di Torre Argentina. Sjálfboðaliðar reka þar kattaathvarf.
85|Keisari þar lagði skatt á þvag|þvag,piss,hland,vespas|Það var notað til að þvo þvott og súta skinn. Vespasíanus er sagður hafa sagt við son sinn að peningar lyktuðu ekki.
85|Gæsir björguðu borginni|gæs|Gallar reyndu að laumast upp á Kapítólhæð um 390 f.Kr. Sagan segir að heilagar gæsir Júnóar hafi vakið varðmennina.
85|Hringleikahúsið er sagt hafa verið fyllt af vatni fyrir sjóorustur|sjoorr,sjoor,vatni,fyllt,skip|Fornir höfundar segja frá þessu við opnunina árið 80. Fræðimenn deila um hversu djúpt vatnið gat verið.
85|Pantheon er með stærsta óstyrkta steypuhvolf í heimi|panth,steyp,hvolf|Það er um 43 metrar í þvermál og nærri 1.900 ára gamalt. Efst er níu metra breitt op og þar rignir inn.
60|Peningarnir úr Trevi-brunninum fara til góðgerðarmála|goðger,fatæk,caritas,pening,mynt,klink|Kirkjusamtökin Caritas fá þá og hjálpa meðal annars fátækum. Yfir milljón evrur safnast á ári.
60|Carbonara er réttur þaðan|carbon,karbon,cacio|Í honum eru egg, pecorino-ostur, svínakjálki og pipar en enginn rjómi. Elstu heimildir um hann eru frá því um miðja 20. öld.
60|Var stofnuð 753 f.Kr. samkvæmt þjóðsögunni|753,stofnuð|Afmælið er haldið hátíðlegt 21. apríl. Rómverjar töldu árin frá stofnun borgarinnar.
60|Brann á dögum Nerós|nero,brann,bruni,eldur|Eldurinn logaði í rúma viku árið 64. Hann lék ekki á fiðlu á meðan, því hún var ekki til.
60|Hlaupari vann þar maraþon berfættur|berf,bikil,maraþ,olymp,1960|Abebe Bikila frá Eþíópíu gerði það á Ólympíuleikunum 1960. Nýju skórnir pössuðu honum ekki.
60|Neðanjarðargrafir kristinna eru þar|katak,neðanj,grafir,grafh|Þær eru tugir og gangarnir mörg hundruð kílómetrar. Kristnir menn vildu frekar jarða fólk en brenna.
60|Audrey Hepburn og Gregory Peck óku um hana á vespu|audrey,hepb,peck,vesp,roman hol,kvikm|Myndin er Roman Holiday frá 1953. Hepburn fékk Óskarsverðlaun fyrir hana.
30|Er byggð á sjö hæðum|sjo hæð,hæðum,7 hæð|Þær eru austan við Tíber. Vatíkanhæðin er ekki ein þeirra.
30|Spænsku tröppurnar eru þar|spæn,tropp|Þær eru 135 og voru kláraðar 1725. Bannað hefur verið að sitja á þeim frá 2019.
30|Áin Tíber rennur þar|tiber|Í henni er eyjan Tiberina þar sem spítali hefur verið frá 1584. Áin er um 400 kílómetra löng.
30|Roma og Lazio eru þaðan|lazio,as roma,totti,fotb|Liðin deila sama leikvangi. Francesco Totti lék með Roma allan ferilinn, í um 25 ár.
30|Tveir bræður sem úlfynja ól upp eru sagðir hafa stofnað hana|romul,remus,ulf,bræð,tvibur|Rómúlus og Remus rifust um hvar borgin ætti að vera. Rómúlus drap bróður sinn og borgin heitir eftir honum.
30|Vatíkanið er inni í borginni|vatik|Það er minnsta ríki heims, um hálfur ferkílómetri. Það varð sjálfstætt 1929 með samningi við Mussolini.
30|Allir vegir liggja þangað|vegir,allir veg|Vegakerfi Rómverja var um 80.000 kílómetrar af lögðum vegum. Hluti af Via Appia frá 312 f.Kr. er enn til.
30|Er kölluð borgin eilífa|eilif|Rómversk skáld notuðu orðin þegar á fyrstu öld f.Kr. Fólk trúði því að borgin myndi standa hvað sem gengi á.
30|Hringleikahúsið er þar|hringl,coloss,kolos|Það var opnað árið 80 og rúmaði um 50.000 manns. Það hét áður Flavíska hringleikahúsið.
30|Trevi-brunnurinn er þar|trevi,brunn|Hann var kláraður 1762. Sá sem kastar mynt yfir öxlina á að snúa aftur til borgarinnar.
30|Páfinn býr þar|paf,kaþol,peturs|Hann er um leið biskup í Róm. Fyrsti biskupinn þar var Pétur postuli samkvæmt hefðinni.
30|Skylmingaþrælar börðust þar|skylm,gladi|Flestir voru þrælar eða fangar en sumir buðu sig fram. Þeir dóu sjaldnar en ætla mætti af bíómyndum.
10|Er höfuðborg Ítalíu|hofuð,ital|Hún varð höfuðborg 1871, eftir Tórínó og Flórens. Þar búa um 2,8 milljónir.
10|Var miðja Rómaveldis|romav,romversk,romverj,keisar,sesar,forn|Þar bjó um ein milljón manna þegar best lét. Engin borg í Vestur-Evrópu varð jafn stór aftur fyrr en London um 1800.` },
{ n: "New York", h: "https://en.wikipedia.org/wiki/New_York_City", l: `100|Fílar voru leiddir yfir brú þar til að sanna að hún héldi|fil,barnum|P.T. Barnum fór með 21 fíl yfir Brooklyn-brúna 1884. Ári áður höfðu tólf manns troðist undir þegar fólk hélt að hún væri að hrynja.
100|Þar er mesti gullforði heims í kjallara|gull,forði,kjallar|Gullið er í seðlabankanum á Manhattan, um 24 metrum undir götunni. Megnið af því er í eigu annarra ríkja.
85|Hollendingar létu hana af hendi og héldu múskateyju|muskat,krydd,surin,run,skipti|Það var með friðarsamningi við Englendinga 1667. Hollendingar fengu að halda eyjunni Run og Súrínam.
85|Flugvél flaug á Empire State-bygginguna 1945|flugvel,flaug a,1945,b 25+empir|Það var bandarísk herflugvél í þoku og fjórtán dóu. Lyftuvörður lifði af að hrapa 75 hæðir í lyftu.
85|Línudansari gekk á milli Tvíburaturnanna|linud,linu,petit,vir,streng|Philippe Petit gerði það í leyfisleysi 1974, í um 400 metra hæð. Hann var á línunni í um 45 mínútur og var handtekinn á eftir.
85|Neðanjarðarlestin er með flestar stöðvar í heimi|neðanj,lest,subway,metro|Þær eru 472. Hún gengur allan sólarhringinn og var opnuð 1904.
60|Var höfuðborg Bandaríkjanna um tíma|var hofuðb,hofuðborg|Það var 1785–1790. George Washington sór þar embættiseið 1789.
60|Hipphopp varð til þar|hiphop,hip,rapp,bronx,hopp|Upphafið er oft rakið til veislu DJ Kool Herc í Bronx 11. ágúst 1973. Hann lengdi taktkaflana með tveimur eins plötum.
60|Hundruð tungumála eru töluð þar|tungum,800,innflytj|Oft er talað um 800. Meira en þriðjungur íbúanna fæddist í öðru landi.
60|Hollendingar eru sagðir hafa keypt Manhattan fyrir 60 gyllini|keypt,gyllin,perlur,24 doll,60|Það var 1626 og seljendurnir voru frumbyggjar. Þeir litu líklega ekki á þetta sem sölu á landinu.
60|Þotu var nauðlent þar á ánni Hudson|hudson,nauðl,sully,sullen/flugv,þot+lent,a anni|Gæsir fóru í báða hreyflana í janúar 2009. Allir 155 um borð björguðust og Tom Hanks lék flugstjórann.
60|Hét áður Nýja-Amsterdam|amster,holl|Hollendingar stofnuðu byggðina um 1624. Englendingar tóku hana 1664 og nefndu hana eftir hertoganum af York.
60|Milljónir innflytjenda komu um Ellis-eyju|ellis,innfl|Um tólf milljónir fóru þar í gegn 1892–1954. Um 40% Bandaríkjamanna eru sögð eiga þar forföður.
60|John Lennon var myrtur þar|lennon,bitl|Það var 8. desember 1980 fyrir utan heimili hans, Dakota-bygginguna. Minningarreitur um hann er í Central Park.
60|Wall Street heitir eftir vegg|wall,kauph,vegg|Hollendingar reistu hann á 17. öld til að verjast árásum. Kauphöllin þar er sú stærsta í heimi.
30|Sameinuðu þjóðirnar eru þar|samein,sþ,un,þjoðirn|Byggingin var tilbúin um 1950. Rockefeller-fjölskyldan gaf peninga fyrir lóðinni.
30|Þættirnir Friends gerast þar|friend,vinir,seinf,sex and,þætt|Þeir voru þó teknir upp í Kaliforníu. Blokkin úr þáttunum stendur í Greenwich Village.
30|Köngulóarmaðurinn er þaðan|kongul,spider,peter park|Hann ólst upp í Queens eins og fleiri persónur Marvel. Höfundurinn Stan Lee fæddist líka í borginni.
30|Hryðjuverkin 11. september voru þar|11 sept,hryðj,tvibura,world tr,2001|Tveimur farþegaþotum var flogið á Tvíburaturnana 2001. Nær þrjú þúsund manns létust í árásunum alls.
30|Er kölluð Stóra eplið|epli,apple|Blaðamaður sem skrifaði um veðreiðar gerði nafnið vinsælt á þriðja áratugnum. Ferðamálaráð tók það upp á þeim áttunda.
30|Söngleikir eru sýndir á Broadway|broadw,songl,leikh|Leikhúsin eru 41 og flest standa ekki við götuna sjálfa. Óperudraugurinn gekk þar í 35 ár.
30|Frelsisstyttan er þar|frelsiss,stytt,frakk|Hún var gjöf frá Frökkum og vígð 1886. Gustave Eiffel hannaði grindina inni í henni.
30|Central Park er þar|central,garður,almenn|Garðurinn er manngerður frá grunni og var opnaður 1858. Hann er stærri en Mónakó.
30|Times Square er þar|times,square,aramot|Torgið heitir eftir dagblaðinu New York Times. Kúla hefur verið látin síga þar um áramót frá 1907.
30|Empire State-byggingin er þar|empire,king kong|Hún var reist á rúmu ári og opnuð 1931. Hún var hæsta bygging heims í um 40 ár.
30|Gulir leigubílar eru þar|leigub,gul,taxi|Þeir eru rúmlega þrettán þúsund. Leyfi til að aka þeim seldist á yfir milljón dollara þegar verðið var hæst.
30|Skiptist í Manhattan, Brooklyn og þrjú önnur hverfi|manhat,brookl,queens,hverf,staten|Hin eru Queens, Bronx og Staten Island. Þau sameinuðust í eina borg 1898.
10|Er í Bandaríkjunum|bandar,usa,amer|Hún er fjölmennasta borg landsins með um átta og hálfa milljón íbúa. Höfuðborg fylkisins er samt Albany.
10|Er full af skýjakljúfum|skyj,haar,hahys,stor,bygging|Hæst er One World Trade Center, 1.776 fet. Talan vísar til ársins sem Bandaríkin lýstu yfir sjálfstæði.` },
{ n: "Istanbúl", h: "https://en.wikipedia.org/wiki/Istanbul", l: `100|Köttur varð frægur í Ægisif|gli/kott,katt,kott+ægis,moska,hagia,sofia,fræg|Læðan hét Gli, var rangeygð og bjó þar í um 16 ár. Obama klappaði henni þegar hann kom þangað 2009.
100|Dauðarefsing var þar við að drekka kaffi|kaffi|Soldáninn Múrad IV bannaði kaffi, áfengi og tóbak 1633. Hann er sagður hafa gengið um dulbúinn og tekið menn sjálfur af lífi.
100|Medúsuhöfuð eru þar í gömlum vatnsgeymi|medus,vatnsg,geym,cistern,undir borg|Geymirinn er frá 6. öld og súlurnar eru 336. Annað höfuðið er á hvolfi og hitt á hlið og enginn veit hvers vegna.
85|Norrænn maður risti nafnið sitt í Ægisif|rist,krot,halfdan,runir,runum,graffit|Það sem sést best er nafnið Hálfdan. Hann var líklega í lífverði keisarans á víkingaöld.
85|Skip voru dregin yfir land til að ná borginni|skip,dreg|Mehmet II lét draga tugi skipa á smurðum trjábolum 1453. Þannig komst hann fram hjá keðju sem lokaði Gullna horninu.
85|Krossfarar rændu borgina þótt hún væri kristin|krossf,1204|Þeir voru á leið til Egyptalands 1204 en skulduðu Feneyingum fé. Bronshestarnir á Markúsarkirkjunni í Feneyjum eru þaðan.
85|Þar er einn elsti og stærsti yfirbyggði markaður heims|markað,bazar,basar|Hann var stofnaður skömmu eftir 1453. Þar eru um 4.000 verslanir við rúmlega 60 götur.
60|Götukettir eru úti um allt|kett,kott,katt,kis|Þeir skipta líklega yfir hundrað þúsundum og íbúar gefa þeim. Heimildamyndin Kedi frá 2016 er um þá.
60|Soldánar bjuggu í Topkapi-höll|soldan,topk,kvennab|Höllin var aðsetur þeirra í um 400 ár. Þar var kvennabúr með hundruðum herbergja og nú er höllin safn.
60|Varð höfuðborg Rómaveldis|romav,romar,ny rom,rom|Konstantínus mikli vígði borgina 330 og hún var kölluð Nýja-Róm. Austurhluti ríkisins hélt velli þar í rúm þúsund ár eftir það.
60|Norrænir menn voru þar í lífverði keisara|væring,lifv,norræn,harald,vikin|Þeir kölluðust Væringjar. Haraldur harðráði var einn þeirra og Bolli Bollason í Laxdælu líka.
60|Hét upphaflega Býsans|bysans,byzan,byzant|Grikkir stofnuðu borgina á 7. öld f.Kr. Austurrómverska ríkið er oft kennt við nafnið.
60|Norrænir menn kölluðu hana Miklagarð|miklag,miklig|Nafnið merkir borgin mikla. Hún var þá stærsta borg Evrópu.
60|Ægisif hefur verið bæði kirkja, moska og safn|ægis,hagia,sofi,safn|Hún var vígð 537 og var stærsta kirkja heims í nærri þúsund ár. Hún varð safn 1934 og aftur moska 2020.
60|Tyrkir náðu henni 1453|1453,fell,ottom,osman,tyrkir|Umsátrið stóð í 53 daga og sigurvegarinn var 21 árs. Oft er miðað við þetta sem lok miðalda.
60|Liverpool vann þar upp þriggja marka forskot|liverp,milan,2005,meistarad,3 3|Það var í úrslitaleik Meistaradeildarinnar 2005 gegn AC Milan. Liverpool skoraði þrjú mörk á sex mínútum og vann í vítakeppni.
60|Austurlandahraðlestin endaði þar|austurl,hraðl,orient,agatha,christi|Fyrsta ferðin frá París var 1883. Agatha Christie gisti oft á hótelinu Pera Palace.
30|Er stærsta borg Tyrklands|stærst,fjolm|Þar búa yfir fimmtán milljónir. Það er um fimmtungur þjóðarinnar.
30|Galatasaray og Fenerbahçe eru þaðan|galat,fener,besik,fotb|Galatasaray er Evrópumegin en Fenerbahçe Asíumegin. Leikir þeirra þykja með þeim heitustu í heimi.
30|Hét áður Konstantínópel|konst,const|Hún hét eftir Konstantínusi mikla. Nafnið Istanbúl varð opinbert alþjóðlega 1930.
30|Er ekki höfuðborg Tyrklands|ekki hofuð,ankar|Margir halda það en höfuðborgin er Ankara. Atatürk flutti stjórnina þangað 1923.
30|Er í tveimur heimsálfum|heimsalf,evrop,asi,tveimur|Bosporussund skilur Evrópu og Asíu að. Um tveir þriðju íbúanna búa Evrópumegin.
30|Bosporussund rennur í gegnum hana|bospor,sæviðar,sund|Það tengir Svartahaf og Marmarahaf. Þar er það þrengst um 700 metrar á breidd.
30|Bláa moskan er þar|blaa,bla mos|Hún var reist 1609–1616 og er með sex bænaturna. Nafnið fékk hún af bláum flísum innandyra.
10|Er í Tyrklandi|tyrk|Landið varð lýðveldi 1923. Atatürk, fyrsti forsetinn, dó í borginni 1938.
10|Þar eru margar moskur|mosk,islam,musl|Þær eru yfir þrjú þúsund. Bænakallið heyrist fimm sinnum á dag.` },
{ n: "Edinborg", h: "https://en.wikipedia.org/wiki/Edinburgh", l: `100|Mörgæs þar hefur verið slegin til riddara|morgæs,nils,olav|Hún heitir Nils Olav, býr í dýragarðinum og er heiðursforingi í lífverði Noregskonungs. Hún var öðluð 2008.
100|Bókarkápa úr skinni morðingja er þar á safni|skinn,huð+morð,bok,veski/burke+veski,bok|Hún er úr húð Williams Burke, sem var hengdur 1829, og er geymd á safni skurðlækna.
100|Björn sem þjónaði í pólska hernum endaði ævina þar|wojt,vojt,bjorn,polsk|Hann hét Wojtek og er sagður hafa borið skotfæri við Monte Cassino. Eftir stríðið bjó hann í dýragarði borgarinnar.
100|Almenningsgarður þar var áður skólpvatn|skolp,nor loch,princes,stoðuvatn,vatn+garð|Vatnið hét Nor Loch og tók lengi við úrgangi úr gamla bænum. Það var ræst fram og þar er nú Princes Street-garðurinn.
85|Átti eitt fyrsta slökkvilið heims á vegum borgar|slokkvi,brunavorð,braidwood|James Braidwood stofnaði það 1824. Hann stýrði síðar slökkviliði Lundúna og dó þar við störf.
85|Hundur er sagður hafa gætt grafar þar í 14 ár|bobby,greyfriar,hund|Hann hét Greyfriars Bobby. Styttan af honum er fjölsótt og gestir nudda á henni trýnið.
85|Fallbyssu er skotið þar klukkan eitt|fallbyss,klukkan eitt,skotið|Það er gert alla daga nema sunnudaga og nokkra hátíðisdaga. Siðurinn hófst 1861 svo skipverjar gætu stillt klukkurnar.
85|Varð fyrsta bókmenntaborg UNESCO|bokmennta,unesco|Það var árið 2004. Reykjavík bættist í hópinn 2011.
85|Virðulegur smiður þar var þjófur á nóttunni|brodie,þjof,innbrot,jekyll,hyde|Deacon Brodie sat í borgarráði en braust inn hjá fólki á nóttunni. Hann er talinn ein kveikjan að sögunni um Jekyll og Hyde.
60|Burke og Hare myrtu fólk þar og seldu líkin|burke,hare,lik+seld,krufn|Þeir drápu sextán manns árið 1828 og seldu líkin til krufningar við læknaskóla.
60|Kindin Dolly er þar til sýnis|dolly,klon,einræk,kind|Hún var fyrsta spendýrið sem var klónað úr frumu úr fullorðnu dýri. Hún fæddist rétt utan við borgina 1996.
60|Arthur Conan Doyle fæddist þar|doyle,sherlock,holmes|Það var 1859. Fyrirmyndin að Sherlock Holmes var Joseph Bell sem kenndi honum læknisfræði við háskólann þar.
60|Alexander Graham Bell fæddist þar|graham,bell,sima|Hann fæddist 1847 og fékk síðar einkaleyfi á símanum í Bandaríkjunum.
60|Útdautt eldfjall er inni í borginni|eldfj,arthur+seat,sæti|Hæðin heitir Arthur's Seat og er um 250 metra há. Kastalakletturinn er líka leifar af eldfjalli.
60|Trainspotting gerist þar|trainsp,welsh,mcgregor|Sagan er eftir Irvine Welsh og kom út 1993. Danny Boyle gerði myndina þremur árum síðar.
60|J.K. Rowling skrifaði þar um Harry Potter|rowling,potter|Hún sat oft á kaffihúsum við skriftirnar og býr enn í borginni.
60|Er kölluð Aþena norðursins|aþen,reekie,gamla reyk|Hún var miðstöð skosku upplýsingarinnar. Annað viðurnefni er Auld Reekie, eða gamla reykháfan.
60|Hearts og Hibernian eru þaðan|hearts,hibern,hibs|Félögin eru frá 1874 og 1875 og leikir þeirra eru meðal elstu grannaslaga heims.
30|Þar er haldin ein stærsta listahátíð heims|fringe,hatið,listahat,jaðar|Fringe-hátíðin er í ágúst og hófst 1947. Sýningarnar skipta þúsundum.
30|Þar er frægur kastali á kletti|kastal|Hann gnæfir yfir gamla bæinn. Þar eru skosku krúnudjásnin geymd.
30|Skoska þingið er þar|þing|Það tók aftur til starfa 1999 eftir nærri þrjú hundruð ára hlé.
10|Er höfuðborg Skotlands|hofuð,skot|Glasgow er þó fjölmennari.
10|Er í Bretlandi|bret|Hún er við Forth-fjörð á austurströndinni.` },
{ n: "Liverpool", h: "https://en.wikipedia.org/wiki/Liverpool", l: `100|Síðasta uppgjöfin í þrælastríðinu var þar|þrælastr,borgarastr,suðurrik,shenandoah,uppgjof|Skipherrann á CSS Shenandoah gaf sig fram við borgarstjórann í nóvember 1865, hálfu ári eftir stríðslok. Hann þorði ekki heim af ótta við að vera dæmdur sjóræningi.
100|Auðmaður lét grafa þar göng án þess að neinn viti hvers vegna|gong,williamson|Joseph Williamson réð fjölda manna til verksins snemma á 19. öld. Líklega vildi hann veita þeim vinnu.
100|Hálfbróðir Hitlers bjó þar|hitler,halfbr|Alois Hitler giftist írskri konu og þau eignuðust þar soninn William Patrick 1911. Hann gekk síðar í bandaríska sjóherinn og barðist gegn frænda sínum.
100|Nafn hennar stóð á skut Titanic|titanic|Skipið var skráð þar því White Star Line hafði skrifstofur í borginni. Það kom þó aldrei þangað.
85|Var stærsta þrælahöfn Evrópu á 18. öld|þræla,þrælahofn,þrælask|Skip þaðan fluttu gríðarlegan fjölda Afríkumanna yfir Atlantshaf. Þar er nú safn um þrælaverslun.
85|Fyrsta járnbrautin milli borga lá þaðan|jarnbr,lest,manchester|Hún var opnuð 1830 og lá til Manchester. Þingmaðurinn William Huskisson varð fyrir lest við opnunina og dó.
85|Datt út af heimsminjaskrá UNESCO|unesco,heimsminj|Það gerðist 2021 vegna nýbygginga við höfnina, meðal annars nýs leikvangs Everton.
85|Fyrsta moskan á Englandi var þar|mosk|Lögmaðurinn William Quilliam tók íslam og opnaði hana seint á 19. öld.
85|Þar er elsta kínverska samfélag Evrópu|kinahv,kinversk,kina|Kínverskir sjómenn settust þar að á 19. öld.
60|Flugvöllurinn heitir eftir John Lennon|flugv|Hann fékk nafnið 2002. Kjörorðið er sótt í lagið Imagine: fyrir ofan okkur er aðeins himinninn.
60|Hélt Eurovision fyrir Úkraínu|eurov,ukra|Keppnin var þar 2023 því ekki var hægt að halda hana í Úkraínu. Loreen vann.
60|Var menningarborg Evrópu 2008|menningarb,2008|Hún deildi titlinum með Stafangri í Noregi.
60|Íbúarnir eru kenndir við kássu|scous,skas,kass|Þeir eru kallaðir Scousers eftir réttinum scouse sem sjómenn borðuðu. Hann er skyldur lapskássu.
60|Penny Lane er gata þar|penny,strawberry|Bítlarnir sungu um hana 1967. Strawberry Field var barnaheimili í borginni.
60|Goðsagnakenndur fugl er tákn hennar|fugl,liver bird|Hann heitir liver bird. Tveir risastórir eru á þaki hússins Royal Liver Building.
60|Þjóðverjar gerðu miklar loftárásir á hana|loftar,spreng,blitz,stríð|Höfnin var mikilvæg í seinni heimsstyrjöld. Um 2.500 manns dóu á svæðinu.
60|Fjöldi Íra settist þar að|irar,irsk,irland,hungurs|Flestir komu á árum hungursneyðarinnar um 1845–1850. Margir héldu áfram til Ameríku.
60|Hinderhlaupið Grand National er haldið þar|grand nat,hestahl,veðreið,aintree|Það er á Aintree-brautinni og er eitt frægasta kappreiðahlaup heims.
30|Cavern-klúbburinn er þar|cavern,klubb|Bítlarnir komu þar fram nærri þrjú hundruð sinnum. Þar sá Brian Epstein þá fyrst 1961.
30|Áin Mersey rennur þar|mersey|Gerry and the Pacemakers sungu um ferjuna yfir hana.
30|Everton er þaðan|everton|Félagið lék áður á Anfield en flutti þaðan 1892 eftir deilur um leigu.
30|Er mikil hafnarborg|hofn,hafnarb|Fyrsta skipakví borgarinnar var opnuð 1715.
10|Bítlarnir voru þaðan|bitl,beatles,lennon,mccartn|John, Paul, George og Ringo ólust allir upp í borginni.
10|Þar er frægt fótboltalið|fotbolt,anfield,klopp,salah|Það leikur í rauðu á Anfield og hefur oft orðið Evrópumeistari.
10|Er á Englandi|engl,bretl|Hún er á norðvesturströndinni.` },
{ n: "Feneyjar", h: "https://en.wikipedia.org/wiki/Venice", l: `100|Líki guðspjallamanns er sagt hafa verið smyglað þangað undir svínakjöti|markus+lik,bein,smygl,svin/svinakj,smygl|Kaupmenn stálu líki Markúsar í Alexandríu um 828. Verðir múslima vildu ekki snerta svínakjötið.
100|Hópar slógust þar með hnefunum á brúm|slogust,slagsm,hnef|Reynt var að henda andstæðingunum í síkin. Slagsmálin voru bönnuð 1705.
100|Bronshestum þar var stolið í Konstantínópel|hest|Krossfarar tóku þá 1204. Napóleon flutti þá til Parísar en þeim var skilað eftir fall hans.
100|Casanova strauk þar úr fangelsi|casanova|Hann slapp út um þakið á Hertogahöllinni 1756. Hann fæddist í borginni.
85|Orðið gettó kemur þaðan|getto,ghetto,gyðing|Gyðingum var skipað að búa á afmörkuðu svæði 1516. Þar hafði áður verið málmsteypa.
85|Enska orðið yfir sóttkví er rakið þangað|sottkv,quarant,karant|Skip þurftu að bíða í fjörutíu daga vegna plágunnar. Quaranta þýðir fjörutíu.
85|Gestir borga fyrir að koma þangað í dagsferð|gjald,borga,aðgang,kosta|Gjaldið var tekið upp 2024 og gildir á annasömustu dögunum.
85|Bannað er að gefa dúfunum á aðaltorginu|dufu,dufn|Bannið tók gildi 2008 því driturinn skemmdi byggingarnar.
85|Gondólarnir eru svartir samkvæmt lögum|svart|Aðalsmenn kepptust um að skreyta báta sína svo stjórnvöld settu reglur til að stöðva það.
85|Stærstu skemmtiferðaskipin fá ekki að sigla þar inn|skemmtif,cruise,farþegask|Bannið tók gildi 2021. Áður sigldu þau rétt hjá Markúsartorgi.
60|Marco Polo var þaðan|marco,polo|Flugvöllurinn heitir eftir honum. Hann sagði frá ferðum sínum í fangelsi í Genúa.
60|Vivaldi fæddist þar|vivaldi,arstið|Hann var prestur og kenndi stúlkum á munaðarleysingjahæli á fiðlu.
60|Þar er elsta kvikmyndahátíð heims|kvikmyndah,gullljon,gullna ljon|Hún var fyrst haldin 1932. Aðalverðlaunin heita Gullna ljónið.
60|Napóleon batt enda á lýðveldið þar|napol,lyðveld|Það var 1797 eftir um ellefu aldir.
60|Hertogar voru kosnir til að stjórna henni|hertog,doge|Þeir kölluðust doge. Höllin þeirra er við Markúsartorg.
60|Shakespeare lét leikrit gerast þar|shakes,kaupmað,othell,oþell,shylock|Það eru Kaupmaðurinn í Feneyjum og fyrsti þáttur Óþellós.
60|Torgið fer reglulega undir vatn|floð,undir vatn,acqua|Flóðið 2019 náði 1,87 metrum. Síðan 2020 hafa hreyfanlegir flóðgarðar varið borgina.
60|Gler er blásið á eyjunni Murano|gler,murano|Glerblásararnir voru fluttir þangað 1291, líklega vegna eldhættu.
60|Þar er haldinn frægur tvíæringur|tviær,biennal,listahat|Myndlistarsýningin hófst 1895. Ísland hefur tekið þátt í henni í áratugi.
60|Andvarpabrúin er þar|andvarp|Fangar gengu yfir hana á leið í fangelsið og eiga að hafa andvarpað við síðustu sýn á borgina.
30|Þar er haldið grímukarnival|grim,karniv,kjotkv|Napóleonstíminn batt enda á það en það var endurvakið 1979.
30|Þar eru engir bílar|bil|Sjúkrabílar, slökkvibílar og ruslabílar eru allir bátar.
30|Er að sökkva|sokkv,siga|Hún stendur á trjástaurum sem voru reknir niður í leirinn.
30|Markúsartorg er þar|markusart,torg|Þar eru Markúsarkirkjan og klukkuturninn sem hrundi 1902 og var endurreistur.
30|Rialto-brúin er þar|rialto|Hún er elsta brúin yfir Canal Grande og var fullgerð 1591.
30|Er byggð á yfir hundrað eyjum|eyj|Milli þeirra eru yfir fjögur hundruð brýr.
10|Er á Ítalíu|ital|Hún er við Adríahaf í norðausturhluta landsins.
10|Þar eru síki í stað gatna|siki,vatn,kanal|Stærst þeirra er Canal Grande.
10|Þar er siglt á gondólum|gondol|Um fjögur hundruð ræðarar hafa leyfi.` },
{ n: "Prag", h: "https://en.wikipedia.org/wiki/Prague", l: `100|Risastór stytta af Stalín var sprengd þar|stalin|Hún var afhjúpuð 1955 en sprengd sjö árum síðar. Myndhöggvarinn hafði svipt sig lífi fyrir afhjúpunina.
100|Risavaxin börn skríða upp sjónvarpsturninn|born,ungbor,sjonvarpst|Þau eru eftir listamanninn David Černý og eru tíu talsins. Turninn er 216 metra hár.
100|Stjörnufræðingur með gervinef er grafinn þar|tycho,tyko,brahe,gervinef,nef|Tycho Brahe missti hluta af nefinu í einvígi. Hann dó í borginni 1601 og Kepler tók við starfi hans.
100|Einstein var prófessor þar|einstein|Hann kenndi þar í þrjú misseri frá vorinu 1911.
85|Mönnum var hent þar út um glugga og stríð hófst|glugg,hent ut,þrjatiu|Það var 1618 og varð upphaf þrjátíu ára stríðsins. Mennirnir lifðu fallið af.
85|Orðið robot varð til þar|robot,velmenn,capek|Karel Čapek notaði það í leikriti sínu 1920. Það er dregið af orði yfir nauðungarvinnu.
85|Leirrisinn Gólem er sagður hafa verið gerður þar|golem,leir|Rabbíninn Löw á að hafa vakið hann til lífs til að verja gyðinga. Hann er sagður liggja á lofti samkunduhúss.
85|Mozart frumflutti Don Giovanni þar|mozart,giovanni|Það var í október 1787 og hann stjórnaði sjálfur. Leikhúsið stendur enn.
85|Þar er einn stærsti leikvangur sem byggður hefur verið|leikvang,strahov|Strahov tók yfir tvö hundruð þúsund manns og var notaður fyrir fjöldaleikfimi.
85|Námsmaður kveikti þar í sér í mótmælaskyni|palach,kveikti i ser,namsm|Jan Palach gerði það í janúar 1969 eftir innrás Sovétmanna.
60|Heydrich var ráðinn af dögum þar|heydri,anthro|Tékkóslóvakískir fallhlífarhermenn gerðu það 1942. Nasistar hefndu sín á þorpinu Lidice.
60|Franz Kafka var þaðan|kafka|Hann skrifaði á þýsku og vann hjá tryggingafélagi.
60|Skriðdrekar bundu enda á vor sem er kennt við hana|vor,1968,skriðdr,dubc|Umbótum Alexanders Dubček lauk með innrás Varsjárbandalagsins í ágúst 1968.
60|Þar er stjörnuklukka frá miðöldum|klukk,stjornukl|Hún er frá 1410 og er elsta stjörnuklukka heims sem enn gengur.
60|Flauelsbyltingin varð þar|flauel,havel,1989|Kommúnistar misstu völdin 1989 án blóðsúthellinga. Leikskáldið Václav Havel varð forseti.
60|Þar er einn stærsti kastali heims|kastal,holl|Heimsmetabók Guinness telur hann stærsta forna kastala heims. Forsetinn hefur þar aðsetur.
60|Húsið sem virðist dansa er þar|dans,ginger,fred,gehry|Frank Gehry teiknaði það með Vlado Milunić. Það er kennt við Fred Astaire og Ginger Rogers.
60|Veggur er kenndur við John Lennon þar|lennon|Ungt fólk fór að skrifa á hann eftir morðið á Lennon 1980.
60|Sparta og Slavia eru þaðan|sparta,slavia|Slavia er frá 1892 og Sparta 1893 og félögin eru erkifjendur í fótbolta.
30|Karlsbrúin er þar|karlsbr,bru|Karl IV lét hefja smíðina 1357. Á henni eru þrjátíu styttur.
30|Áin Moldá rennur þar|molda,vltava|Smetana samdi frægt tónverk um hana.
30|Er kölluð borg hinna hundrað turna|turn|Þeir eru í raun mörg hundruð.
30|Er þekkt fyrir bjór|bjor,ol|Tékkar drekka mestan bjór í heimi miðað við höfðatölu.
10|Er höfuðborg Tékklands|hofuð,tekk|Þar býr um 1,4 milljón manna.
10|Var höfuðborg Tékkóslóvakíu|slovak|Ríkið klofnaði friðsamlega í tvennt um áramótin 1992–1993.` },
{ n: "New Orleans", h: "https://en.wikipedia.org/wiki/New_Orleans", l: `100|Nicolas Cage á þar pýramída fyrir gröf|cage,pyram|Hann lét reisa hana 2010. Hún er tæpir þrír metrar á hæð og stendur í elsta kirkjugarði borgarinnar.
100|Sjóræningi hjálpaði til við að verja hana|sjoræn,lafitt|Jean Lafitte lagði til menn og vopn gegn Bretum 1815 og fékk sakaruppgjöf.
100|Fræg orrusta var háð þar eftir að friður var saminn|friður,friðarsam,orrust,1815,jackson|Friðurinn var undirritaður í Gent á aðfangadag 1814 en fréttin barst ekki í tæka tíð. Andrew Jackson sigraði Breta tveimur vikum síðar.
100|Fyrsta óperan í Bandaríkjunum var sett upp þar|oper|Það er sögð hafa verið Silvain eftir Grétry árið 1796.
85|Maður var handtekinn þar fyrir að sitja í lestarvagni hvítra|plessy,vagn+hvit,lest|Homer Plessy gerði það viljandi 1892. Hann tapaði fyrir Hæstarétti og aðskilnaður var leyfður í rúma hálfa öld.
85|Látnir hvíla þar ofanjarðar|ofanj,grafh,kirkjug,grafir|Siðurinn er oft skýrður með hárri vatnsstöðu en kom líka með Frökkum og Spánverjum.
85|Er nefnd eftir frönskum hertoga|hertog,nefnd eft,orlean|Filippus af Orléans stýrði Frakklandi á meðan Loðvík XV var barn. Borgin var stofnuð 1718.
85|Spánverjar réðu henni í nokkra áratugi|span|Þeir fengu hana 1763. Flest húsin í franska hverfinu eru raunar frá þeirra tíma.
85|Kokteillinn Sazerac er þaðan|sazer,kokteil|Hann er kenndur við lyfsalann Antoine Peychaud og er opinber drykkur borgarinnar.
60|Vúdúdrottning bjó þar|vudu,voodoo,laveau|Marie Laveau dó 1881. Gestir krotuðu lengi krossa á gröfina í von um að fá ósk uppfyllta.
60|Bandaríkin keyptu hana af Napóleon|napol,keypt,louisiana-k|Hún fylgdi með Louisiana árið 1803 og stærð Bandaríkjanna tvöfaldaðist.
60|Sporvagninn Girnd gerist þar|girnd,tennessee,desire,sporv|Tennessee Williams skrifaði leikritið 1947. Desire var í raun heiti á sporvagnaleið.
60|Þúsundir leituðu skjóls á íþróttaleikvangi|leikvang,superdome,skjol|Superdome varð neyðarathvarf þegar fellibylur reið yfir 2005.
60|Louis Armstrong fæddist þar|armstrong,satchmo|Hann lærði á kornett á heimili fyrir vandræðadrengi. Flugvöllurinn heitir eftir honum.
60|Prinsessan og froskurinn gerist þar|prinsess,frosk,tiana,disney|Disney-myndin er frá 2009. Tiana dreymir um að opna veitingastað.
60|Hús rísandi sólar á að hafa verið þar|risandi,rising sun,animals|The Animals gerðu lagið frægt 1964. Óvíst er hvort húsið var til.
60|Er kölluð The Big Easy|big easy,crescent,nola,viðurn|Hún er líka kölluð hálfmánaborgin eftir bugðu á ánni.
60|Stór hluti hennar er undir sjávarmáli|sjavarm|Hún er varin með flóðgörðum og dælum.
30|Fellibylurinn Katrina lagði hana í rúst|katrin,fellib,floð|Flóðgarðar brustu 2005 og um 80 prósent borgarinnar fóru undir vatn.
30|Þar er haldið upp á Mardi Gras|mardi,karniv,kjotkv,sprengid,perluf|Hátíðin nær hámarki á sprengidag. Fólk safnar perlufestum sem er hent af vögnum.
30|Áin Mississippi rennur þar|missis|Borgin er um 170 kílómetra frá ósunum.
30|Bourbon-stræti er þar|bourbon,franska hv|Það er í franska hverfinu og er þekkt fyrir næturlíf. Það er kennt við konungsættina en ekki drykkinn.
10|Djassinn varð til þar|djass,jazz|Hann þróaðist þar um aldamótin 1900 úr blús, ragtime og lúðratónlist.
10|Er í Bandaríkjunum|bandar,amerik,louisi|Hún er stærsta borg Louisiana.` },
{ n: "Sarajevó", h: "https://en.wikipedia.org/wiki/Sarajevo", l: `100|Sellóleikari lék þar einn í rústum|sello|Vedran Smailović lék í 22 daga til minningar um 22 sem dóu í röð eftir brauði 1992.
100|Fegurðarsamkeppni var haldin þar í miðju umsátri|fegurð,ungfru,miss|Keppendurnir héldu á borða 1993 sem á stóð: Ekki láta þá drepa okkur.
100|Sprengjuför í götunum eru fyllt með rauðu|ros,sprengjuf,rauð|Þau eru kölluð rósir og sýna hvar fólk lést í umsátrinu.
100|Bílstjóri beygði þar vitlaust og sagan breyttist|bilstj,beyg,vitlaus|Bíll Frans Ferdinands þurfti að stoppa rétt hjá Gavrilo Princip, sem skaut hann þá.
85|Göng undir flugvellinum héldu lífi í íbúunum|gong,flugv|Þau voru um 800 metra löng og grafin 1993. Hluti þeirra er nú safn.
85|Bobsleðabraut þar varð að skotstöðu|bobsl,sleðabr,skotst|Hún var gerð fyrir Ólympíuleika en varð að víglínu. Nú er hún þakin veggjakroti.
85|U2 samdi lag um borgina|u2,bono,pavar|Lagið heitir Miss Sarajevo og Luciano Pavarotti söng með þeim 1995.
85|Fékk rafknúna sporvagna á undan flestum borgum|sporv|Fyrstu vagnarnir voru dregnir af hestum 1885 en rafmagnið kom 1895.
85|Bókavörður bjargaði þar fornu gyðingahandriti|handrit,haggad,bokav|Haggadan er frá um 1350. Derviš Korkut, sem var múslimi, faldi hana fyrir nasistum.
85|Torvill og Dean fengu þar fullt hús fyrir Boléro|torvill,dean,bolero,listdans|Þau fengu 6,0 frá öllum dómurum fyrir listræna túlkun í ísdansi 1984.
60|Var í einu lengsta umsátri nútímans|umsat,setið um|Það stóð frá 1992 til 1996, eða í um 1.425 daga. Yfir ellefu þúsund manns dóu.
60|Vetrarólympíuleikarnir 1984 voru þar|olymp,1984,vetraro|Lukkudýrið var úlfurinn Vučko. Júgóslavía vann sín fyrstu verðlaun á vetrarleikum.
60|Tyrkir stofnuðu hana|tyrk,ottom,osman|Það var á 15. öld. Nafnið er dregið af orði yfir höll.
60|Er kölluð Jerúsalem Evrópu|jerus|Þar eru moska, samkunduhús og kirkjur kaþólskra og rétttrúaðra í sama hverfi.
60|Fótboltamaðurinn Edin Džeko er þaðan|dzeko,dseko,džeko,fotboltam|Hann ólst upp í umsátrinu og varð markahæsti leikmaður landsliðsins.
60|Kvikmyndahátíð var stofnuð þar í stríðinu|kvikmynd|Hún hófst 1995 og er sú stærsta í suðausturhluta Evrópu.
60|Var í Júgóslavíu|jugosl|Landið lýsti yfir sjálfstæði 1992 og stríðið hófst um leið.
30|Frans Ferdinand var myrtur þar|ferdin,erkihert,rikisarf|Hann var ríkisarfi Austurríkis-Ungverjalands. Sófía kona hans var líka skotin 28. júní 1914.
30|Atburður þar kom fyrri heimsstyrjöldinni af stað|heimsst,fyrri heim,strið+hof,stað,byrj|Austurríki-Ungverjaland lýsti yfir stríði á hendur Serbíu mánuði eftir morðið.
30|Gavrilo Princip skaut mann þar|princip,gavril|Hann var 19 ára og of ungur til að fá dauðadóm. Hann dó úr berklum í fangelsi 1918.
30|Þar var stríð á tíunda áratugnum|strið|Dayton-samningurinn batt enda á Bosníustríðið 1995.
10|Er höfuðborg Bosníu og Hersegóvínu|hofuð,bosn|Þar búa um 275 þúsund manns.
10|Er á Balkanskaga|balkan|Hún er í dal við ána Miljacka, umkringd fjöllum.` },
{ n: "Egill Skallagrímsson", h: "https://is.wikipedia.org/wiki/Egill_Skallagr%C3%ADmsson", l: `100|Ældi framan í gestgjafa sinn|ældi,æla,ælt,spjo,spuð,gubb,armoð|Ármóður skegg gaf honum súrmjólk í stað matar og svo allt of mikið öl. Egill tók um axlir hans og spúði yfir andlitið, og krækti síðar úr honum auga.
100|Drap son konungs|son konu,rognv,konungss|Rögnvaldur var ungur sonur Eiríks blóðöxar. Egill drap líka Berg-Önund, sem hafði af honum arf.
100|Pabbi hans drap næstum því son sinn í reiðikasti|brak,pabbi hans dr,faðir hans dr,reiðik|Ambáttin Þorgerður brák kom drengnum til bjargar. Skalla-Grímur elti hana út í Brákarsund við Borgarnes og drap hana.
85|Beit mann á barkann í einvígi|beit,bit,bark,tonn|Vopnin bitu ekki á Atla skamma í hólmgöngu í Noregi. Egill fleygði þá frá sér sverðinu og beit hann til bana.
85|Hauskúpan hans þoldi axarhögg|hauskup,axarh,paget,hofuðkup|Beinin voru grafin upp löngu seinna og reynt var að kljúfa hauskúpuna. Hún hvítnaði bara, og sumir læknar telja að hann hafi verið með beinasjúkdóm sem kallast Paget.
85|Risti rúnir á horn með eitri|run,eitur,eitr,horn|Hann rauð rúnirnar með blóði sínu og þá sprakk hornið. Þetta var í veislu hjá Bárði í Atley.
60|Varð blindur í ellinni|blind|Hann var kominn á níræðisaldur og átti það til að detta. Eldabuskan rak hann frá eldinum því hann var fyrir.
60|Barðist fyrir Englandskonung|aðalst,englandsk,englak,england|Hann og Þórólfur voru í liði Aðalsteins konungs í mikilli orustu á Vínheiði. Hún er oft talin sama orusta og Brunanburh árið 937.
60|Arinbjörn var besti vinur hans|arinb,vinur,vin|Hann bjargaði Agli úr klípu hjá Eiríki blóðöx. Egill orti um hann lofkvæðið Arinbjarnarkviðu.
60|Vildi dreifa silfri yfir Alþingi til að koma af stað slagsmálum|dreif,strá,sá silfr,alþing,slagsm|Hann var þá gamall og blindur og fannst þetta skemmtileg hugmynd. Honum var bannað að fara á þingið.
60|Drap mann sjö ára gamall|sjo ara,7 ara,barn,ungur+drap,myrt,vig/fyrsta vig|Hann hafði tapað í knattleik fyrir eldri strák sem hét Grímur. Hann sótti sér öxi og hjó hann í höfuðið, og mamma hans sagði hann efni í víking.
60|Orti þriggja ára|þriggja,3 ara|Hann reið einn á eftir foreldrum sínum í veislu sem hann mátti ekki fara í. Þar flutti hann vísu og fékk skeljar og andaregg að launum.
60|Faldi silfrið sitt og drap þrælana sem hjálpuðu honum|faldi,falið,fjarsj,grafið silf,silfur,silfri|Aðalsteinn Englakonungur hafði gefið honum tvær kistur af silfri. Þær eiga að vera einhvers staðar við Mosfell og fólk leitar enn.
60|Reisti níðstöng með hrosshaus|niðst,hrossh,hesth,hross|Stöngin var reist gegn Eiríki blóðöx og Gunnhildi drottningu. Hann sneri hausnum að landi og bað landvættirnar að reka þau burt.
60|Giftist ekkju bróður síns|asgerð,ekkj,gift,kvænt|Hún hét Ásgerður og hafði alist upp með þeim bræðrum. Þórólfur bróðir hans féll í orustu á Englandi.
60|Bjó á Mosfelli á gamals aldri|mosf|Hann var þar hjá Þórdísi, stjúpdóttur sinni og bróðurdóttur. Þar dó hann um 990.
60|Átti í deilum við Eirík blóðöx|eirik,blóðox,bloðox,gunnh|Eiríkur var konungur í Noregi og síðar í Jórvík. Gunnhildur kona hans hafði jafnvel enn meiri óbeit á Agli.
30|Þótti ljótur|ljot,ofrið,skolla,skollot|Hann var stórskorinn, með breitt nef og varð snemma sköllóttur. Hann gat látið aðra augabrúnina síga niður á kinn en hina upp í hársrætur.
30|Bjargaði lífi sínu með kvæði|hofuðl,bjargaði,kvæði/kvæð+eirik,lif|Kvæðið heitir Höfuðlausn og var lof um Eirík blóðöx, óvin hans. Hann orti það á einni nóttu í Jórvík.
30|Orti Sonatorrek eftir syni sína|sonat,syni,sonur,boðvar/miss,dau+son|Böðvar sonur hans drukknaði í Borgarfirði og Gunnar dó úr sótt. Þorgerður dóttir hans fékk hann til að yrkja.
30|Bjó á Borg á Mýrum|borg,myrar,myrum,borgarn|Faðir hans nam þar land. Rithöfundurinn Snorri Sturluson bjó þar um tíma löngu síðar.
10|Var sonur Skalla-Gríms|skallag,skalla g,kveld|Afi hans var Kveld-Úlfur, sem sagður var hamrammur. Fjölskyldan flúði Noreg undan Haraldi hárfagra.
10|Á sína eigin Íslendingasögu|saga,sogu,islendingas|Egils saga er líklega skrifuð á árunum 1220–1240. Margir telja Snorra Sturluson hafa skrifað hana.
10|Var víkingur|viking,bardag,strið,vig,drap|Hann fór í herferðir allt frá Eystrasaltslöndum til Englands. Hann var uppi á 10. öld.
10|Var skáld|skald,orti,ljoð,vis|Hann er oft talinn mesta skáld víkingaaldar. Hann er meðal þeirra fyrstu sem notuðu endarím í norrænum kveðskap.` },
{ n: "Snorri Sturluson", h: "https://is.wikipedia.org/wiki/Snorri_Sturluson", l: `100|Fór í fóstur eftir að kona réðst á pabba hans með hníf|hnif,foster,fostr,fostur|Presthjú í Reykholti áttu í deilu við Hvamm-Sturlu, föður hans, og húsfreyjan lagði til hans. Í sáttaskyni bauð Jón Loftsson í Odda Snorra fóstur þegar hann var um þriggja ára.
100|Fyrrverandi tengdasonur hans stóð að drápinu|tengdas,gissur,gizur/gissur+drep,drap,myrt|Gissur Þorvaldsson hafði verið giftur Ingibjörgu dóttur hans. Kolbeinn ungi, sem studdi hann, hafði líka verið tengdasonur Snorra.
85|Var vinur Skúla jarls|skul,jarl|Skúli gaf honum skip og fimmtán stórgjafir. Hann gerði síðar uppreisn gegn Hákoni konungi og var drepinn 1240.
85|Orti kvæði sem sýnir um hundrað ólíka bragarhætti|hattat,bragarh,hundrað|Það heitir Háttatal og er 102 erindi. Það er lof um Hákon konung og Skúla jarl og um leið kennslubók í skáldskap.
85|Tolkien fékk nöfn á dverga úr bókinni hans|tolk,hringad,hobbit,gandalf,marvel,thor|Þorinn, Balinn og Gandalfur eru allir í dvergatalinu í Eddu. Myndasögur Marvel um Þór og Loka eiga sömu rætur.
85|Lofaði konungi að koma Íslandi undir Noreg|lofað,undir nor,konung,landrað|Það gerði hann líklega í fyrri Noregsferðinni 1218–1220. Hann gerði þó lítið í því eftir að hann kom heim.
85|Ólst upp í Odda á Rangárvöllum|odda,oddi,rang|Þar var eitt helsta menntasetur landsins. Jón Loftsson fóstri hans var dóttursonur Noregskonungs.
60|Var lögsögumaður|logsog,log|Hann gegndi embættinu tvisvar, fyrst 1215–1218 og svo aftur frá 1222. Lögsögumaður var æðsti embættismaður þjóðveldisins.
60|Norðmenn gáfu Íslendingum styttu af honum|stytt,vigel|Hún er eftir Gustav Vigeland og var afhjúpuð í Reykholti 1947. Ólafur krónprins afhenti hana.
60|Bræður hans voru Sighvatur og Þórður|bræð,broð,sighv,sturla|Hann átti líka í hörðum deilum við Sturlu, son Sighvats. Sturla og Sighvatur féllu í Örlygsstaðabardaga 1238.
60|Fór heim í óleyfi konungs með orðunum „út vil ek“|ut vil,ovil,oleyf,bannað|Hákon gamli hafði bannað Íslendingum að fara úr landi 1239. Snorri fór samt og konungur taldi hann eftir það vera landráðamann.
60|Átti heitan pott|pott,laug,snorral,bað|Hún heitir Snorralaug og er í Reykholti. Hún er meðal elstu mannvirkja landsins og vatn var leitt í hana úr hver.
60|Faldi sig í kjallara þegar hann var drepinn|kjallar,faldi|Um sjötíu menn komu að Reykholti um nótt í september 1241. Fimm þeirra fóru niður í kjallarann til hans.
60|Er talinn hafa skrifað Egils sögu|egil|Stíllinn þykir líkur Heimskringlu og Snorri bjó sjálfur á Borg. Hann var auk þess kominn af Agli.
60|Giftist til fjár|gift,herdis,hallv,rik,auð|Herdís, fyrri kona hans, færði honum Borg á Mýrum. Seinna bjó hann með Hallveigu Ormsdóttur, sem var talin ríkasta kona landsins.
60|Skrifaði Ólafs sögu helga|olafs|Hún er til sem sérstök saga og er líka kjarninn í Heimskringlu. Ólafur féll á Stiklarstöðum 1030.
60|Var drepinn 1241|1241,drep,myrt,vegin|Það var aðfaranótt 23. september. Tuttugu árum síðar gengu Íslendingar Noregskonungi á hönd.
30|Síðustu orð hans voru: eigi skal höggva|eigi,hoggva,siðustu orð|Símon knútur skipaði Árna beiska að höggva hann. Snorri endurtók orðin tvisvar, segir í Sturlungu.
30|Skrifaði Heimskringlu|heimsk,noregsk,konungas|Hún segir sögu Noregskonunga frá Óðni til 1177. Bókin átti stóran þátt í þjóðarvitund Norðmanna á 19. öld.
30|Skrifaði Snorra-Eddu|edda,eddu,goðaf,norræn goð|Hún var kennslubók fyrir ung skáld. Án hennar vissum við miklu minna um norrænu goðin.
30|Bjó í Reykholti|reykh|Hann flutti þangað 1206 og lét reisa virki um bæinn. Þar er nú rannsóknarsetrið Snorrastofa.
30|Var uppi á Sturlungaöld|sturlun|Öldin er kennd við ættina hans. Þá börðust fáeinar ættir um völdin í landinu.
10|Var rithöfundur og sagnaritari|rith,skrif,sagna,skald,bok|Hann er líklega þekktasti Íslendingur miðalda. Bækurnar hans hafa verið þýddar á fjölda tungumála.
10|Var höfðingi|hofðing,goð,vald,stjornm|Hann átti goðorð víða um landið. Hann er sagður hafa komið á þing með hundruð manna.` },
{ n: "Jónas Hallgrímsson", h: "https://en.wikipedia.org/wiki/J%C3%B3nas_Hallgr%C3%ADmsson", l: `100|Átti þátt í að kenna Íslendingum að synda|synda,sund|Hann og félagar hans í Fjölni þýddu sundreglur eftir Danann Nachtegall 1836. Fáir Íslendingar voru þá syndir.
100|Eina samtímamyndin af honum var teiknuð eftir að hann dó|teikn,mynd,portr,danarb|Vinur hans, Helgi Sigurðsson, teiknaði hann á líkbörunum. Aðrar myndir af honum byggja á henni.
100|Kemur fyrir í skáldsögu eftir Milan Kundera|kunder|Bókin heitir Fáfræðin og fjallar um að snúa heim. Þar er sagt frá beinaflutningunum.
85|Giftist aldrei|gift,kvænt,einhleyp,ogift,okvænt|Hann er sagður hafa beðið Christiane Knudsen í Reykjavík en fengið nei. Hann átti engin börn svo vitað sé.
85|Maður sem taldi sig ná sambandi við hann að handan lét flytja beinin heim|miðil,handan,sigurjon,alaf,hugsana,framlið|Það var Sigurjón á Álafossi, glímukappi og iðnrekandi. Hann sagði Jónas vilja hvíla í Öxnadal.
85|Beinin voru flutt norður í Öxnadal en enginn vildi jarða þau|bein,grafinn upp,oxnadal+bein,jarð|Ríkið vildi hafa þau á Þingvöllum en Sigurjón ók með kistuna norður 1946. Prestar neituðu að jarðsyngja og kistan fór aftur suður.
85|Orti fyrstu íslensku sonnettuna|sonnet,sonett|Hún er Ég bið að heilsa. Formið er ítalskt og hefur fjórtán línur.
85|Skrifaði fyrstu íslensku smásöguna|smasog,grasaf|Hún heitir Grasaferð og segir frá tveimur krökkum sem fara til fjalla. Hún birtist í Fjölni eftir dauða hans.
85|Pabbi hans drukknaði þegar hann var barn|drukkn,pabbi,faðir,hraunsv|Hann drukknaði í Hraunsvatni við silungsveiði árið 1816. Jónas var þá átta ára.
85|Rannsakaði jarðfræði og eldfjöll Íslands|jarðfr,eldfj,rannsak,geysi|Hann ferðaðist um landið í nokkur sumur um 1840. Hann vann að lýsingu á Íslandi sem hann náði ekki að klára.
60|Óvíst er að réttu beinin séu á Þingvöllum|rettu bein,ovist,bakar,rong bein,rangur|Fleiri höfðu verið grafnir í sömu gröf í Kaupmannahöfn. Gárungar segja að þar hvíli danskur bakari.
60|Er á tíu þúsund króna seðlinum|seðl,seðil,10 000,tiu þus,pening,10000|Seðillinn kom út 2013 og þar er líka lóa. Hann er verðmætasti seðill landsins.
60|Stytta af honum er í Hljómskálagarðinum|stytt,hljomsk|Hún er eftir Einar Jónsson og var afhjúpuð 1907, á aldarafmælinu. Hún stóð fyrst annars staðar í miðbænum.
60|Dó eftir að hafa dottið í stiga|stiga,datt,dottið,fotbr,fullur,drukkinn,olvað|Hann fótbrotnaði á leið upp til sín í Kaupmannahöfn í maí 1845. Hann las í bók um nóttina og vildi ekki vekja neinn, en dó nokkrum dögum síðar.
60|Bjó til fjölda íslenskra orða|nyyrð,orð,reikist,morgæs,aðdrattar,sporb,ljosvak,stjornuf|Hann er til dæmis sagður höfundur orðanna reikistjarna, sporbaugur og mörgæs. Mörg þeirra komu fram þegar hann þýddi bók um stjörnufræði.
60|Orti Ferðalok til stúlku sem hann reið með yfir heiðar|þora,þoru,galtar,stulk,kærast|Hún hét Þóra Gunnarsdóttir og var prestsdóttir. Sagan segir að hann hafi greitt henni lokka við Galtará.
60|Rakkaði niður rímur|rimur,rima,breiðfj,ritdom|Hann skrifaði harðan dóm um rímur Sigurðar Breiðfjörð í Fjölni 1837. Margir reiddust, enda voru rímur vinsælasta skemmtun landsins.
60|Bjó í Kaupmannahöfn|kaupm,danm,danmork|Hann fór þangað í nám 1832, fyrst í lögfræði. Hann lærði svo náttúruvísindi.
60|Var náttúrufræðingur|natturuf,visind|Hann skrifaði meðal annars um fugla, fiska og jarðeldasögu. Hann fékk styrk til rannsókna frá danska ríkinu.
30|Dagur íslenskrar tungu er á afmælisdegi hans|dagur isl,16 nov,tungu,afmæl|Hann er 16. nóvember og hefur verið haldinn síðan 1996. Þá eru veitt verðlaun sem kennd eru við hann.
30|Gaf út tímaritið Fjölni|fjoln,timarit|Hann stofnaði það með Konráði Gíslasyni, Brynjólfi Péturssyni og Tómasi Sæmundssyni. Fyrsta heftið kom út 1835.
30|Orti Ég bið að heilsa|bið að heils,nu andar|Hann orti hana í Danmörku og sendi vorboðann, þröstinn, heim. Ingi T. Lárusson samdi lagið sem flestir þekkja.
30|Orti Ísland, farsælda frón|farsæl,fron,island|Kvæðið birtist fremst í fyrsta hefti Fjölnis. Hann bar þar saman gullöldina og eigin samtíma.
30|Orti Gunnarshólma|gunnarsh,gunnar|Kvæðið er um þá ákvörðun Gunnars á Hlíðarenda að snúa aftur heim. Tómas Sæmundsson hvatti hann til að yrkja það.
30|Var frá Öxnadal|oxnad,hraun|Hann fæddist á Hrauni 1807 og ólst að mestu upp á Steinsstöðum. Hraundrangi gnæfir yfir bænum.
10|Var skáld|skald,ljoð,orti,kvæð|Hann er oft kallaður listaskáldið góða. Hann varð aðeins 37 ára.
10|Var Íslendingur á 19. öld|isl,19 old|Hann var einn fremsti fulltrúi rómantísku stefnunnar. Hann vildi vekja þjóðina og hreinsa tungumálið.` },
{ n: "Jón Sigurðsson", h: "https://en.wikipedia.org/wiki/J%C3%B3n_Sigur%C3%B0sson", l: `100|Varð óvinsæll út af kláða í sauðfé|klað,sauðfe,kind|Hann vildi lækna fjárkláðann með böðum en margir bændur vildu skera féð niður. Hann var sendur til landsins 1859 til að stýra lækningum.
100|Breskur auðmaður borgaði honum fyrir Íslandssögu sem hann skrifaði aldrei|powell,auðm,enskur,bresk,islandss,velsk|Hann hét George Powell og var mikill Íslandsvinur. Bókasafn Jóns var sett að veði fyrir greiðslunni. Alþingi keypti safnið 1878.
100|Er talinn hafa fengið sárasótt|sarasott,syfil,kynsj|Hann lá lengi veikur veturinn 1840. Sagnfræðinga greinir á um hversu örugg heimildin er.
85|Kona hans dó níu dögum á eftir honum|niu dog,9 dog,dogum a eft|Hann dó 7. desember 1879 og hún þann 16. Þau voru flutt heim og jarðsett saman í Reykjavík vorið eftir.
85|Lauk aldrei háskólaprófi|prof,lauk,haskol,menntun,utskrif/skola,nam+klar,hætt,lauk|Hann lærði málfræði og sögu í Kaupmannahöfn í mörg ár. Hann vann þess í stað við handrit og útgáfur.
85|Giftist frænku sinni|frænk,systkinab,skyld|Ingibjörg Einarsdóttir var bróðurdóttir föður hans, svo þau voru systkinabörn. Hún var um sjö árum eldri en hann.
85|Vann við íslensk handrit|handr,arnas,fornr,skjala|Hann starfaði hjá Árnasafni og gaf út fornrit og skjöl. Þannig safnaði hann líka rökum fyrir kröfum Íslendinga.
85|Lét unnustu sína bíða í tólf ár|tolf ar,12 ar,beið,biða,festar|Hann fór til Kaupmannahafnar 1833 en Ingibjörg sat eftir í Reykjavík. Þau giftust ekki fyrr en 1845.
60|Háskóli Íslands var stofnaður á aldarafmæli hans|haskoli isl,1911,aldaraf|Það var 17. júní 1911. Skólinn var fyrst til húsa í Alþingishúsinu.
60|Var þingmaður Ísfirðinga|þingm,alþing,isfirð,isaf|Hann var kosinn þegar Alþingi var endurreist og sat fyrst 1845. Hann bjó samt alltaf í Danmörku.
60|Gaf út Ný félagsrit|felagsr,timarit|Ritið kom út 1841–1873 og var helsti vettvangur sjálfstæðisbaráttunnar. Hann skrifaði mikið af því sjálfur.
60|Húsið hans í Kaupmannahöfn er safn|jonsh,safn,hus|Það heitir Jónshús og er við Øster Voldgade. Carl Sæmundsen kaupmaður gaf Alþingi það 1966.
60|Er á fimm hundruð króna seðlinum|seðl,seðil,500,fimm hundr,pening|Á bakhliðinni er Menntaskólinn í Reykjavík, þar sem Alþingi kom fyrst saman eftir endurreisnina. Seðillinn kom út 1981.
60|Var skrifari biskups|biskup,skrifar|Það var hjá Steingrími Jónssyni í Laugarnesi 1830–1833. Þar fékk hann aðgang að stóru safni handrita.
60|Vildi frjálsa verslun|versl|Hann skrifaði mikið um hana í Ný félagsrit. Verslunin var loks gefin öllum þjóðum frjáls 1855.
60|Er frá Hrafnseyri við Arnarfjörð|hrafns,arnarf,vestf|Faðir hans var þar prestur. Á staðnum er safn um hann.
30|Var aldrei forseti landsins|aldrei fors,ekki fors,bokmenntaf|Viðurnefnið fékk hann sem forseti Hafnardeildar Hins íslenska bókmenntafélags. Hann var líka oft forseti Alþingis.
30|Var kallaður óskabarn Íslands|oskab,sverð,skjold,somi|Á silfurskildi á kistu hans stóð: Óskabarn Íslands, sómi þess, sverð og skjöldur. Skjöldurinn var frá Íslendingum.
30|Bjó lengst af í Kaupmannahöfn|kaupm,danm|Þau Ingibjörg héldu þar opið hús fyrir Íslendinga. Hann bjó þar í 46 ár.
30|Er tengdur orðunum „Vér mótmælum allir“|motmæl,ver mot,þjoðfund,trampe|Það var á Þjóðfundinum 1851 þegar Trampe greifi sleit fundi. Jón mótmælti fyrst og þingmenn tóku undir með þessum orðum.
30|Þjóðhátíðardagurinn er á afmælisdegi hans|17,þjoðhat,afmæl,juni|Hann fæddist 17. júní 1811. Þess vegna var lýðveldið stofnað þann dag 1944.
30|Stytta af honum er á Austurvelli|austurv,stytt|Hún er eftir Einar Jónsson og snýr að Alþingishúsinu. Hún stóð fyrst við Stjórnarráðið en var flutt 1931.
30|Er kallaður forseti|forset|Heiti hans er oft Jón forseti í daglegu tali. Fyrsti togarinn sem Íslendingar létu smíða hét líka Jón forseti.
10|Leiddi sjálfstæðisbaráttuna|sjalfst,barattu,frels,hetj,stjornm|Hann barðist með rökum og skrifum en ekki vopnum. Íslendingar fengu stjórnarskrá 1874 en hann var ekki boðinn á hátíðina.
10|Var Íslendingur á 19. öld|isl,19 old|Hann var líka einn fremsti fræðimaður landsins. Hann varð 68 ára.` },
{ n: "Halldór Laxness", h: "https://en.wikipedia.org/wiki/Halld%C3%B3r_Laxness", l: `100|Vegabréfið var tekið af honum í Bandaríkjunum|vegabr,passi,kærð+banda,handtek,passann|Hann hafði skrifað gagnrýna grein um Bandaríkin í blað í Kanada 1929. Rithöfundurinn Upton Sinclair hjálpaði honum úr vandanum.
100|Missti styrk frá Alþingi út af ljóði|styrk,unglingur,unglingurinn i|Únglíngurinn í skóginum birtist í Eimreiðinni 1925 og þótti óskiljanlegur. Þetta er oft talið fyrsta súrrealíska ljóðið á íslensku.
85|Var ákærður fyrir að gefa út Íslendingasögu með nútímastafsetningu|hrafnk,laxdæl,akærð,nutimast,islendingas|Hrafnkatla kom út 1942, stuttu eftir að Alþingi hafði bannað slíkt án leyfis. Hæstiréttur sýknaði útgefendurna því lögin brutu gegn prentfrelsi.
85|Reyndi fyrir sér í Hollywood|hollyw,kvikmyndah,handrit|Hann bjó í Bandaríkjunum 1927–1929 og skrifaði þar drög að kvikmyndahandritum. Úr einu þeirra varð sagan um Sölku Völku.
85|Sjálfstætt fólk seldist í hundruðum þúsunda í Bandaríkjunum|450,metsol,seld,seldist|Bókin var valin í stóran bókaklúbb 1946 og fór í yfir 450.000 eintökum. Eftir það kom lítið út eftir hann þar vestra í hálfa öld.
85|Þýddi Hemingway|heming,þydd,vopnin|Vopnin kvödd kom út 1941 og sumum þótti málfarið of djarft. Hann þýddi líka Birtíng eftir Voltaire.
85|Gaf út fyrstu bókina 17 ára|17,barn natt,fyrstu bok,ungur|Hún heitir Barn náttúrunnar og kom út 1919. Hann kostaði útgáfuna sjálfur.
60|Varð 95 ára|95,gamall|Hann fæddist 1902 og dó 1998. Hann hafði þá verið með alzheimer í nokkur ár.
60|Dóttir hans er kvikmyndaleikstjóri|dott,guðny,ungfruin|Guðný Halldórsdóttir gerði meðal annars Ungfrúna góðu og húsið og Kristnihald undir Jökli. Báðar eru eftir sögum hans.
60|Bjó í klaustri|klaust,munk,luxem,clerv|Hann fór í klaustur í Clervaux í Lúxemborg 1922, tvítugur að aldri. Hann velti fyrir sér að gerast munkur.
60|Lofaði Sovétríki Stalíns|stalin,sovet,russl,kommun,gersk|Hann var við sýndarréttarhöld í Moskvu 1938 og skrifaði Gerska æfintýrið. Hann gerði upp við þá trú sína í Skáldatíma 1963.
60|Gerðist kaþólskur|kaþol,skirð|Hann var skírður í janúar 1923. Vefarinn mikli frá Kasmír fjallar um baráttu af því tagi.
60|Tók sér nafnið Kiljan|kiljan,guðjons,nafn|Hann hét Halldór Guðjónsson. Kiljan er írskur dýrlingur og Laxnes er bærinn þar sem hann ólst upp.
60|Átti Jagúar|jagu,jagur,bil|Bíllinn er hvítur, frá 1968, og stendur enn við Gljúfrastein. Hann ók honum þó sjaldnast hratt.
60|Skrifaði Atómstöðina um hersetuna|atom,herst,keflav|Hún kom út 1948, tveimur árum eftir Keflavíkursamninginn. Aðalpersónan er norðanstúlkan Ugla.
60|Skrifaði Kristnihald undir Jökli|kristnih,jokl|Sagan kom út 1968. Umboðsmaður biskups er sendur vestur því presturinn er hættur að messa.
60|Skrifaði Gerplu|gerpl|Hún kom út 1952 og er skopstæling á fornsögum. Hún byggir á Fóstbræðrasögu og er skrifuð á fornlegu máli.
60|Skrifaði Heimsljós|heimslj,ljosvik|Hún fjallar um alþýðuskáldið Ólaf Kárason Ljósvíking. Fyrirmyndin var Magnús Hj. Magnússon.
60|Ólst upp í Mosfellssveit|mosf,laxnes|Fjölskyldan flutti þangað þegar hann var þriggja ára. Hann fæddist á Laugavegi í Reykjavík.
30|Notaði sína eigin stafsetningu|stafset,einsog,ung|Hann skrifaði til dæmis einsog í einu orði og lángur með á. Margir kennarar voru lítt hrifnir.
30|Bjó á Gljúfrasteini|gljuf|Húsið var byggt 1945 og er nú safn. Þar er sundlaug í garðinum.
30|Skrifaði Sjálfstætt fólk|sjalfst,bjart,sumarh|Hún kom út í tveimur hlutum 1934–1935. Bjartur í Sumarhúsum vill frekar tapa öllu en skulda öðrum.
30|Skrifaði Sölku Völku|salk,solk|Hún gerist í sjávarþorpi þar sem verkalýðsbarátta er að hefjast. Hún kom út 1931–1932.
30|Skrifaði Íslandsklukkuna|islandskl,hreggv,snæfr,klukk|Aðalpersónurnar eru Jón Hreggviðsson, Snæfríður Íslandssól og Arnas Arnæus. Hún kom út í þremur hlutum 1943–1946.
10|Fékk Nóbelsverðlaunin í bókmenntum|nobel|Það var 1955 og hann er eini Íslendingurinn sem hefur fengið þau. Hann tók við þeim úr hendi Svíakonungs.
10|Var rithöfundur|rith,skrif,skald,bok,hofund|Hann skrifaði yfir fimmtíu bækur af öllu tagi. Þær hafa verið þýddar á meira en fjörutíu tungumál.` },
{ n: "Vigdís Finnbogadóttir", h: "https://en.wikipedia.org/wiki/Vigd%C3%ADs_Finnbogad%C3%B3ttir", l: `100|Mótmælti bandarísku herstöðinni|herst,herinn,motmælt,keflavikurg,nato|Hún tók þátt í mótmælum áður en hún bauð sig fram. Þetta var notað gegn henni í kosningabaráttunni 1980.
100|Átti þátt í að stofna fyrsta tilraunaleikhús landsins|tilraunal,grima,grimu,leikhop/stofn+leikh,leikf|Leikhópurinn Gríma var stofnaður um 1962 og sýndi í Tjarnarbíói. Þar voru leikin ný verk eftir höfunda á borð við Sartre og Ionesco.
100|Mamma hennar stýrði félagi hjúkrunarkvenna í 36 ár|hjukrun,sigriður eir/mamm,moðir,moður+hjukr,felag|Hún hét Sigríður Eiríksdóttir og var formaður Félags íslenskra hjúkrunarkvenna 1924–1960.
100|Foreldrar hennar voru meðal stofnenda Krabbameinsfélagsins|krabbameinsf/foreldr+krabb,stofn|Félagið var stofnað 1949. Vigdís varð sjálf verndari þess árið 1986.
100|Pabbi hennar var hafnarverkfræðingur|verkfr,finnbogi/pabb,faðir,foður+hafn,verkf,profes|Hann hét Finnbogi Rútur Þorvaldsson og varð síðar prófessor í verkfræði við Háskóla Íslands.
85|Tafði undirskrift laga á kvennafrídegi|undirskr,flugfr,flugfreyjuv,verkfall,skrifa undir/kvennafr+undir,frest,tafð,log|Lögin bönnuðu verkfall flugfreyja og bárust henni 24. október 1985, á tíu ára afmæli kvennafrídagsins. Hún neitaði að skrifa undir strax og ráðherra hótaði að segja af sér. Þegar leið á daginn staðfesti hún þau.
85|Kom á fót námskeiði fyrir leiðsögumenn|namskeið,leiðsogun/þjalf,kennd,menntað,skola+leiðsog|Námið hófst 1960. Hún skipulagði líka ferðir á sögustaði og söguslóðir Íslendingasagna.
85|Var í sveit í Gnúpverjahreppi á sumrin|sveit,gnupv,geldingah|Hún ólst upp í Reykjavík en var á sumrin í Eystra-Geldingaholti í Árnessýslu.
85|Var blaðafulltrúi Þjóðleikhússins|blaðaf,þjoðleikh|Hún sinnti því 1954–1957 og aftur 1961–1964, löngu áður en hún varð leikhússtjóri í Iðnó.
85|Lærði leikhúsfræði í Kaupmannahöfn|leikhusfr,leiklistars,kaupmannah,danm|Hún hóf námið þar 1957. Áður hafði hún lært í Grenoble og París.
60|Vann með aðeins um þriðjungi atkvæða|þriðjung,33,34,naum,atkvæð|Hún fékk 33,6% og Guðlaugur Þorvaldsson rúm 32%. Í framboði voru líka Albert Guðmundsson og Pétur Thorsteinsson.
60|Fékk yfir 90% atkvæða þegar sitjandi forseti fékk fyrst mótframboð|90,92,motframb,sigrun|Sigrún Þorsteinsdóttir bauð sig fram gegn henni 1988. Vigdís fékk 92,7%.
60|Kvennafrídagurinn 1975 ruddi brautina|1975,kvennab,kvennafr,rauðsok,braut|Þá lögðu um 90% íslenskra kvenna niður störf. Vigdís hefur sjálf sagt að án hans hefði hún ekki orðið forseti.
60|Gróðursetti alltaf þrjú tré í einu|þrju tre,3 tre/gróðurs,plant+þrj,3|Eitt var fyrir stúlkur, annað fyrir drengi og það þriðja fyrir ófædd börn. Þetta gerði hún þegar hún heimsótti byggðir landsins.
60|Var fyrst einhleypra kvenna á Íslandi til að ættleiða barn|ættleid,ættleið,einhleyp,einstæð|Það var 1972 og dóttirin heitir Ástríður. Hún var einstæð móðir þegar hún varð forseti.
60|Kenndi frönsku í sjónvarpinu|sjonvarp|Þættirnir voru á RÚV í byrjun áttunda áratugarins. Þjóðin þekkti því andlitið þegar hún bauð sig fram.
60|Var spurð hvort það háði henni að vera með eitt brjóst|brjost|Þetta var í kosningabaráttunni 1980, en hún hafði farið í brjóstnám vegna krabbameins. Svarið hennar varð fleygt og hefur verið prentað á boli.
60|Lærði í Frakklandi|frakkl,sorb,paris,gren|Hún var í Grenoble og við Sorbonne í París 1949–1953. Hún lærði franskar bókmenntir og leiklist.
60|Er velgjörðasendiherra tungumála|unesco,tungum,sendih|UNESCO útnefndi hana 1998. Hún hefur barist fyrir því að lítil tungumál lifi.
60|Var leiðsögumaður|leiðsog,ferðam,guide|Hún fór með erlenda ferðamenn um landið á sumrin. Hún sá líka um þjálfun annarra leiðsögumanna.
60|Var fráskilin|skilin,fraskil,skild|Hún giftist lækninum Ragnari Arinbjarnar 1954 en þau skildu. Sumum þótti óhugsandi að forseti hefði engan maka.
60|Var í embætti þegar Reagan og Gorbatsjov hittust|reagan,regan,gorb,hofði,hofða,leiðtogaf|Fundurinn var í Höfða í október 1986. Hún tók á móti þeim báðum.
30|Var leikhússtjóri|leikh,iðno|Hún stýrði Leikfélagi Reykjavíkur í Iðnó 1972–1980. Þar voru sett upp mörg ný íslensk verk.
30|Gerð var sjónvarpsþáttaröð um hana|þætt,þatt,seri,nina dogg,sjonvarpsþ|Þættirnir Vigdís voru sýndir á RÚV í byrjun árs 2025. Nína Dögg Filippusdóttir og Elín Hall léku hana.
30|Hvatti til skógræktar|skog,tre,trja,gróðurs,plant|Hún gerði landgræðslu að einu helsta máli sínu. Vigdísarlundir eru víða um land.
30|Kenndi frönsku|fronsk,kennar|Hún kenndi meðal annars í MR og MH. Hún kenndi líka franska leiklist við Háskóla Íslands.
30|Hús við Háskólann er kennt við hana|verold,hus vig,stofnun,haskol|Það heitir Veröld og var opnað 2017. Þar er stofnun í erlendum tungumálum sem ber nafn hennar.
30|Var forseti í 16 ár|16,sextan,lengi|Hún sat fjögur kjörtímabil, 1980–1996. Engin kona hefur verið lýðræðislega kjörinn þjóðhöfðingi svo lengi.
30|Ólafur Ragnar tók við af henni|olaf,grimss|Það var 1. ágúst 1996. Kristján Eldjárn var forseti á undan henni.
30|Var kosin 1980|1980,kosin,kjorin|Kosið var 29. júní og hún tók við 1. ágúst. Hún veifaði til fólksins af svölunum í prjónuðum kjól.
10|Bjó á Bessastöðum|bessa|Forsetar hafa haft þar aðsetur frá Sveini Björnssyni. Miklar viðgerðir hófust á staðnum á hennar tíma.
10|Var forseti Íslands|forset|Hún var fjórði forseti lýðveldisins. Hún er fædd í Reykjavík 15. apríl 1930.
10|Var fyrst kvenna kjörin forseti í lýðræðislegum kosningum|fyrst,kona,kven,heimi|Kjörið vakti athygli um allan heim. Áður hafði kona verið forseti í Argentínu en ekki verið kosin.` },
{ n: "Jón Páll Sigmarsson", h: "https://en.wikipedia.org/wiki/J%C3%B3n_P%C3%A1ll_Sigmarsson", l: `100|Vann mót við kastala í Skotlandi þar sem þrír bestu áttust við|kastal,skotl,huntly,pure|Það var við Huntly-kastala 1987 og hét Pure Strength. Hann sigraði þá Bill Kazmaier og Geoff Capes og vann átta greinar af tíu.
100|Dansaði með 186 kílóa stein í fanginu|dans,stein,husaf,hellu|Það var Húsafellshellan í keppninni um sterkasta mann Íslands. Hann var þekktur fyrir að skemmta áhorfendum á meðan hann keppti.
100|Fór á selveiðar sem strákur|sel,skaleyj,breiðafj,sveit|Hann var á sumrin í sveit í Skáleyjum á Breiðafirði. Hann fæddist í Hafnarfirði og bjó um tíma í Stykkishólmi.
85|Tapaði fyrir Capes með minnsta mun|tapað,1983,1985,annað sæti,silfur|Hann varð annar bæði 1983 og 1985 og munaði einu og hálfu stigi í bæði skiptin. Capes var breskur lögreglumaður og kúluvarpari.
85|Sagði að ekki tæki því að lifa ef maður gæti ekki tekið réttstöðulyftu|lifa,tæki,no reason,reason|Þetta hrópaði hann á ensku á móti í Skotlandi 1987, í miðri lyftu. Setningin er enn vinsæl í lyftingasölum.
85|Var Íslandsmeistari í vaxtarrækt|vaxtar,bodyb,fitness|Hann keppti í þyngsta flokki samhliða kraftlyftingunum. Hann þótti óvenju vel skorinn af kraftamanni.
85|Æfði í Jakabóli|jakab|Það var frægur og hrár æfingasalur í Laugardal. Hann byrjaði þar 1978.
85|Rak líkamsræktarstöð|gym,likamsr,æfingast|Hún hét Gym 80. Þar dó hann á æfingu.
60|Setti Evrópumet í réttstöðulyftu|evropum,met,370,heimsm|Hann bætti metið nokkrum sinnum og fór hæst í 370 kíló í desember 1984.
60|Heimildamynd var gerð um hann|heimildam,kvikm,mynd|Hún kom út 2006 og heitir eftir frægasta slagorði hans. Hún var ein mest sótta íslenska heimildamyndin í bíó.
60|Var sterkasti maður Íslands fimm sinnum|fimm,5 sinn,sterkasti maður isl|Það var á árunum 1985–1992. Hann keppti líka á Hálandaleikum í Skotlandi.
60|Er í frægðarhöll aflraunamanna|frægðarh,hall of|Hann var tekinn inn 2012. Félagi hans, Hjalti Úrsus Árnason, hélt mót í minningu hans.
60|Varð fyrstur til að vinna fjórum sinnum|fjorum,4 sinn,fyrstur|Hann vann 1984, 1986, 1988 og 1990. Magnús Ver Magnússon jafnaði metið síðar.
60|Varð aðeins 32 ára|32,ungur,do ung|Hann fæddist 28. apríl 1960 og dó í janúar 1993. Hann hafði þá unnið titilinn síðast rúmum tveimur árum áður.
60|Var íþróttamaður ársins|iþrottam,1981|Hann hlaut titilinn 1981 fyrir kraftlyftingar. Þá var hann aðeins 21 árs.
60|Geoff Capes var helsti keppinautur hans|cape,geoff,keppin|Þeir skiptust á að vinna á árunum 1983–1986. Þeir voru samt góðir vinir utan keppni.
60|Magnús Ver tók við keflinu|magnus,ver|Hann vann titilinn 1991, 1994, 1995 og 1996. Báðir unnu því fjórum sinnum.
60|Hafþór Júlíus kom síðar í hans stað|hafþor,fjallið,julius|Hann vann titilinn Sterkasti maður heims 2018. Hann er með húðflúr af Jóni Páli á kálfanum.
60|Keppti í kraftlyftingum|kraftl,lyfting,rettst,bekkp|Greinarnar eru hnébeygja, bekkpressa og réttstöðulyfta. Hann byrjaði að lyfta 1976.
30|Öskraði að hann væri ekki eskimói heldur víkingur|eskim,i am a vik,not an|Áhorfandi kallaði hann eskimóa í keppninni 1985. Hann svaraði fullum hálsi og lyfti svo 495 kílóa kerru.
30|Dó við lyftingar|lyft+do,dauð,dain/do i,dainn,do við,let lif/do+rækt|Hann var að taka réttstöðulyftu í æfingasal sínum 16. janúar 1993. Ósæðin brast en hann var með meðfæddan hjartagalla.
30|Sagði: ekkert mál fyrir Jón Pál|ekkert mal|Hann kallaði þetta oft þegar hann lyfti. Krakkar um allt land hermdu eftir honum.
30|Var ljóshærður og kallaður víkingurinn|ljosh,viking,harið|Hann kom gjarnan fram í hlutverki víkings. Hann var 24 ára þegar hann vann fyrst, yngstur allra sigurvegara.
30|Var uppi á níunda áratugnum|80,niund,1984|Hann var einn þekktasti Íslendingur heims á þeim tíma. Keppnin var sýnd í sjónvarpi í mörgum löndum.
10|Var sterkasti maður heims|sterk|Hann vann keppnina í fyrsta sinn 1984. Þar er meðal annars dregið, borið og lyft steinum.
10|Var kraftajötunn|krafta,aflraun,jotun,voðv,vöðv|Hann var 193 sentimetrar á hæð. Hann lagði grunninn að vinsældum aflrauna á Íslandi.` },
{ n: "Kolkrabbi", h: "https://en.wikipedia.org/wiki/Octopus", l: `100|Kýlir fiska sem veiða með honum|kyl,kyli,lem,lamdi,slær,boxa|Kolkrabbar veiða stundum með fiskum og nota höggin til að halda hópnum á tánum. Þetta hefur náðst á myndband.
100|Getur gengið á tveimur örmum|gengur,labbar,gengið,labbað,tveimur,uppretti|Vísindamenn lýstu þessu árið 2005 hjá tveimur tegundum. Hinir armarnir eru þá notaðir sem dulargervi.
85|Einn strauk úr sædýrasafni gegnum niðurfall|struk,strauk,sleppa,slapp,flott,flyr,inky,niðurf,safni|Hann hét Inky og hvarf úr safni á Nýja-Sjálandi árið 2016. Slóðin lá að röri sem endaði í sjónum.
85|Armarnir geta spannað tæpa fimm metra|metr,risa,risast,stærst,kilo|Það á við risakolkrabbann í Kyrrahafi. Þyngsti sem hefur verið vigtaður lifandi var 71 kíló.
85|Safnar kókosskeljum og býr til skýli úr þeim|kokos,skel|Ein tegund ber skeljarnar með sér undir sér og leggst inn í þær þegar hætta steðjar að.
85|Armur sem dettur af heldur áfram að hreyfast|afskor,laus/arm+dett,skor,hreyf|Armarnir hafa sitt eigið taugakerfi og bregðast við snertingu án þess að heilinn komi þar nærri.
85|Flestar taugafrumurnar eru í örmunum|taug,heil+arm,fot,fæt/niu heil,niu heila|Þær eru yfir 500 milljónir, svipað og í hundi. Um tveir þriðju eru í örmunum en ekki í hausnum.
85|Kemst í gegnum gat sem er varla stærra en hundraðkall|gat,rifu,þrong,smyg,troð,gegnum|Um tveir og hálfur sentimetri dugar mörgum tegundum, því engin bein eru fyrir.
85|Móðirin sveltir sig á meðan hún gætir eggjanna|svelt,moðir,mamm,egg|Hún étur ekkert á meðan hún ver eggin og deyr þegar þau hafa klakist út.
85|Karlinn er með einn arm sem er ætlaður til mökunar|mok,makast,mak,kynf,typp,sæði|Sá armur flytur sæðið yfir til kerlingarinnar. Oftast er það þriðji armurinn hægra megin.
85|Er litblindur|litbl,ser ekki lit|Venjulegi kolkrabbinn greinir ekki liti en nær samt að falla inn í umhverfið. Húðin skynjar líklega ljós.
85|Karlinn deyr fljótlega eftir mökun|karl+dey,deyr,deyr eftir|Hann hrörnar hratt þegar hann hefur makast. Kerlingin fer sömu leið þegar eggin klekjast.
60|Armarnir vaxa aftur|vaxa,vex,endurn|Sumar tegundir losa sig sjálfar við arm til að sleppa undan óvini.
60|Er étinn lifandi í Kóreu|lifandi,kore,kæf,etin,borðað,hrar|Rétturinn heitir san-nakji. Sogskálarnar geta fest í hálsinum og fólk hefur kafnað á honum.
60|Er eitraður|eitr|Allar tegundir eru með eitur, en aðeins blákolkrabbinn svokallaði er hættulegur mönnum.
60|Lifir stutt|lifir stutt,skamml,ævi,ara gam,stutt+lif|Sumar tegundir verða ekki nema hálfs árs og fáar verða eldri en fjögurra ára.
60|Íslensk valdaklíka í viðskiptum var kennd við hann|klika,viðsk,fyrirt,eimsk,veldi,auðm|Eimskip, Sjóvá og fleiri fyrirtæki voru kölluð Kolkrabbinn á síðustu öld. Þá var líka talað um Smokkfiskinn.
60|Er með þrjú hjörtu|hjort,hjart|Eitt dælir blóði um líkamann og hin tvö um tálknin.
60|Er með blátt blóð|bloð|Það er kopar í blóðinu í stað járns og þess vegna er það bláleitt.
60|Er með gogg|gogg,nef,bit|Hann er úr kítíni, harður og beittur, og er eini harði hluti líkamans.
60|Einn spáði fyrir um úrslit á HM í fótbolta|paul,spað,spa,hm,fotbolt|Páll kolkrabbi bjó í Þýskalandi og valdi rétt lið í öllum átta leikjunum sem hann var spurður um 2010.
60|Er fyrirmynd að sæskrímsli|skrims,krak,kraken|Krakinn í norskum þjóðsögum er oft teiknaður sem risavaxinn kolkrabbi sem dregur skip í djúpið.
60|Er skyldur sniglum|snigl,lindyr,skeldyr,smokkf|Hann er lindýr eins og sniglar og kræklingar. Nánasti ættinginn er smokkfiskurinn.
30|Skiptir um lit|lit,felul,felur|Í húðinni eru þúsundir litfrumna sem hann opnar og lokar á augabragði.
30|Er beinlaus|bein,mjuk|Líkaminn er nær eintómir vöðvar og getur því lagast að nánast hvaða lögun sem er.
30|Er mjög gáfaður|gafa,gafu,klar,greind,snjall,kruk,þraut|Hann getur leyst þrautir og leikið sér að hlutum. Hann er oft talinn greindasti hryggleysinginn.
30|Er með sogskálar|sogsk,sog|Með þeim getur hann bæði gripið og bragðað á því sem hann snertir.
10|Er með átta arma|atta,8,arm,fæt,fot,lapp|Þeir eru kallaðir armar en ekki griparmar, sem smokkfiskar hafa.
10|Sprautar bleki|blek|Blekið er dökkt og þykkt og felur hann á meðan hann forðar sér.
10|Lifir í sjónum|sjo,haf,synd|Hann finnst í öllum heimshöfum, bæði á grunnsævi og í miklu dýpi.` },
{ n: "Ísbjörn", h: "https://en.wikipedia.org/wiki/Polar_bear", l: `100|Er settur í fangelsi í kanadískum bæ|fangel,tugth,jail,churchill,lokaður inn|Í Churchill í Manitoba eru birnir sem flækjast í bæinn geymdir í sérstöku húsi þar til ísinn leggur aftur.
100|Einn bjó í Lundúnaturni|lundun,london,tower,hinrik,konung+england|Hinrik III Englandskonungur fékk hann að gjöf 1252. Björninn er sagður hafa fengið að veiða í Thames.
100|Verður stundum grænn í dýragörðum|græn,þorung|Í hlýju loftslagi vaxa þörungar inni í holum hárunum. Þá slær grænni slikju á feldinn.
85|Húnninn er bara um 600 grömm þegar hann fæðist|gromm,600,litlir,pinul,nyfæd,hunn,hunar|Hann er bleikur, blindur og á stærð við naggrís. Móðirin getur samt verið 300 kíló.
85|Sá stærsti vó um tonn|tonn,1000,1002,þyngst,stærsti sem|Hann var skotinn 1960 og mældist 1.002 kíló. Venjulegur karl er 300–800 kíló.
85|Lifrin er of eitruð til að borða|lifr,lifur,a vitam,a-vitam|Í henni safnast svo mikið A-vítamín úr selum að menn geta veikst alvarlega af einum bita.
85|Karlinn drepur stundum húna|drep+hun,ung,afkvæm/etur+hun,ung,eigin/mannæt,kannib/drep,borðar born,etur born|Hann gerir það til að komast yfir móðurina eða einfaldlega til matar.
85|Hárin eru ekki hvít heldur glær og hol|hol,glær,gegnsæ,litlaus|Þau virðast hvít af því að þau dreifa ljósinu, svipað og snjór gerir.
85|Getur synt dögum saman|synd,synt,sund|Í einni rannsókn stóð meðalsundið yfir í rúma þrjá daga og var um 154 kílómetrar.
85|Aðeins óléttar birnur leggjast í híði|hiði,dvala,vetrard,sofa,sefur|Aðrir ísbirnir eru á ferli allan veturinn. Birnan fæðir húnana inni í snjóhellinum.
60|Eignast stundum afkvæmi með skógarbirni|skogarb,grabj,grizzl,pizzl,blend,afkvæm|Blendingarnir eru sjaldgæfir en hafa fundist í náttúrunni. Þeir eru stundum kallaðir pizzly á ensku.
60|Latneska heitið þýðir sjávarbjörn|latn,maritim,sjavarbj,hafbj|Fræðiheitið er Ursus maritimus. Það fékk hann á 18. öld.
60|Hleypur á 40 kílómetra hraða|hleyp,hlaup,hraði,40 k,hratt|Það er þó bara í stuttum sprettum. Hann ofhitnar fljótt og gengur því yfirleitt rólega.
60|Er með svarta húð|huð,skinn/svart+huð|Húðin dregur í sig hita. Hún sést best á nefinu og vörunum.
60|Íslendingur gaf Danakonungi einn slíkan|auðun,danakon,gaf+konung,þatt|Auðunar þáttur vestfirska segir frá Auðuni sem keypti björninn á Grænlandi fyrir aleiguna og fór með hann til Sveins Úlfssonar.
60|Er talinn til sjávarspendýra|sjavarsp|Hann er svo háður hafinu að hann er flokkaður með selum og hvölum að því leyti.
60|Hefur auglýst Coca-Cola|coca,cola,kok,kók,auglys|Fyrsta auglýsingin með ísbirni birtist 1922. Teiknuðu birnirnir á tíunda áratugnum gerðu þá heimsfræga.
60|Knútur í Berlín varð heimsfrægur|knut,berlin|Mamma hans hafnaði honum 2006 og dýrahirðir ól hann upp. Hann drapst aðeins fjögurra ára.
60|Einn var felldur í Jökulfjörðum 2024|jokulf,2024,skotin,felld,hofðast|Eldri kona sá hann við sumarbústaðinn sinn á Höfðaströnd. Lögregla felldi hann að höfðu samráði við Umhverfisstofnun.
60|Finnur lykt langar leiðir|lykt,þef|Hann finnur sel af mjög löngu færi, jafnvel þótt selurinn sé undir snjó.
30|Hittir aldrei mörgæsir|morgæs|Ísbirnir búa á norðurslóðum en mörgæsir á suðurhveli. Þau sjást aðeins saman í auglýsingum.
30|Er stærsta rándýrið á landi|stærst,rand,bjarnd,bjornin|Aðeins kodiakbjörninn kemst nálægt honum að stærð.
30|Étur aðallega seli|sel|Hann situr við öndunarop í ísnum og bíður. Hringanórinn er uppáhaldið.
30|Kemur stundum til Íslands með hafís|island,hafis,reka|Hundruð landtaka hafa verið skráð frá landnámi. Þeir hafa nánast alltaf verið felldir.
30|Er á undanhaldi vegna loftslagsbreytinga|utrym,loftsl,hlynun,hætt,brað|Þegar ísinn bráðnar missir hann veiðisvæðin. Um 22–31 þúsund dýr eru eftir.
30|Býr á Grænlandi|grænl,svalb,kanad,alask,russl|Hann er líka í Kanada, Alaska, Rússlandi og á Svalbarða. Hann er í skjaldarmerki Grænlands.
10|Er hvítur|hvit|Feldurinn felur hann vel í snjónum. Á sumrin verður hann oft gulleitur.
10|Býr á norðurslóðum|norð,is,kald,kuld|Hann heldur sig mest á hafísnum í kringum Norður-Íshafið.` },
{ n: "Lundi", h: "https://en.wikipedia.org/wiki/Atlantic_puffin", l: `100|Hefur sést klóra sér með priki í Grímsey|prik,spyt,verkf,klor|Þetta náðist á myndavél 2018. Annað dæmi er frá Wales og þetta voru fyrstu dæmin um að sjófugl notaði verkfæri.
100|Var talinn til fiska svo borða mætti hann á föstu|fisk+talin,fost,kaþol,kirkj,munk/fasta,föstu,fostu|Kirkjan bannaði kjöt á föstudögum. Lundinn bragðast eins og fiskur og slapp því í gegn.
100|Goggurinn glóir í útfjólubláu ljósi|glo,utfjol,uv,lys,sjalfl|Fuglafræðingur uppgötvaði þetta 2018. Líklega sjá aðrir lundar þetta þótt við gerum það ekki.
100|Hundar með sex tær voru ræktaðir til að veiða hann|hund,sex tær,lundeh|Norski lundahundurinn er með aukatær og mjög liðugan háls til að komast inn í þröngar holurnar.
100|Hljómar eins og vélsög ofan í holunni|velsog,keðjus,sog,hljom,hljoð,urr,rymj|Úti á sjó þegir hann nánast alveg. Í holunni urrar hann hins vegar hátt.
100|Unginn er með sérstakt klósett í holunni|kloset,skit,kuk,salern,drit|Hann fer í hliðargöng eða að opinu til að gera þarfir sínar svo dúnninn haldist hreinn.
85|Einn náðist með 62 fiska í goggnum|62,marga fisk,fiska i einu,morgum fisk|Það er breska metið. Venjulega ber hann um tíu síli í einu og raðar þeim þversum.
85|Getur ekki flogið hluta vetrar|ofleyg,ekki flog,getur ekki|Hann fellir allar flugfjaðrirnar í einu og situr því á sjónum í einn til tvo mánuði.
85|Hjartað er stundum borðað hrátt|hjart,hratt|Gordon Ramsay gerði það í sjónvarpsþætti sem var tekinn upp í Vestmannaeyjum og sumir áhorfendur kvörtuðu.
85|Latneska heitið þýðir litli bróðir|latn,litli br,fraterc,munk,norðr|Fræðiheitið er Fratercula arctica. Fjaðrirnar þóttu minna á munkakufl.
85|Blakar vængjunum um 400 sinnum á mínútu|blak,400,væng|Vængirnir eru stuttir og henta betur til að synda. Hann þarf því að hamast til að haldast á lofti.
85|Nær 80 kílómetra hraða|80,hraði,hratt|Hann flýgur oftast lágt yfir sjónum, um tíu metra yfir öldunum.
60|Fellir litinn af goggnum á veturna|vetur,vetr,fell,grar,dett|Skrautplöturnar losna af eftir varptímann. Þá verður goggurinn minni og grárri.
60|Verpir aðeins einu eggi|egg|Það er stórt miðað við fuglinn. Foreldrarnir skiptast á að liggja á í um sex vikur.
60|Getur kafað í heila mínútu|kaf,minut|Neðansjávar flýgur hann með vængjunum. Oftast er hann þó niðri í um hálfa mínútu.
60|Er kallaður prófastur|profast|Svarti búningurinn og virðulegt göngulagið minnir á prest. Orðið er gamalt gælunafn.
60|Brotlendir oft|lend,klaufs,klunn,brotl,skell|Hann er þungur miðað við vængina. Á sjónum hlunkast hann oft á magann.
60|Er oftast með sama makann árum saman|maka,trur,monog,par,sama kerl|Hjónin eru aðskilin á veturna en hittast aftur við sömu holu á vorin.
60|Um 60% allra lunda verpa á Íslandi|60,prosent,flestir,meirihl|Í heild eru þetta nokkrar milljónir para. Vestmannaeyjar eru stærsta byggðin.
60|Er veiddur með háfi|haf,veidd|Veiðimaðurinn situr á brúninni og sveiflar háfnum þegar fuglinn flýgur hjá.
60|Étur sandsíli|sil,etur,fisk|Þegar síli vantar misferst varpið. Það gerðist mörg ár í röð eftir 2005.
60|Er af álkuætt|alk,svartf,langv|Skyldir fuglar eru álka, langvía og teista. Geirfuglinn var líka af sömu ætt.
30|Grefur sér holu|hol,graf,gref,bur|Hann notar gogginn og klærnar. Stundum leggur hann undir sig kanínuholur.
30|Er kallaður páfagaukur hafsins|pafag,truð|Hann er líka kallaður trúður hafsins. Það er út af gogginum og göngulaginu.
30|Minjagripabúðir eru kenndar við hann|minjag,buð,turist,ferðam,puffin,lundab,bangs|Ferðamannabúðir í Reykjavík eru oft kallaðar lundabúðir. Þar er hann á bollum, böngsum og seglum.
30|Krakkar í Eyjum bjarga pysjunum|pysj,krakk,born,bjarg,lundap,kasta,henda|Ljósin í bænum rugla ungana á haustin. Krakkarnir safna þeim í kassa og sleppa þeim við sjóinn.
30|Verpir í Vestmannaeyjum|vestm,eyj|Þar er stærsta lundabyggð í heimi. Hann er líka víða í Breiðafirði, Papey og á Látrabjargi.
30|Er borðaður|borð,etin,reykt,mat,steikt,hatið,matur|Hann er oft reyktur og er ómissandi á þjóðhátíð. Kjötið er dökkt og bragðmikið.
30|Er með litríkan gogg|gogg,lit,nef,appels|Hann er rauður, gulur og blár á varptímanum.
10|Er svartur og hvítur|svart,hvit|Fæturnir eru hins vegar skærappelsínugulir á sumrin.
10|Er fugl|fugl,flyg|Hann er sjófugl og er á rúmsjó stærstan hluta ársins.` },
{ n: "Íslenski hesturinn", h: "https://en.wikipedia.org/wiki/Icelandic_horse", l: `100|Var seldur til Bretlands til að vinna í kolanámum|nam,kol,kolan|Þúsundir hesta voru fluttar út á 19. öld. Þeir voru litlir og sterkir og pössuðu því í göngin.
100|Hryssa í Danmörku varð 56 ára|56,elst,aldur,gam,langl|Hún er elsti íslenski hesturinn sem vitað er um. Algengt er að þeir verði 25–30 ára.
100|Hryssa valdi landnámsstað með því að leggjast niður|skalm,valdi,landnam+hryss,mer,lagð|Hún hét Skálm. Landnámabók segir að Sel-Þórir hafi átt að nema land þar sem hún legðist undir klyfjum.
85|Blóð úr hryssum er notað í frjósemislyf|bloð,lyf,frjosem,merabl|Hormónið er unnið úr fylfullum merum og notað í svínarækt. Blóðmerahaldið hefur verið mjög umdeilt.
85|Um 70% hestanna drápust eftir Skaftárelda|skaft,moðuh,eldgos,70,laka|Askan og flúorið eitruðu beitina 1783–1784. Stofninn var mörg ár að ná sér.
85|Kjötið er flutt út til Japans|japan,kjot+ut,flutt,borðað,etin,hrossakj|Þar þykir hrossakjöt lostæti og er meðal annars borðað hrátt.
85|Fleiri slíkir eru erlendis en hér|erlend,þyskal,utlon,fleiri|Um 100 þúsund eru í öðrum löndum og um 80 þúsund heima. Flestir erlendis eru í Þýskalandi.
85|Nær tæplega 50 kílómetra hraða á skeiði|hraði,48,50,hratt,skeið+hra|Í fljúgandi skeiði eru allir fætur á lofti í hverju skrefi.
60|Leyft var að borða hann áfram eftir kristnitöku|kristn,heiðn|Hrossakjötsát þótti heiðinn siður en Íslendingar fengu undanþágu í fyrstu, eins og Ari fróði segir frá.
60|Var grafinn með eiganda sínum|graf,kuml,heyg|Hestar finnast í fjölda kumla frá heiðnum tíma. Þeir áttu að fylgja eigandanum yfir í annan heim.
60|Er nánast laus við sjúkdóma|sjukd,veik,hraust|Einangrunin ver hann. Þess vegna má til dæmis ekki flytja inn notuð reiðtygi.
60|Var látinn slást við aðra hesta til skemmtunar|hestaat,hestav,slast,at,berj|Hestaat var vinsælt á þjóðveldisöld. Það endaði oft með slagsmálum milli eigendanna.
60|Til eru yfir hundrað orð um litina|orð,litaheiti,litir,lita,skjott,vindott|Meðal þeirra eru skjóttur, vindóttur, móálóttur og litförótt. Engir litir eru bannaðir í ræktuninni.
60|Freyfaxi er frægasti hesturinn í fornsögunum|freyf,hrafnk|Hrafnkell Freysgoði sór að drepa hvern þann sem riði honum. Smalamaðurinn Einar gerði það samt.
60|Sleipnir var með átta fætur|sleipn,atta,oðin|Óðinn reið honum milli heima. Ásbyrgi á að vera hóffar eftir hann.
60|Er borðaður|borðað,etin,kjot,bjug,matur|Folaldakjöt og hrossabjúgu fást í flestum búðum. Mörgum útlendingum þykir það undarlegt.
30|Innflutningur á hestum hefur verið bannaður í yfir þúsund ár|innflut,flytja inn,982,bann,hreinr,ekki blan|Bannið er oft rakið til Alþingis árið 982. Stofninn hefur því haldist nær óblandaður.
30|Þolir vetur úti|vetur,vetr,uti,kuld,feld,loðin,lifir uti,uti a|Hann fær þykkan tvöfaldan feld á haustin. Margir ganga úti allt árið með gjöf.
30|Kom með landnámsmönnum|landn,viking,norsk,skip|Þeir gátu aðeins tekið fáa hesta á hvert skip og völdu því þá bestu.
30|Má ekki koma aftur heim ef hann fer út|aftur,heim,snua|Þetta er gert til að verjast smiti. Landsliðsmenn þurfa því að selja hestana sína eftir mót erlendis.
30|Kann fleiri gangtegundir en önnur kyn|gangt,fimm,gang|Venjulegir hestar feta, brokka og stökkva. Sá íslenski getur líka tölt og skeiðað.
30|Er smávaxinn|smav,litil,pon,smah,lagv|Hann er oftast 132–142 sentimetrar á herðakamb. Íslendingar verða móðgaðir ef hann er kallaður smáhestur.
30|Var kallaður þarfasti þjónninn|þarfast,þjon|Hann bar fólk, hey, póst og jafnvel lík yfir landið þar til bílar og vegir komu.
30|Keppt er á Landsmóti|landsm,kepp|Fyrsta Landsmót hestamanna var á Þingvöllum 1950. Það er nú haldið annað hvert ár.
30|Er notaður í göngum og réttum|gong,rett,smal,kind|Á hverju hausti ríða bændur til fjalla og smala fénu. Laufskálarétt er frægasta stóðréttin.
10|Kann að tölta|tolt|Töltið er svo mjúkt að hægt er að ríða með fullt glas án þess að hella niður.
10|Er sterkur og þolinn|sterk,þol,duglg,dugl|Hann ber fullorðinn mann auðveldlega þótt hann sé lítill.
10|Er með mikið fax|fax,tagl|Bæði fax og tagl eru óvenju þykk og hlífa honum í vondu veðri.` },
{ n: "Fíll", h: "https://en.wikipedia.org/wiki/Elephant", l: `100|Einn var hengdur í Bandaríkjunum|hengd,mary,aftok,tekinn af lif|Mary var sirkusfíll sem drap gæslumann sinn 1916. Hún var hengd í krana í Tennessee fyrir framan þúsundir manna.
100|Sendir skilaboð í gegnum jörðina|jorð,titr,skilab,skjalft,innhlj,fot+hey|Djúpt urr og stapp berst marga kílómetra. Aðrir fílar nema titringinn með fótunum og rananum.
100|Býr til flugnaspaða úr greinum|flugnasp,spað,grein,verkf|Asíufílar stytta greinar og laga þær til svo þær henti betur til að slá frá sér flugur.
100|Er annaðhvort réttenntur eða örvtenntur|rett,orv,hægri,vinst|Hann notar aðra skögultönnina meira en hina. Hún slitnar þá og verður styttri.
100|Slítur sex settum af jöxlum á ævinni|jaxl,tenn,tonn,sex sinn|Þegar síðasta settið er slitið getur hann ekki lengur tuggið og sveltur oft í hel.
85|Er hræddur við býflugur|byfl,flugu,flugur|Bændur í Afríku hengja býflugnabú á girðingar til að halda þeim frá ökrunum.
85|Sefur bara þrjá til fjóra tíma|sef,svef,sof|Það er með því minnsta sem þekkist meðal spendýra. Hann þarf svo mikinn tíma til að éta.
85|Þekkir sjálfan sig í spegli|spegl|Fáein dýr ráða við þetta, meðal annars simpansar og höfrungar.
85|Notar ranann sem öndunarpípu á sundi|snork,ond,synd,synt,sund|Fílar eru góðir sundmenn og geta synt klukkutímum saman.
85|Makar á sig drullu gegn sólbruna|drull,leðj,solbr,bað,sand|Húðin er þykk en viðkvæm. Leðjan ver líka gegn skordýrum.
85|Getur étið 300 kíló á dag|300,etur,borð,kilo a dag|Hann drekkur líka um 40 lítra. Hann er að éta stærstan hluta sólarhringsins.
60|Kerlingarnar stjórna hjörðinni|kerl,kyr,mæð,kven,ætt,stjorn,matr|Elsta kýrin er yfirleitt foringi. Karldýrin fara að heiman þegar þau verða kynþroska.
60|Skögultennurnar eru framtennur|framt,skog|Þær vaxa alla ævi. Þær eru notaðar til að grafa, berjast og fletta berki.
60|Er með frábært lyktarskyn|lykt,þef,nef|Það er líklega fjórum sinnum betra en hjá blóðhundi.
60|Getur ekki hoppað|hopp,stokk|Hann getur heldur ekki brokkað eða stokkið. Hann gengur bara hraðar og hraðar.
60|Hvítur fíll er gjöf sem enginn vill|hvit,gjof|Sagt er að konungar í Síam hafi gefið óvinum sínum hvíta fíla. Það var svo dýrt að halda þá að menn fóru á hausinn.
60|Er skyldur sækúm|sæky,sækum,skyld,sæku,moldv|Hinn nánasti ættinginn líkist múrmeldýri og er bara nokkur kíló.
60|Gengur með í tæp tvö ár|22,meðgang,tvo ar,olett,gengur með|Ekkert annað spendýr gengur svona lengi með. Kálfurinn er um 120 kíló þegar hann fæðist.
60|Hannibal fór með þá yfir Alpana|hannib,alp|Hann fór frá Spáni til Ítalíu 218 f.Kr. til að berjast við Rómverja. Fæstir fílanna lifðu lengi eftir það.
60|Skoðar bein af dauðum fílum|bein,dauð,syrg,jarð,grat|Þeir staldra við og þreifa á beinunum með rananum. Deilt er um hvort kalla megi það sorg.
60|Er tákn Repúblikanaflokksins|repub,flokk,takn+bandar,republ|Teiknarinn Thomas Nast festi það í sessi 1874. Demókratar eiga asnann.
60|Guð hindúa er með fílshöfuð|ganes,hindu,guð,indl|Hann heitir Ganesha og er guð visku og góðrar byrjunar.
60|Notar eyrun til að kæla sig|eyr|Æðarnar í eyrunum losa hita þegar hann blakar þeim. Afríkufíllinn er með miklu stærri eyru.
60|Verður allt að sjötugur|70,sjotug,ara,gamal|Fíllinn Lin Wang náði þó 86 ára aldri í dýragarði í Taívan.
30|Er sagður muna allt|minni,man,muna,gleym|Gamlar kýr muna eftir vatnsbólum sem hópurinn hefur ekki komið að í áratugi.
30|Er veiddur út af fílabeini|filab,veið,dreps,utrym|Alþjóðleg verslun með fílabein var bönnuð 1990 en veiðiþjófnaður heldur áfram.
30|Er stærsta dýr á landi|stærst,þyngst,tonn|Karldýr afríska gresjufílsins er oftast fimm til sjö tonn.
30|Er bæði til í Afríku og Asíu|afrik,asi,indl|Tegundirnar eru þrjár: gresjufíll, skógarfíll og Asíufíll.
30|Dúmbó gat flogið|dumb,flog,disney|Disney-myndin er frá 1941. Dúmbó var lagður í einelti út af eyrunum.
30|Er sagður hræddur við mýs|mys,mus|Það er að mestu þjóðsaga. Fílum getur þó brugðið þegar eitthvað lítið skýst óvænt við fæturna á þeim.
10|Er með þykka húð|huð,skrap|Hún er allt að 2,5 sentimetrar þar sem hún er þykkust. Hann finnur samt þegar fluga sest á hann.
10|Er með rana|rana,rani,tromp|Í rananum eru engin bein en tugþúsundir vöðvaknippa.
10|Er stór og þungur|stor,þung|Stærstu karldýrin eru þyngri en fjórir fólksbílar.
10|Er grár|gra,hruk|Húðin er hrukkótt og heldur því raka lengur.` },
{ n: "Nikola Tesla", h: "https://en.wikipedia.org/wiki/Nikola_Tesla", l: `100|Taldi sig hafa fengið merki frá annarri plánetu|mars,geimver,merki,planet,utan ur geim|Það var í tilraunastöð í Colorado 1899. Blaðamenn voru fljótir að skrifa að merkin kæmu frá Mars.
100|Er sagður hafa haft andstyggð á perlum|perl|Hann á að hafa neitað að tala við konur með perlur og sent ritara heim fyrir að bera þær.
100|Askan hans er í gylltri kúlu á safni|osku,aska,kulu,kula,belgr|Kúlan er í Tesla-safninu í Belgrad. Hún er höfð í uppáhaldslögun hans.
100|Sagðist hafa komið af stað jarðskjálfta með vél|jarðskj,skjalft|Vélin var lítill titrari á rannsóknarstofu hans í New York. Hann sagði söguna sjálfur í ellinni.
100|Rak ritara fyrir að vera of feitur|ritar,feit,holdaf,rak|Hann fór ekki leynt með andúð sína á feitu fólki og setti líka út á fötin hjá starfsfólkinu.
100|Lifði mest á mjólk og brauði í ellinni|mjolk,brauð,grænmet,hunang|Hann drakk líka grænmetissafa og taldi að of mikill matur stytti lífið.
85|Alríkislögreglan lét taka eigur hans þegar hann dó|fbi,alrik,eigur,skjol,lagt hald|Menn óttuðust að dauðageislinn væri til. Sérfræðingur fann ekkert hættulegt í skjölunum.
85|Elskaði hvíta dúfu|dufu,dufa,duf|Hann eyddi yfir 2.000 dollurum í að hjúkra slasaðri dúfu og sagði að hún heimsótti sig á hverjum degi.
85|Sagðist geta smíðað dauðageisla|dauðag,geisl,vopn|Hann kynnti hugmyndina 1934 og sagði að vopnið gæti grandað þúsundum flugvéla. Enginn hefur séð það.
85|Mark Twain var vinur hans|twain|Rithöfundurinn heimsótti rannsóknarstofuna og var myndaður þar með ljósaperu sem lýsti í höndunum á honum.
85|Er sagður hafa heimtað að allt væri deilanlegt með þremur|þremur,þrja,þrisv,deilanl,þrir|Sagt er að hann hafi gengið þrjá hringi í kringum hús áður en hann fór inn.
85|Edison sagði að loforð um 50 þúsund dollara hefði verið grín|50,grin,brandar,loforð,bonus|Tesla sagði sjálfur frá þessu í ævisögu sinni. Hann hætti hjá Edison eftir hálft ár.
85|Giftist aldrei|gift,kvænt,einhleyp,ogift,okvænt|Hann sagði að einlífið hjálpaði sér við vísindastörfin.
85|Er sagður hafa fæðst í þrumuveðri|þrumuv,oveðr,elding|Ljósmóðirin á að hafa kallað það illan fyrirboða en móðir hans sagði að hann yrði barn ljóssins.
85|Afsalaði sér auðæfum til að bjarga Westinghouse|samning,westingh,afsal|Hann felldi niður þóknun sína af hverju hestafli þegar fyrirtækið var í kröggum.
85|Var með einstakt sjónminni|minni,mundi,myndm|Hann sagðist geta smíðað og prófað vélar í huganum áður en hann teiknaði þær.
85|Smíðaði fjarstýrðan bát|fjarst,bat|Hann sýndi hann í Madison Square Garden 1898. Sumir héldu að tamið dýr stýrði bátnum.
85|Hætti í háskóla án þess að útskrifast|haskol,utskrif,graz,hætti i,dropout|Hann byrjaði með glæsibrag í Graz en fór þaðan próflaus 1878.
85|Sagðist varla sofa|svaf,svef,sof,svaf lit|Hann hélt því fram að tveir tímar á nóttu dygðu. Hann viðurkenndi þó að hann dottaði öðru hverju.
60|Gróf skurði fyrir tvo dollara á dag|skurð,grof,verkam|Það var veturinn eftir að félagar hans ýttu honum út úr eigin fyrirtæki 1886.
60|Dó einn á hóteli í New York|hotel,einn,fatæk,skuld|Hann bjó á Hotel New Yorker síðustu tíu árin. Hann var 86 ára og skuldugur.
60|Vildi senda rafmagn þráðlaust um heiminn|þraðl,wardenc,turn|Hann byrjaði á risastórum turni á Long Island 1901. Peningarnir kláruðust og turninn var rifinn.
60|Átti þátt í útvarpinu|utvarp,marconi|Hann höfðaði mál gegn Marconi. Hæstiréttur staðfesti hluta einkaleyfa hans 1943, stuttu eftir að hann dó.
60|Fæddist í núverandi Króatíu|kroat,serb,smilj|Þorpið heitir Smiljan. Foreldrar hans voru Serbar og faðirinn prestur.
60|Fann upp Tesla-spóluna|spol|Hún býr til háspennu og gervieldingar og er enn vinsæl á vísindasýningum.
30|Fluttist til Bandaríkjanna|bandar,amer,new york|Hann kom til New York 1884 með fáein sent í vasanum að eigin sögn.
30|Eining fyrir segulstyrk heitir eftir honum|eining,segul|Hún var tekin upp 1960. Sterkur ísskápssegull er um 0,01 tesla.
30|Rafbílar heita eftir honum|bil,rafbil,musk|Fyrirtækið var stofnað 2003. Elon Musk kom inn í það árið eftir.
30|Átti í deilum við Edison|edison|Edison veðjaði á jafnstraum en Tesla á riðstraum. Riðstraumurinn hafði betur.
10|Vann með riðstraum|riðstr,rafmagn,straum|Kerfið hans er grunnurinn að rafmagninu sem við notum í dag.
10|Var uppfinningamaður|uppfinn,fann upp,verkfr|Hann átti um 300 einkaleyfi víða um heim.` },
{ n: "Arkimedes", h: "https://en.wikipedia.org/wiki/Archimedes", l: `100|Verk eftir hann fannst undir bænabók|bænab,bok+und,fann,skaf/palimps,handrit|Munkar skófu textann af á 13. öld og skrifuðu bænir yfir. Bókin seldist á 2,2 milljónir dollara 1998.
100|Lagði þraut um nautgripi með svari upp á 200 þúsund tölustafi|naut,kyr,kua,grip|Þrautin fjallar um hjörð sólguðsins. Svarið fannst ekki að fullu fyrr en með tölvum.
100|Cicero fann gröfina hans grafna í gróðri|cicero,sisero,grof,grafin,legst|Það var 137 árum eftir dauða hans. Cicero þekkti hana á kúlu og sívalningi sem voru höggvin í steininn.
100|Er á Fields-verðlaunapeningnum|fields,verðl,pening,medal|Þetta eru æðstu verðlaun í stærðfræði. Kúlan og sívalningurinn eru á bakhliðinni.
100|Pabbi hans var stjörnufræðingur|pabb,faðir,foður,phid,fidias|Hann hét Fídías. Ekkert annað er vitað um hann.
100|Bjó til púsl með fjórtán bútum|pusl,14,fjort,ostom|Það heitir Ostomachion. Hægt er að raða því í ferning á yfir 17 þúsund vegu.
85|Smíðaði líkan af himintunglunum|himin,planet,likan,reikist,stjornuv|Marcellus tók það með sér til Rómar sem herfang. Það er talið forveri stjörnuvera.
85|Reiknaði hve mörg sandkorn kæmust fyrir í alheiminum|sandk,sand|Hann bjó til nýtt talnakerfi til þess. Svarið var tala með 63 núllum.
85|Kúla og sívalningur voru höggvin á legsteininn|sival,kula,kulu,legst|Hann var stoltastur af þeirri sönnun að rúmmál kúlunnar er tveir þriðju af sívalningnum.
85|Gígur á tunglinu heitir eftir honum|tungl,gig|Hann er rúmlega 80 kílómetrar í þvermál og sést í góðum sjónauka.
85|Varð um 75 ára|75,gamal|Hann fæddist um 287 f.Kr. Hann var því gamall maður þegar hann var drepinn.
60|Var drepinn þótt hershöfðinginn hefði bannað það|hersh,marcell,bannað|Marcellus vildi fá hann lifandi þegar Rómverjar tóku Sýrakúsu 212 f.Kr. en hermaður drap hann samt.
60|Er sagður hafa kveikt í skipum með speglum|spegl,kveikt,brenn|Fáir trúa sögunni. Hún birtist ekki fyrr en mörgum öldum síðar og tilraunir hafa gengið illa.
60|Hannaði klær sem lyftu herskipum|klo,klær,lyft,skip,kran|Tækið krækti í rómversku skipin og sleppti þeim svo þau sukku eða brotnuðu.
60|Er sagður hafa beðið hermann að trufla ekki hringina sína|hring,truf|Setningin er fræg en finnst ekki í neinni fornri heimild.
60|Reiknaði gildi pí|pi,pii,reiknaði pi,gildi pi|Hann notaði 96 hliða marghyrning og fékk út að talan væri milli 3,1408 og 3,1429.
60|Skrúfudæla er kennd við hann|skruf,dæl,vatn+lyft,skrufa|Hún lyftir vatni upp og er enn notuð. Líklega var hún til á undan honum.
60|Var drepinn af rómverskum hermanni|drep,myrt,hermað,romv|Það gerðist þegar borgin féll í öðru púnverska stríðinu.
60|Bjó í Sýrakúsu|syrak,sikil,itali|Borgin er á Sikiley og var þá grísk nýlenda.
30|Kom upp um svikinn gullsmið|koron,krun,gullsm,svik,gull|Híerón konungur grunaði að silfri hefði verið blandað í kórónuna. Arkimedes fann leið til að mæla það.
30|Hannaði stríðsvélar|strið,vopn,valsl,kastv|Vélarnar héldu Rómverjum frá borginni í tvö ár.
30|Sagðist geta hreyft jörðina með vogarstöng|vogar,hreyf,jorð,stað til,stað til að,gefið mer|Setningin er höfð eftir honum: Gefið mér stað til að standa á og ég skal hreyfa jörðina.
30|Lögmál um uppdrif er kennt við hann|uppdrif,flot,logmal,vokv|Hlutur í vökva léttist um jafn mikið og vökvinn sem hann ryður frá sér.
30|Var grískur|grik,grisk|Hann skrifaði á dórískri mállýsku og sendi verk sín til fræðimanna í Alexandríu.
10|Hljóp nakinn út á götu og hrópaði evreka|evrek,heurek,eurek,nakin,ber,alls+hljop,evreka,eureka,heureka|Vitrúvíus segir söguna löngu síðar. Hún er því varla sönn en góð samt.
10|Fékk hugmynd í baði|bað,kar|Hann tók eftir því að vatnið hækkaði þegar hann settist ofan í.
10|Var stærðfræðingur|stærðf,reikn,eðlisf|Hann er oft talinn mesti stærðfræðingur fornaldar.` },
{ n: "Stephen Hawking", h: "https://en.wikipedia.org/wiki/Stephen_Hawking", l: `100|Tapaði veðmáli og borgaði með klámblaði|veðm,veðj,klam,penthous,blað|Kip Thorne vann ársáskrift að Penthouse 1990. Veðmálið var um hvort Cygnus X-1 væri svarthol.
100|Fjölskyldan ferðaðist í gömlum leigubíl|leigub,taxi,bil|Foreldrarnir þóttu sérvitrir. Allir lásu bók þegjandi við matarborðið.
100|Hafnaði breska hreimnum þegar hann bauðst|hreim,amerisk,rodd+halda,breyt|Röddin í tölvunni var með bandarískum hreim en honum fannst hún orðin hans eigin.
100|Var kallaður Einstein í skóla|kallað,viður,gælun,skola|Einkunnirnar voru samt ekkert sérstakar til að byrja með.
85|Tapaði veðmáli um Higgs-bóseindina|higgs|Hann hafði veðjað á móti því að hún fyndist. Það kostaði hann hundrað dollara 2012.
85|Hélt veislu fyrir tímaferðalanga|veisl,timaf,part,boð|Hann sendi boðskortin ekki út fyrr en eftir veisluna 2009. Enginn mætti.
85|Er grafinn milli Newtons og Darwins|newton,darwin,westm,grafin,ask|Askan hans var sett í gólfið í Westminster Abbey 2018.
85|Fæddist 300 árum eftir dauða Galileos|galil,300|Hann fæddist 8. janúar 1942 og benti oft sjálfur á tilviljunina.
85|Dó á afmælisdegi Einsteins|afmæl,einst,pi-d,pi d,14. mars|Það var 14. mars 2018, sem er líka dagur tölunnar pí.
85|Skrifaði barnabækur með dóttur sinni|barnab,dott,lucy,georg|Sú fyrsta kom út 2007 og fjallar um strákinn Georg sem ferðast um geiminn.
85|Giftist hjúkrunarkonunni sinni|hjukr,elain,gift|Hann skildi við Jane 1995 og giftist Elaine Mason sama ár. Þau skildu 2006.
85|Varaði við geimverum|geimver|Hann sagði að heimsókn þeirra gæti farið eins og þegar Kólumbus kom til Ameríku.
60|Fór í þyngdarleysi|þyngdarl,flug,svif,geim+flug|Hann var 65 ára þegar hann flaug með sérútbúinni þotu yfir Atlantshafi 2007.
60|Varaði við gervigreind|gervig|Hann sagði 2014 að hún gæti bundið enda á mannkynið.
60|Fékk aldrei Nóbelsverðlaun|nobel|Kenningar hans um svarthol var ekki hægt að sanna með mælingum.
60|Missti röddina eftir lungnabólgu|lungn,barka,missti rodd|Það var í Sviss 1985. Læknar þurftu að gera gat á barkann til að bjarga honum.
60|Lék sjálfan sig í The Simpsons|simps,star trek,big bang,lek,þætt|Hann kom líka fram í Star Trek og The Big Bang Theory. Honum fannst Simpsons bestir.
60|Var stýrimaður í róðrarliði|roðr,styrim,ræða,bat|Hann stýrði bátnum í Oxford og var þekktur fyrir að taka áhættu.
60|Stýrði tölvunni með kinninni|kinn,voðv,vöðv,tolv+sty|Nemi á gleraugunum las litla vöðvahreyfingu í kinninni. Þannig valdi hann eitt orð í einu.
60|Var sagt að hann ætti tvö ár eftir|tvo ar,2 ar,lækn,21,deyja,ungur,olifð|Hann greindist með MND 21 árs, 1963. Hann lifði í 55 ár í viðbót.
60|Var trúlaus|trul,truað,guð,truði|Hann sagði að enginn guð hefði skapað alheiminn og að himnaríki væri ævintýri fyrir fólk sem hræðist myrkrið.
60|Kenndi við Cambridge|cambr,oxford,profess|Hann gegndi sömu stöðu og Isaac Newton í þrjátíu ár.
30|Eddie Redmayne lék hann|eddie,redm,kvikm,mynd,theory|The Theory of Everything kom út 2014 og Redmayne fékk Óskarinn. Myndin byggir á bók Jane.
30|Skrifaði Sögu tímans|sogu tim,saga tim,brief,bok|Hún kom út 1988 og seldist í yfir níu milljónum eintaka.
30|Talaði með tölvurödd|tolv,rodd,tal,velmen,robot|Röddin varð eitt þekktasta einkenni hans.
30|Var með MND|mnd,als,sjuk,lom|Sjúkdómurinn lamar vöðvana smám saman.
30|Geislun frá svartholum heitir eftir honum|geisl|Kenningin er frá 1974 og segir að svarthol gufi smám saman upp.
10|Var í hjólastól|hjolast,stol,keyrð,tær,tan|Hann ók stólnum hratt og er sagður hafa keyrt viljandi yfir tærnar á fólki sem honum leiddist.
10|Rannsakaði svarthol|svarth,geim,alheim|Hann fékkst líka við upphaf alheimsins.
10|Var eðlisfræðingur|eðlisf,visindam|Hann var einn þekktasti vísindamaður heims.` },
{ n: "Jane Goodall", h: "https://en.wikipedia.org/wiki/Jane_Goodall", l: `100|Átti erfitt með að þekkja andlit|andlit,þekkt|Hún var með andlitsblindu. Hún sagðist líka stundum ruglast á simpönsum.
100|Vildi trúa því að Stórfótur væri til|storf,bigf,yeti,snjom,storfot,truði a stor|Hún sagðist 2012 vera heilluð af sögunum og að hún vildi gjarnan að hann væri til.
100|Mamma hennar þurfti að koma með í frumskóginn|mamm,moðir,moður|Yfirvöld í Tansaníu vildu ekki leyfa ungri konu að vera þar einni 1960.
100|Teiknari gerði grín að henni með simpönsum|grin,teikn,far side,larson,skopm|Stofnunin hennar varð reið en henni fannst myndin fyndin. Hún skrifaði síðar formála að bók teiknarans.
100|Simpansinn Frodo réðst á hana|frodo,reðst,raðast,arás,aras|Frodo var stærsti karlinn í hópnum og mikill hrotti. Hann réðst líka á teiknarann Gary Larson.
100|Sonur hennar var kallaður Grub|son,grub,barn|Hann hét Hugo og ólst að hluta til upp í Gombe. Þar var smíðað sérstakt búr til að verja hann.
85|Var gerð að Barbie-dúkku|barbi,dukk,lego|Dúkkan kom 2022 og er úr endurunnu plasti. Lego gaf út sett með henni sama ár.
85|Fór í doktorsnám án þess að hafa neina háskólagráðu|doktor,profl,graðu,cambr,haskol|Hún var aðeins áttunda manneskjan sem fékk það í Cambridge.
85|Sagði frá stríði milli simpansa|strið,apastr,strið|Hópurinn í Gombe klofnaði og helmingarnir börðust 1974–1978. Annar hópurinn var þurrkaður út.
85|Átti tuskuapa sem hét Jubilee|tusk,bangs,jubil,leikf|Pabbi hennar gaf henni hann í stað bangsa. Hann var enn á kommóðunni hennar um aldamótin.
85|Byrjaði sem ritari|ritar,leakey|Hún fór í heimsókn til Kenýa og hringdi í mannfræðinginn Louis Leakey, sem réð hana.
85|Giftist hollenskum barón|baron,holl,ljosm,lawick,gift|Hann hét Hugo van Lawick og kom til að taka myndir af henni fyrir National Geographic.
85|Varð vegan|vegan,grænmet|Hún hætti að borða kjöt eftir að hún las um verksmiðjubúskap. Hún varð alveg vegan 2021.
60|Var öðluð|oðl,dame,aðal,orð|Hún varð Dame Jane 2003. Hún fékk líka frelsisorðu Bandaríkjaforseta 2025.
60|Stofnaði hreyfingu fyrir ungt fólk|ungt,ungm,roots,krakk|Roots & Shoots byrjaði með tólf unglingum í Tansaníu 1991 og er nú í tugum landa.
60|Hundar voru uppáhaldsdýrin hennar|hund|Hún sagði að simpansar væru of líkir mönnum til að vera uppáhald.
60|Gaf simpönsunum nöfn í stað númera|nofn,nafn,numer|Það þótti óvísindalegt. Meðal þeirra voru Davíð gráskeggur, Flo og Fifi.
60|Sýndi fram á að simpansar borða kjöt|kjot,veið,rand|Fram að því héldu menn að þeir væru grænmetisætur. Þeir veiða meðal annars litla apa.
60|Dó á fyrirlestraferð 91 árs|do,dain,dó,91,fyrirl,nylega,2025|Það var í Kaliforníu 1. október 2025. Hún ferðaðist enn um 300 daga á ári.
60|Var friðarboði Sameinuðu þjóðanna|friðar,samein|Kofi Annan skipaði hana árið 2002.
30|Var ensk|ensk,bresk,london,engl|Hún fæddist í London 1934 og ólst upp í Bournemouth.
30|Sá simpansa nota verkfæri|verkf,termit,stra,prik|Þeir stungu stráum í termítabú og sleiktu af þeim. Áður var talið að aðeins menn notuðu verkfæri.
30|Vann í Tansaníu|tansan,gombe,afrik,frumsk|Hún kom til Gombe 26 ára gömul. Þar er enn fylgst með sömu fjölskyldunum.
30|Barðist fyrir náttúruvernd|natturuv,vernd,umhv,regnsk|Hún stofnaði eigin stofnun 1977.
10|Rannsakaði simpansa|simp,apa,apar,oput,opum,apunum,með sim|Hún er þekktasti simpansafræðingur sögunnar.
10|Var dýrafræðingur|dyraf,liffr,visindak|Hún fylgdist með dýrunum í náttúrunni í stað þess að hafa þau í búri.` },
{ n: "Muhammad Ali", h: "https://en.wikipedia.org/wiki/Muhammad_Ali", l: `100|Talaði mann ofan af syllu|syll,brun,stokkva,sjalfsm,hahys,talaði mann,bjarg|Það var í Los Angeles 1981. Maðurinn stóð á níundu hæð og Ali fór út til hans og fékk hann inn.
100|Barðist við Superman í teiknimyndablaði|superm,ofurm,teiknim,mynda|Blaðið kom út 1978. Ali vann og þeir björguðu svo jörðinni saman.
100|Lék í söngleik á Broadway|broadw,songl|Hann hét Buck White og var sýndur 1969, þegar Ali mátti ekki boxa. Sýningarnar urðu aðeins fáeinar.
100|Langafi hans var írskur|irsk,irl,langaf|Hann hét Abe Grady og kom frá bænum Ennis. Ali heimsótti bæinn 2009.
100|Kunni töfrabrögð|tofra|Hann sýndi þau gestum en sagði alltaf hvernig þau voru gerð, því trú hans bannaði blekkingar.
85|Sótti gísla til Íraks|gisl,irak,saddam|Hann hitti Saddam Hussein 1990 og kom heim með fimmtán Bandaríkjamenn.
85|Var með fallhlíf í flugvélinni á Ólympíuleikana|fallhl,flughr,flugv,hræddur við að fl|Hann var svo flughræddur 1960 að hann keypti hana sér í herbúð og sat með hana alla leið til Rómar.
85|Barðist við japanskan glímukappa|japan,glim,inoki|Antonio Inoki lá mest á bakinu og sparkaði í fæturna á Ali. Bardaginn 1976 endaði með jafntefli.
85|Stjarnan hans í Hollywood er á vegg|stjarn,hollyw,vegg|Hann vildi ekki að gengið væri á nafni spámannsins. Hún er sú eina sem er ekki í gangstéttinni.
85|Átti níu börn|niu,born|Dæturnar voru sjö og synirnir tveir. Annar þeirra, Asaad, var ættleiddur.
60|Missti af rúmum þremur árum á toppnum|þrju ar,þremur ar,bannað,leyfi,1967,titil,titli,svipt|Hann keppti ekki frá mars 1967 til október 1970 af því að hann neitaði herþjónustu.
60|Giftist fjórum sinnum|gift,fjor,kvænt|Hann eignaðist níu börn.
60|Tapaði aðeins fimm bardögum|fimm,tapað,56|Hann vann 56 af 61 bardaga sem atvinnumaður.
60|Byrjaði að boxa af því að hjólinu hans var stolið|hjol,stol|Hann var tólf ára og sagðist ætla að berja þjófinn. Lögreglumaðurinn þjálfaði krakka í boxi.
60|Sagðist hafa hent ólympíugullinu í á|hent,kast,ohio,fljot,a ana|Hann sagði að honum hefði verið neitað um afgreiðslu á veitingastað. Aðrir segja að hann hafi bara týnt því.
60|Gaf út plötu|plot,song,grammy|I Am the Greatest! kom út 1963 með gríni og kveðskap og fékk tilnefningu til Grammy-verðlauna.
60|Kveikti ólympíueldinn í Atlanta|kveik,eld,atlant,kyndil,1996|Hendurnar skulfu af Parkinson-veiki þegar hann tendraði eldinn 1996.
60|Dóttir hans varð líka boxari|dott,laila|Laila Ali tapaði aldrei bardaga á ferlinum, frá 1999 til 2007.
60|Barðist í Kinshasa í Saír|kinsh,sair,zair,kongo,rumble,jungle,frumsk,afrik|Rumble in the Jungle var 1974. Ali lét Foreman þreyta sig og rotaði hann svo í áttundu lotu.
60|Vann Joe Frazier í Manila|manil,frazier,filipps,thrill|Bardaginn 1975 var svo harður að Ali sagði hann hafa verið það næsta sem hann hefði komist dauðanum.
60|Vann gull á Ólympíuleikunum í Róm|gull,olymp,rom|Hann var 18 ára og keppti í léttþungavigt.
30|Neitaði að fara í stríðið í Víetnam|vietn,strið,her|Hann sagðist ekki eiga neitt sökótt við Víetkong. Hæstiréttur sýknaði hann 1971.
30|Varð þrisvar heimsmeistari í þungavigt|þrisv,þrim|Hann varð fyrstur til þess þegar hann vann Leon Spinks 1978.
30|Skipti um nafn|nafn,clay,cassius,het|Hann hét Cassius Clay til 1964. Hann kallaði það þrælanafn.
30|Var múslimi|musl,islam,tru|Hann gekk í Nation of Islam 1964 en færði sig síðar yfir í súnní-íslam.
30|Var með Parkinson-veiki|parkin,sjuk,skalf|Hann greindist 1984, þremur árum eftir síðasta bardagann.
30|Sagðist fljúga eins og fiðrildi og stinga eins og býfluga|fiðr,byfl|Setninguna samdi vinur hans, Bundini Brown.
30|Sagðist vera mestur|mest,best,greatest,kjaft,mont|Hann byrjaði að segja þetta áður en hann varð meistari.
10|Var boxari|box,hnef|Hann keppti í þungavigt frá 1960 til 1981.
10|Var bandarískur|bandar,amer|Hann fæddist í Louisville í Kentucky 1942.` },
{ n: "Diego Maradona", h: "https://en.wikipedia.org/wiki/Diego_Maradona", l: `100|Skattyfirvöld á Ítalíu tóku af honum eyrnalokka|eyrnal,lokk,skatt,ur+tek,skuld,skatt|Hann var sagður skulda 37 milljónir evra. Þau höfðu líka náð af honum tveimur lúxusúrum.
100|Tók viðtal við sjálfan sig í sjónvarpi|viðtal,sjonv,þatt|Þátturinn hét La Noche del 10 og var 2005. Pelé var gestur í fyrsta þættinum.
100|Hundurinn hans beit hann í vörina|hund,beit,vor|Þetta gerðist 2010 og hann þurfti að fara í aðgerð, rétt fyrir HM.
100|Skemmti áhorfendum í hálfleik sem boltastrákur|halfl,boltastr,halda a loft|Hann var tólf ára og lék sér með boltann. Fólk er sagt hafa kallað eftir því að hann héldi áfram.
85|Skaut á blaðamenn með loftriffli|skaut,riffl,blaðam,byss|Hann sagði að þeir hefðu ráðist inn í einkalíf sitt.
85|Fór í magahjáveitu|maga,aðgerð,megr,feit,magam,hjav|Aðgerðin var í Kólumbíu 2005. Hann léttist um tugi kílóa.
85|Lenti í hópslagsmálum fyrir framan Spánarkonung|slagsm,slags,konung,bilbao,brawl|Það var eftir bikarúrslitaleikinn við Athletic Bilbao 1984. Sextíu manns meiddust.
85|Setti tvisvar heimsmet í kaupverði|heimsm,kaupv,dyrast,met|Hann var fyrstur til þess: til Barcelona 1982 og til Napoli 1984.
85|Ólst upp í fátækrahverfi|fatæk,villa fior,hverf|Hverfið heitir Villa Fiorito og er rétt utan við Buenos Aires.
85|Spilaði fyrsta leikinn 15 ára|15,fimmtan,yngst|Það vantaði tíu daga upp á 16 ára afmælið þegar hann lék með Argentinos Juniors 1976.
85|Viðurkenndi son sinn seint|son,barn,ovið,faðern,krakk,born|Diego yngri fæddist í Napoli 1986. Þeir hittust ekki almennilega fyrr en löngu síðar.
60|Trúarhreyfing dýrkar hann|kirkj,truarb,tru,guð,dyrk|Hún var stofnuð í Rosario 1998. Jólin eru haldin 30. október, á afmælisdegi hans.
60|Var bara 165 sentimetrar|165,lagv,smav,stutt,litil|Hann var með lágan þyngdarpunkt og mjög erfitt var að ná af honum boltanum.
60|Umgekkst mafíuna í Napoli|mafi,camor,glæpa|Myndir birtust af honum með Giuliano-fjölskyldunni, sem réð hverfi í borginni.
60|Napoli hætti að nota treyju númer 10|treyj,numer 10+hætt,lagð|Það var gert árið 2000. Argentína vildi gera eins en FIFA leyfði það ekki.
60|Var með mynd af Fidel Castro á fætinum|castro,tattu,huðfl,flur,che,guevar|Che Guevara var á hægri handleggnum. Castro var góður vinur hans.
60|Var sendur heim af HM 1994|1994,sendur,efedr,lyfjap|Það fannst efedrín í þvagprufu. Hann hafði þá spilað tvo leiki.
60|Var settur í bann fyrir kókaín|kok,kokain,bann,dop,eiturl|Bannið var fimmtán mánuðir, frá 1991.
60|Leikvangur Napoli heitir eftir honum|leikv,voll,vollur|Hann hét áður San Paolo. Nafninu var breytt fáeinum dögum eftir að Maradona dó.
60|Þjálfaði Argentínu á HM 2010|þjalf|Liðið tapaði 4–0 fyrir Þýskalandi í átta liða úrslitum. Messi skoraði ekkert mark á mótinu.
60|Var valinn leikmaður aldarinnar með Pelé|pele,aldar|Maradona vann netkosninguna en sérfræðingar völdu Pelé. FIFA lét þá deila titlinum.
60|Lék með Barcelona|barcel|Hann var þar 1982–1984 en meiddist illa og varð veikur.
30|Var örvfættur|orvf,vinst|Nánast öll frægustu mörkin skoraði hann með vinstri.
30|Dó 2020|2020,do,dain|Hann var sextugur. Þriggja daga þjóðarsorg var lýst yfir í Argentínu.
30|Skoraði mark aldarinnar|mark ald,solo,sol+mark|Hann hljóp með boltann frá eigin vallarhelmingi gegn Englandi, fjórum mínútum eftir hendi Guðs.
30|Skoraði með hendi Guðs|hond,hend|Hann sló boltann yfir Peter Shilton 1986. Hann viðurkenndi það sjálfur 2005.
30|Lék með Napoli|napol|Liðið varð ítalskur meistari í fyrsta sinn 1987 og aftur 1990.
30|Varð heimsmeistari 1986|heimsmeist,1986,hm|Argentína vann Vestur-Þýskaland 3–2 í úrslitaleiknum í Mexíkó.
10|Var frá Argentínu|argent|Hann fæddist í Lanús 1960.
10|Var fótboltamaður|fotbolt,knatt|Hann lék oftast fremst á miðjunni.
10|Var númer 10|10,tia,tiu,numer tiu|Númerið er oftast á leikstjórnanda liðsins.` },
{ n: "Michael Jordan", h: "https://en.wikipedia.org/wiki/Michael_Jordan", l: `100|Lék í tólf á bakinu af því að treyjunni var stolið|tolf,12,stol|Það var á Valentínusardag 1990. Treyjan með númerinu 12 var nafnlaus og hann skoraði 49 stig.
100|Vildi frekar vera í Adidas|adidas,converse|Hann ætlaði varla að nenna á fundinn með Nike 1984. Foreldrarnir drógu hann þangað.
100|Lærði af pabba sínum að stinga út úr sér tungunni|tung|Pabbi hans gerði það þegar hann var að gera við bíla.
85|Fæddist í Brooklyn|brookl,new york|Fjölskyldan flutti til Norður-Karólínu þegar hann var smábarn.
85|Klæddist stuttbuxum úr háskólanum undir búningnum|stuttb,undir,buxu|Þær voru úr Norður-Karólínu og áttu að færa heppni. Þess vegna lét hann síkka Bulls-buxurnar.
85|Lærði landafræði í háskóla|landaf,geogr|Hann útskrifaðist 1986, tveimur árum eftir að hann fór í NBA.
85|Á lið í kappakstri|kappakst,nascar,bila|Það heitir 23XI Racing. Hann stofnaði það 2020 með ökumanninum Denny Hamlin.
85|Skoraði mest 69 stig í leik|69,stig i leik|Það var gegn Cleveland í framlengdum leik 1990.
60|Er milljarðamæringur|milljarð,rik,auð|Hann varð fyrsti leikmaðurinn í sögu NBA til að ná því, árið 2014.
60|Var bæði Ólympíumeistari 1984 og 1992|olymp,dream,1992|Seinna skiptið var með Draumaliðinu í Barcelona.
60|Vann troðslukeppnina tvisvar|troð,dunk|Það var 1987 og 1988. Hann stökk frá vítalínunni.
60|Var ekki valinn fyrstur í nýliðavalinu|þriðj,nyliðav,draft,bowie,olaj|Portland tók Sam Bowie á undan honum 1984. Það er oft kallað versta val sögunnar.
60|Lék í treyju númer 45 þegar hann sneri aftur|45|Hann skipti aftur í 23 í miðri úrslitakeppni 1995 og liðið var sektað fyrir.
60|Komst ekki í aðalliðið í menntaskóla|menntask,komst ekki,skolali,of lagv|Hann var 15 ára og þótti of lágvaxinn. Hann stækkaði mikið sumarið eftir.
60|Pabbi hans var myrtur|pabb,myrt,faðir,foður|Hann var skotinn í bílnum sínum við þjóðveg 1993. Jordan hætti í körfubolta stuttu síðar.
60|Skoraði 38 stig fárveikur|veik,flens,38,flu|Þetta var í fimmta leiknum gegn Utah 1997. Hann sagði síðar að pítsa hefði valdið þessu.
60|Átti Charlotte Hornets|charlot,hornet,eigand,atti lið|Hann keypti meirihlutann 2010 og seldi hann 2023 með gríðarlegum hagnaði.
60|Kom aftur með Washington Wizards|washing,wizard|Hann lék þar 2001–2003 og gaf fyrsta árs launin til fórnarlamba 11. september.
60|Tapaði aldrei úrslitaeinvígi|tapað,aldrei,urslit|Bulls komst sex sinnum í úrslit með honum og vann alltaf.
60|Var sagður háður veðmálum|veðm,fjarh,golf,gambl|Hann tapaði háum fjárhæðum í golfi. Hann sagðist vera háður keppni en ekki veðmálum.
30|Grátandi andlitið á honum varð að netbrandara|meme,gratand,grat,brandar,net|Myndin er frá ræðu hans í frægðarhöllinni 2009.
30|Hætti í körfubolta og fór í hafnabolta|hafnab,baseb,hornab|Hann lék eitt sumar með Birmingham Barons 1994 og hitti boltann illa, í um 20% tilrauna.
30|Netflix-þættir um hann slógu í gegn í Covid|netfl,last dance,þætt,heimild|The Last Dance kom út vorið 2020 og fjallar um síðasta tímabil hans með Bulls.
30|Lék í Space Jam|space,bugs,kalli kan,kvikm,mynd|Myndin er frá 1996. Hann spilar þar með Kalla kanínu gegn geimverum.
30|Vann sex titla|sex,6,titl|Þeir komu 1991–1993 og 1996–1998.
30|Er með eigin skó|sko,skor,nike,air|Fyrstu Air Jordan-skórnir komu á markað 1985.
30|Var númer 23|23|Stóri bróðir hans var númer 45. Hann vildi verða að minnsta kosti hálft jafn góður.
30|Er sköllóttur|skoll,rak,harlaus|Hann byrjaði að raka af sér hárið á níunda áratugnum og margir hermdu eftir honum.
10|Lék með Chicago Bulls|chicag,bulls|Hann var þar frá 1984 til 1998, með hléi.
10|Var körfuboltamaður|korfu,nba|Hann er oft talinn sá besti í sögunni.` },
{ n: "Usain Bolt", h: "https://en.wikipedia.org/wiki/Usain_Bolt", l: `100|Ættleiddi blettatígur|blettat,blett,tigur,ættl|Unginn var í Kenýa og fékk nafnið Lightning Bolt. Hann borgaði fyrir hann yfir milljón krónur og svo uppihaldið.
100|Felldi eina stærstu stjörnu krikketsins|krikk,gayle|Það var Chris Gayle í góðgerðarleik. Krikket var fyrsta íþróttin sem Bolt hafði áhuga á.
85|Borðaði um þúsund kjúklinganagga á Ólympíuleikunum|nagg,mcdon,kjukl|Það var í Peking 2008. Hann treysti ekki kínverska matnum og borðaði um hundrað nagga á dag.
85|Annar fóturinn er styttri en hinn|stytt,fot+,skakk,hrygg,sentim,hryggsk,hrygg|Hann er með hryggskekkju og hægri fóturinn er um 13 millimetrum styttri.
85|Hefur þeytt skífum|dj,skif,tonlist,reggi|Hann hefur meðal annars spilað reggí í París. Hann hefur líka gefið út eigin tónlist.
85|Börnin hans heita Þruma og Elding|born,barn,thunder,olymp+dott,light,þrum,elding,tvibur|Þau heita Olympia Lightning, Thunder og Saint Leo. Tvíburarnir fæddust 2021.
85|Var svikinn um yfir tólf milljónir dollara|svik,stol,pening,milljon,fjarsv,rænd,tapaði pen|Peningarnir hurfu af lífeyrisreikningi hans í Kingston. Það uppgötvaðist í janúar 2023.
85|Sló heimsmetið með lausa reim|reim,skor,sko|Það var í úrslitunum 2008. Hann hægði líka á sér og fagnaði áður en hann kom í mark.
85|Varð heimsmeistari unglinga 15 ára|15,ungl,yngst,2002|Það var á heimavelli í Kingston. Hann var svo stressaður að hann fór í skóna á vitlausa fætur.
85|Lenti í bílslysi 2009|bilsl,slys,arekst,bil|Bíllinn valt út af í rigningu. Hann meiddist á fótum en setti heimsmet sama sumar.
60|Reyndi að verða atvinnumaður í fótbolta|fotbolt,astral,mariners|Hann æfði með áströlsku liði 2018 og skoraði tvö mörk í æfingaleik.
60|Náði 44 kílómetra hraða|44,kilom,hraði|Það er mesti hraði sem hefur mælst hjá manni. Heimsmetið er frá Berlín 2009.
60|Er 195 sentimetrar|195,havax,hæð,stor,hár+|Spretthlauparar eru yfirleitt lægri. Hann þurfti aðeins um 41 skref í hundrað metra.
60|Hleypur í Puma|puma|Fyrirtækið samdi við hann þegar hann var unglingur og hann er enn andlit þess.
60|Missti ólympíugull út af félaga sínum|missti,carter,felag,lyfja,svipt|Nesta Carter féll á lyfjaprófi. Jamaíka missti því boðhlaupsgullið frá 2008.
60|Vildi spila með Manchester United|manch,united|Hann hefur haldið með liðinu frá barnæsku og bað um að fá að koma á æfingu.
60|Var dæmdur úr leik fyrir þjófstart|þjofst,dæmd,2011,daegu|Það var í 100 metra hlaupinu á HM í Daegu 2011. Félagi hans, Yohan Blake, vann í staðinn.
60|Meiddist í síðasta hlaupinu sínu|meidd,siðasta,haltr,2017|Hann tognaði aftan í læri í boðhlaupi í London 2017 og komst ekki í mark.
30|Vann hundrað metrana þrisvar í röð á Ólympíuleikum|þrisv,þrju,2008,2012,2016|Hann vann líka 200 metrana í öll skiptin. Enginn annar hefur gert það.
30|Er með fræga stellingu|stell,boga,bend,pos,merki|Hann hallar sér aftur og bendir til himins. Hún er ættuð úr jamaískum dansi.
30|Hljóp 100 metra á 9,58|9,58,958,9.58,heimsm|Metið er frá Berlín 16. ágúst 2009 og stendur enn.
30|Á líka metið í 200 metrum|200,19,19.19|Það er 19,19 sekúndur og var sett fjórum dögum á eftir hinu.
30|Vann átta ólympíugull|atta,8,gull|Þau voru níu áður en boðhlaupið frá 2008 var tekið af honum.
30|Er kallaður Eldingin|elding,lightn,viður|Eftirnafnið þýðir líka elding á ensku.
10|Er frá Jamaíku|jama|Hann fæddist í litlu þorpi í Trelawny-sókn 1986.
10|Er spretthlaupari|hlaup,hleyp,sprett|Hann hætti keppni 2017.
10|Er fljótasti maður heims|flj,hrað|Enginn hefur hlaupið hraðar í hundrað metrum.` },
{ n: "Bobby Fischer", h: "https://en.wikipedia.org/wiki/Bobby_Fischer", l: `100|Er sagður hafa látið fjarlægja fyllingar úr tönnunum|fylling,tenn,tonn,tannl|Hann óttaðist að hægt væri að senda út merki í gegnum þær.
100|Hrækti á bréf frá bandarískum stjórnvöldum|hræk,spyt,bref|Honum var bannað að tefla í Júgóslavíu 1992. Hann hrækti á bréfið á blaðamannafundi.
100|Lærði á skák af leiðbeiningum úr nammibúð|nammib,sælg,systir,6 ara,sex ara|Systir hans keypti taflið þegar hann var sex ára. Þau lærðu saman af bæklingnum.
100|Var handtekinn í misgripum fyrir ræningja|ræningj,misgr,pasad,bankar|Það var í Kaliforníu 1981. Hann skrifaði bækling um pyntingar í fangelsinu í Pasadena.
100|Átti mikið af klæðskerasaumuðum jakkafötum|jakkaf,klæðsk,fot|Hann sagðist eiga sautján þegar hann var tæplega tvítugur.
85|Alríkislögreglan njósnaði um mömmu hans|fbi,alrik,njosn,mamm,moðir|Hún hafði lært læknisfræði í Moskvu og var talin höll undir kommúnista.
85|Dó 64 ára, jafn gamall og reitirnir á skákborðinu|64,reit|Hann dó úr nýrnabilun í Reykjavík 17. janúar 2008.
85|Vann tvo stórmeistara 6–0|6-0,sex null,taiman,larsen,sex-null|Það voru Mark Tajmanov og Bent Larsen 1971. Slíkt hafði aldrei gerst á því stigi.
85|Sat löngum í fornbókabúð í Reykjavík|bokab,bokin,fornb,klappar|Hún heitir Bókin. Þar átti hann sinn stað aftast í búðinni og las í friði.
85|Lærði rússnesku til að lesa skákblöð|russn,tungum|Bestu skákbækurnar voru á rússnesku. Hann lærði líka fleiri mál.
85|Fékk einkaleyfi á skákklukku|klukk,skakkl|Klukkan bætir við tíma eftir hvern leik. Sú aðferð er nú notuð á flestum stórmótum.
60|Var grafinn upp vegna faðernismáls|graf+upp,uppgr,faðern,dna,grofin upp|Hæstiréttur Íslands leyfði það 2010. Prófið sýndi að hann var ekki faðir stúlkunnar.
60|Var handtekinn á flugvelli í Japan|japan,flugv,narit,handt|Vegabréfið hans var ógilt. Hann var þar í varðhaldi í átta mánuði, fram í mars 2005.
60|Varð Bandaríkjameistari 14 ára|14,bandarikjam|Hann vann mótið í öll átta skiptin sem hann tók þátt.
60|Tapaði fyrstu skákinni gegn Spasskí|fyrstu,tapað|Hann lék biskupi í gildru. Hann var svo 0–2 undir en vann samt einvígið.
60|Er grafinn rétt við Selfoss|selfos,laugard,grafin,kirkjug|Leiðið er í Laugardælakirkjugarði. Útförin fór fram í kyrrþey snemma morguns.
60|Hætti í menntaskóla 16 ára|menntask,hætti i,skola|Hann sagði að ekkert væri hægt að læra í skóla.
60|Fann upp nýja tegund af skák|tegund,960,fischer rand,slemb,uppst,random|Taflmönnunum í öftustu röð er raðað af handahófi. Hún er kölluð Fischer-skák eða Chess960.
60|Tefldi skák aldarinnar 13 ára|aldar,13,byrne|Hann fórnaði drottningunni gegn Donald Byrne 1956 og vann.
60|Neitaði að verja titilinn|verja,karpov,1975,neitað|FIDE gekk ekki að öllum skilyrðum hans. Karpov varð því heimsmeistari án þess að tefla.
60|Kvartaði undan myndavélum í Reykjavík|myndav,kvart,havað,hljoð,myndavel|Hann mætti ekki í aðra skákina. Þriðja skákin var tefld í hliðarherbergi.
60|Lét sig hverfa í tvo áratugi|hverf,hvarf,horf,tuttugu,feluf|Hann tefldi engar kappskákir frá 1972 til 1992.
60|Hélt með sér gyðingahatur þótt mamma hans væri gyðingur|gyðing,hatur,fordom|Hann lét mjög öfgafull orð falla í útvarpsviðtölum.
60|Fagnaði árásunum 11. september|11. sept,arasun,september|Hann gerði það í útvarpsviðtali á Filippseyjum og var í kjölfarið rekinn úr bandaríska skáksambandinu.
30|Fékk íslenskan ríkisborgararétt|rikisb,islensk,vegab,islending,bjo a isl,flutti til isl|Alþingi samþykkti það samhljóða í mars 2005 og hann flutti til Íslands.
30|Vann Spasskí í Reykjavík|spask,spassk,reykjav,1972,laugardalsh|Einvígi aldarinnar var í Laugardalshöll sumarið 1972.
30|Átti þátt í kalda stríðinu|kalda,sovet|Sovétmenn höfðu átt alla heimsmeistara frá 1948 þar til hann vann.
30|Var sérvitur|servit,skryt,erfið,krofu,paran,ofsokn,vænis|Hann gerði miklar kröfur um lýsingu, stóla og frið.
10|Var skákmaður|skak,tefl,tafl|Hann er oft talinn besti skákmaður sögunnar.
10|Varð heimsmeistari|heimsm|Hann var ellefti heimsmeistarinn í röðinni.
10|Var bandarískur|bandar,amer|Hann fæddist í Chicago 1943 og ólst upp í Brooklyn.` }
].map((p) => ({ ...p, l: p.l.split("\n").map((x) => { const [s, t, k, n] = x.split("|"); return { s: +s, t, n, k: k.split("/").map((l) => l.split("+").map((o) => o.split(","))) }; }) }));
// Dæmið sem fylgir hverri spurningu. Það má vera sérkennilegt en gefur alltaf bara tíu stig, enda er það gefið upp
for (const lina of `Isaac Newton|Tapaði stórfé í Suðurhafsbólunni
Byron lávarður|Var með bæklaðan fót
Winston Churchill|Málaði hundruð málverka
Kleópatra|Var í Róm þegar Sesar var myrtur
Napóleon Bonaparte|Setti kórónuna sjálfur á höfuð sér
Albert Einstein|Lék á fiðlu
Leonardo da Vinci|Mónu Lísu var stolið árið 1911
Wolfgang Amadeus Mozart|Verk hans eru númeruð eftir Köchel
Marie Curie|Maðurinn hennar dó undir hestvagni
Ísland|Bjór var bannaður til 1989
Japan|Þar er vinstri umferð
Ástralía|Það er skylda að kjósa í kosningum
Egyptaland|Hluti landsins er í Asíu
Finnland|Höfundur Linux er þaðan
Sviss|Veraldarvefurinn varð til þar
Sókrates|Mamma hans var ljósmóðir
Alexander mikli|Kveikti í höllinni í Persepólis
Ágústus|Sendi skáldið Óvidíus í útlegð
Djengis Khan|Kom á hraðvirku póstkerfi
Kristófer Kólumbus|Santa María strandaði á jólum
Michelangelo|Var skáld og orti ljóð
Marteinn Lúther|Giftist nunnu
Elísabet I|Talaði mörg tungumál
Galileo Galilei|Er nefndur í Bohemian Rhapsody
Loðvík XIV|Dó úr drepi í fæti
Pétur mikli|Var rúmir tveir metrar á hæð
Katrín II mikla|Bældi niður uppreisn Púgatsjovs
George Washington|Bjó aldrei í Hvíta húsinu
Mahatma Gandhi|Var hent út úr lest í Suður-Afríku
Roald Amundsen|Hætti í læknanámi
Júlíus Sesar|Dulmál er kennt við hann
Charles Darwin|Rannsakaði hrúðurkarla í átta ár
Ludwig van Beethoven|Samdi aðeins eina óperu
Pablo Picasso|Hannaði leiktjöld fyrir ballett
Nelson Mandela|Var fangi númer 46664
Reykjavík|Gangstéttir í miðbænum eru hitaðar
Kaupmannahöfn|Metróið þar er án lestarstjóra
London|Lestin í Hogwarts fer þaðan
Berlín|Zidane skallaði mann þar
Róm|Hlaupari vann þar maraþon berfættur
New York|Wall Street heitir eftir vegg
Istanbúl|Austurlandahraðlestin endaði þar
Edinborg|Fallbyssu er skotið þar klukkan eitt
Liverpool|Fyrsta moskan á Englandi var þar
Feneyjar|Bannað er að gefa dúfunum á aðaltorginu
Prag|Veggur er kenndur við John Lennon þar
New Orleans|Er nefnd eftir frönskum hertoga
Sarajevó|Kvikmyndahátíð var stofnuð þar í stríðinu
Egill Skallagrímsson|Giftist ekkju bróður síns
Snorri Sturluson|Giftist til fjár
Jónas Hallgrímsson|Rakkaði niður rímur
Jón Sigurðsson|Var skrifari biskups
Halldór Laxness|Átti Jagúar
Vigdís Finnbogadóttir|Var leiðsögumaður
Jón Páll Sigmarsson|Geoff Capes var helsti keppinautur hans
Kolkrabbi|Er með gogg
Ísbjörn|Er talinn til sjávarspendýra
Lundi|Er kallaður prófastur
Íslenski hesturinn|Til eru yfir hundrað orð um litina
Fíll|Er skyldur sækúm
Nikola Tesla|Gróf skurði fyrir tvo dollara á dag
Arkimedes|Hannaði klær sem lyftu herskipum
Stephen Hawking|Var stýrimaður í róðrarliði
Jane Goodall|Hundar voru uppáhaldsdýrin hennar
Muhammad Ali|Gaf út plötu
Diego Maradona|Var með mynd af Fidel Castro á fætinum
Michael Jordan|Lærði landafræði í háskóla
Usain Bolt|Vildi spila með Manchester United
Bobby Fischer|Hætti í menntaskóla 16 ára`.split("\n")) { const [n, t] = lina.split("|"), f = SKUGGAR.find((p) => p.n === n).l.find((x) => x.t === t); f.s = 10; f.d = true; }
// Í bið: ólíkleg í vísbendingaspurningu eins og er. Koma ekki upp í nýjum leikjum en gömul úrslit sjást áfram. Nafn tekið héðan = aftur með.
for (const n of "Michael Jordan,Usain Bolt,Diego Maradona,Muhammad Ali,Jón Páll Sigmarsson,Bobby Fischer,Alexander mikli,Ágústus,Djengis Khan,Loðvík XIV,Pétur mikli,Katrín II mikla,Júlíus Sesar,Napóleon Bonaparte,Kleópatra,Wolfgang Amadeus Mozart,Ludwig van Beethoven,London,Róm,New York".split(",")) SKUGGAR.find((p) => p.n === n).bid = true;
