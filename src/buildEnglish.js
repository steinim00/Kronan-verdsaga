// Býr til index-en.html úr index.html með þýðingalistanum hér að neðan, svo
// báðar síðurnar séu alltaf eins. Keyra eftir hverja breytingu á index.html:
//   node src/buildEnglish.js
// Skriftan stöðvast ef texti í listanum finnst ekki lengur eða ef íslenskur
// texti er óþýddur, og skrifar þá ekkert.
import { readFile, writeFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);

const CATEGORIES = {
  "Ávextir": "Fruit", "Grænmeti": "Vegetables", "Kjöt": "Meat", "Fiskur": "Fish", "Á brauð": "Bread toppings",
  "Mjólkurvörur og egg": "Dairy & eggs", "Morgunmatur og heilsubót": "Breakfast & health", "Brauð, kökur og kex": "Bread, cakes & biscuits",
  "Bakstur": "Baking", "Drykkir": "Drinks", "Heitir drykkir": "Hot drinks", "Dýrin": "Pets", "Eldamennskan": "Cooking",
  "Frystivara": "Frozen food", "Heimilið": "Household", "Hrekkjavaka": "Halloween", "Jólin": "Christmas", "Laugardags": "Sweets & snacks",
  "Lífrænt vottað": "Certified organic", "Snyrtivara": "Toiletries", "Tilbúnir réttir": "Ready meals", "Vegan": "Vegan",
  "Á ferðinni": "On the go", "Börnin": "Kids", "Bolla bolla": "Bun Day", "Óskilgreint": "Other", "Óflokkað": "Other",
};
const DAYS = {
  "Mánudagur": "Monday", "Þriðjudagur": "Tuesday", "Miðvikudagur": "Wednesday", "Fimmtudagur": "Thursday",
  "Föstudagur": "Friday", "Laugardagur": "Saturday", "Sunnudagur": "Sunday",
};

// Föll sem síðan notar ekki; þeim er sleppt í ensku útgáfunni.
const UNUSED = ["fmtDateLong", "tukeyTable", "weekdayTrendCorrelationHtml", "hourCorrelationHtml"];

const T = [
  // haus
  ['<html lang="is">', '<html lang="en">'],
  ["Verðþróun hjá Krónunni – hækkanir og lækkanir á hverjum degi", "Price changes at Krónan – daily increases and decreases"],
  ["Sjáðu hvaða vörur hækka og lækka hjá Krónunni, verðsögu hverrar vöru og hvað gerist eftir verðfrystinguna. Uppfært daglega.", "See which products go up and down in price at the Icelandic grocery chain Krónan, each product's price history, and what happens after the price freeze. Updated daily."],
  ['rel="canonical" href="https://steinim00.github.io/Kronan-verdsaga/"', 'rel="canonical" href="https://steinim00.github.io/Kronan-verdsaga/index-en.html"'],
  ['og:url" content="https://steinim00.github.io/Kronan-verdsaga/"', 'og:url" content="https://steinim00.github.io/Kronan-verdsaga/index-en.html"'],
  ["is_IS", "en_US"], ["deilimynd-is.png", "deilimynd-en.png"],
  ["Línurit yfir verðþróun hjá Krónunni", "Chart of price changes at Krónan"],
  ['content="Verðþróun hjá Krónunni"', 'content="Price changes at Krónan"'],
  // slóðir
  ['{ overview: "yfirlit", extremes: "ofgar", stats: "tolfraedi", frozen: "fryst" }', '{ overview: "overview", extremes: "extremes", stats: "statistics", frozen: "frozen" }'],
  ['"#vara-"', '"#product-"'], ['"#flokkur-"', '"#category-"'],
  // talnasnið
  ['const DECIMAL = ",";', 'const DECIMAL = ".";'],
  ['"."); // þús', '","); // þús'], ['"," + frac', '"." + frac'], ['.toFixed(3).replace(".", ",")', ".toFixed(3)"], ["<0,001", "<0.001"],
  ["return `${d}. ${MONTH_NAMES[m - 1]}`;", "return `${d} ${MONTH_NAMES[m - 1]}`;"],
  ['["janúar","febrúar","mars","apríl","maí","júní","júlí","ágúst","september","október","nóvember","desember"]', '["January","February","March","April","May","June","July","August","September","October","November","December"]'],
  // rammi síðunnar
  ['class="wordmark" href="./"', 'class="wordmark" href="index-en.html"'], ["Verðþróun<small>hjá Krónunni<i>, dag frá degi</i></small>", "Price changes<small>at Krónan<i>, day by day</i></small>"],
  ["Leita að vöru…", "Search products…"], ["Leita að vöru", "Search products"], ["Velja dag", "Choose a day"], [">Dagatal<", ">Calendar<"],
  ["Fyrri mánuður", "Previous month"], ["Næsti mánuður", "Next month"],
  ["<span>M</span><span>Þ</span><span>M</span><span>F</span><span>F</span><span>L</span><span>S</span>", "<span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>"],
  ["Síðuhlutar", "Sections"], [">Yfirlit<", ">Overview<"], [">Fryst verð<", ">Frozen prices<"], [">Öfgar í verði<", ">Extremes<"], [">Tölfræði<", ">Statistics<"],
  ["Verðin í Krónunni, dag frá degi", "Prices at Krónan, day by day"],
  ['"Tímabil"', '"Period"'], [">Sólarhringur<", ">Day<"], [">Vika<", ">Week<"], [">Mánuður<", ">Month<"], ['"Röðun"', '"Sorting"'], [">Eftir %<", ">By %<"], [">Eftir kr.<", ">By kr<"],
  ["Sæki verðþróun flokks…", "Fetching category trend…"], ["Sæki verðsögu…", "Fetching price history…"], ["Sæki vöru…", "Fetching product…"], ["Sæki verð…", "Fetching prices…"],
  ["Mínar vörur", "My products"], ["Vöruflokkarnir", "Categories"], ["Síðan er óháð Krónunni og ekki á hennar vegum.", "This site is independent and not affiliated with Krónan."], ["`Meðalverðbreyting${base ? ` frá ${", "`Average price change${base ? ` since ${"], [", og fjöldi vara sem hækkuðu og lækkuðu ${", ", and the number of products that went up and down ${"], ["(af þeim 50 sem breyttust mest í hvora átt)", "(of the 50 that changed most in each direction)"], ['"engin vara breyttist"', '"no products changed"'], ["Sjá alla flokka", "Show all categories"],
  ["Þorsteinn heiti ég, viðskiptafræðingur og lærður ljósmyndari á bak við þessa síðu. Get mætt í viðtal með skömmum fyrirvara.", "I'm Þorsteinn, a business graduate and trained photographer, and I made this site. Available for an interview at short notice."],
  ["Ferilskráin", "My CV"], ["Nánar um mig", "More about me"], ["S: 772-8818", "Tel: +354 772-8818"], ['<a href="index-en.html">English</a>', '<a href="./">Íslenska</a>'],
  [/Hæ! Þorsteinn heiti ég[^<]*?API-kerfi Krónunnar\./, "Hi! I'm Þorsteinn, the mind behind this site. It shows how prices at Krónan change, both up and down, based directly on Krónan's API."],
  [/Ég er með BS í viðskiptafræði[^<]*?fyrirvara\./, "I have a BSc in business administration and am also a trained photographer. I'm available for an interview at short notice."],
  [/Ég er nokkuð hugmyndaríkur[^<]*?frá grunni\./, "I have plenty of ideas, some better than others. This site is a good example of one I built from scratch."],
  ['aria-label="Verðsaga"', 'aria-label="Price history"'], ['"Loka"', '"Close"'],
  // vara
  ["Hlekkur afritaður ✓", "Link copied ✓"], ["Afritaðu hlekkinn:", "Copy the link:"], ["Þessi vara fannst ekki.", "This product was not found."], ['"Vara "', '"Product "', 0], ['`Vara ${', '`Product ${', 0], ["Ekkert fannst", "No results"],
  ['label: "Allt"', 'label: "All"'], ["1 mán", "1 mo"], ["Ekki næg gögn fyrir línurit á þessu tímabili", "Not enough data for a chart in this period"],
  ["23. sept.", "23 Sept"],
  ["Lægsta verð sem sést hefur", "Lowest price seen"], ["Hæsta verð sem sést hefur", "Highest price seen"],
  ["Var á frystu verði til", "Price was frozen until"], ["(rauðar línur)", "(red lines)"], ["Fryst verð hjá Krónunni (rauð lína:", "Price frozen by Krónan (red line:"],
  ["Skoða vöruna hjá Krónunni ↗", "View at Krónan ↗"], ["Deila vöru", "Share product"], ["★ Í eftirlæti — fjarlægja", "★ In favourites — remove"], ["☆ Bæta í eftirlæti", "☆ Add to favourites"],
  ["Hagstofan: ", "Statistics Iceland: "], ["yearChangePercent)} á ári`", "yearChangePercent)} per year`"], ["<strong>Flokkurinn ", "<strong>Category "], ["% frá upphafi", "% since the start"], ["engin gögn ennþá", "no data yet"],
  ["Vörur sem breyttust", "Products that changed"], [">Hækkuðu (", ">Went up ("], [">Lækkuðu (", ">Went down ("], ["Engar vörur í þessum flokki breyttust á þessu tímabili.", "No products in this category changed in this period."],
  ["Vöruflokkur · meðalverðbreyting síðan", "Category · average price change since"], ['"upphaf"', '"the start"'],
  ["Meðaltal af verðbreytingu allra vara í flokknum miðað við fyrstu verðmynd — ekki opinber vísitala.", "Average price change of all products in the category since our first snapshot. Not an official index."],
  ["Samkvæmt Hagstofunni (opinber undirvísitala,", "According to Statistics Iceland (official sub-index,"], ["stig · mánaðarbreyting", "points · monthly change"], ["· ársbreyting", "· annual change"],
  // listar
  ["Varan var á þessu verði eða hærra síðustu 30 daga á undan, t.d. fyrir tilboð", "The product was at this price or higher in the previous 30 days, e.g. before an offer"], ["↩ aftur í fyrra verð", "↩ back to earlier price"],
  [">áður ${", ">was ${"], ["Engar breytingar", "No changes"], ["Sýna færri", "Show fewer"], ["Sjá fleiri", "Show more"], ["Engin gögn ennþá — fyrsta keyrslan safnar grunnverði, samanburður birtist daginn eftir.", "No data yet. The first run collects base prices and comparisons appear the next day."],
  [">Engin gögn<", ">No data<"], ["Ekki nóg gögn ennþá — kemur eftir nokkra daga", "Not enough data yet"], ["${it.changes} breytingar", "${it.changes} changes"], [">á ${it.days} dögum<", ">in ${it.days} days<"],
  ["Grunur um shrinkflation", "Possible shrinkflation"], ["Verðið á miðanum er óbreytt, en kílóverðið hækkaði samt — sem þýðir að pakkningin sjálf hefur líklega minnkað:", "The label price is unchanged but the price per kg went up, so the package has probably shrunk:"],
  ["— kg-verð upp ", "— price per kg up "], [" óbreytt)</li>", " unchanged)</li>"], ["...og ${alerts.length - 8} til viðbótar.", "...and ${alerts.length - 8} more."],
  ["Mestu hækkanir", "Biggest increases"], ["Mestu lækkanir", "Biggest decreases"], ["vörur hækkuðu${", "products went up${"], [", þar af fóru ${rd.returnedCount} aftur í fyrra verð", ", of which ${rd.returnedCount} returned to an earlier price"], ["vörur lækkuðu</p>", "products went down</p>"],
  ["Engar verðbreytingar síðasta sólarhringinn — hér er síðasta vika.", "No price changes in the last 24 hours, so here is the last week."],
  ["Ekki nóg gögn ennþá til að bera saman við síðustu viku — kemur eftir nokkra daga.", "Not enough data yet to compare with last week."], ["Ekki nóg gögn ennþá til að bera saman við síðasta mánuð — kemur eftir því sem sagan lengist.", "Not enough data yet to compare with last month."],
  ["Engin fyrri verðmynd til í þessum mánuði ennþá til að bera saman við — kemur á morgun.", "No earlier snapshot this month to compare with yet."], ['"Ekki nóg gögn ennþá."', '"Not enough data yet."'],
  ["Fann engin gögn fyrir þennan dag.", "No data found for this day."], ["Þetta er að taka lengri tíma en venjulega — netið gæti verið hægt eða óstöðugt.", "This is taking longer than usual. Your connection may be slow or unstable."],
  ["Ekki tókst að sækja gögnin. Athugaðu nettenginguna þína.", "Could not fetch the data. Check your internet connection."], ['class="retry-btn">Reyna aftur', 'class="retry-btn">Try again'],
  // klukkutímar (falinn hluti)
  [/Engar klukkutíma-athuganir skráðar[^<]*/, "No hourly checks recorded yet."], ["Engar verðbreytingar skráðar ${fmtDateShort(latestDay)} ennþá.", "No price changes recorded on ${fmtDateShort(latestDay)} yet."], ["Verðbreytingar eftir klukkustund", "Price changes by hour"], [/Athugað á klukkutíma fresti[^<]*/, "Checked hourly.\n        "], ["· kl. ${", "· ${"],
  // fryst verð
  ["`${label}: engin gögn`", "`${label}: no data`"],
  [", en kílóverðið er óbreytt hjá ${", ", but the price per kg is unchanged for ${"], ['"þeim öllum"', '"all of them"'], ['kgSame + " þeirra"', 'kgSame + " of them"'],
  ["hafa hækkað frá ${since}", "have gone up since ${since}"], ["hafa lækkað frá ${since}", "have gone down since ${since}"], ['"standa í stað"', '"are unchanged"'],
  ["Frystingunni átti að ljúka 31. desember en Krónan hefur framlengt hana. Þegar henni lýkur sýnir þessi síða hvaða vörur hækka.", "The freeze was due to end on 31 December, but Krónan has extended it. Once it ends, this page shows which products go up."],
  ['return "engin gögn"', 'return "no data"'], ['return "óbreytt"', 'return "unchanged"'], ['" á miða"', '" on the label"'], ["<br>kílóverð óbreytt", "<br>price per kg unchanged"],
  ["Frá lokum frystingar (", "Since the freeze ended ("], ["Verð á miða frá ${base}", "Label price since ${base}"], ["Kílóverð frá ${base}", "Price per kg since ${base}"], ["Verð við frystingu hjá Krónunni (", "Krónan's price at the freeze ("],
  ["2 dögum fyrr, miði (", "2 days before, label ("], ["2 dögum fyrr, kílóverð", "2 days before, price per kg"], ["Hækkanir: ${", "Increases: ${"], ["Lækkanir: ${", "Decreases: ${"],
  ["Engin vörunúmer með frystu verði fundust ennþá.", "No products with frozen prices found yet."],
  ["Heimild: <a", "Source: <a"], ["Smelltu á vöru til að sjá verðsöguna.", "Click a product to see its price history."], ["Mesta breyting", "Biggest change"], ["Verðfrystingin<", "The price freeze<"], ["Verðin uppfærast daglega.", "Prices are updated daily."], ["Listinn sækist daglega.", "The list is fetched daily."],
  ["Sía eftir nafni eða vörunúmeri…", "Filter by name or product number…"], ["Allir flokkar", "All categories"], ['aria-label="Flokkur"', 'aria-label="Category"'], ['aria-label="Raða"', 'aria-label="Sort"'],
  ["Mest hækkun eftir frystingu (%)", "Biggest increase after the freeze (%)"], [">Nafn<", ">Name<"], ["Mest hækkun (%)", "Biggest increase (%)"], ["Mest lækkun (%)", "Biggest decrease (%)"], ["Flestar hækkanir", "Most increases"], ["Flestar lækkanir", "Most decreases"],
  ["Fela vörur á sama verði og 23 Sept", "Hide products at the same price as on 23 Sept"], ["Aðeins vörur sem hafa hækkað eftir frystingu", "Only products that went up after the freeze"], ["vörur sýndar", "products shown"], ["Engar vörur passa við síuna.", "No products match the filter."],
  ["Sýna fleiri (${items.length - frozenLimit} eftir)", "Show more (${items.length - frozenLimit} left)"],
  [">Ódýrast<", ">Cheapest<"], [">Dýrast<", ">Most expensive<"], ["Óstöðugustu verðin", "Most volatile prices"],
  // forsíðutölur og fyrirsagnir
  ["Meðalbreyting á mánuði", "Average change in a month"], ['" (áætlað)"', '" (estimated)"'], ["Meðaltal % breytingu yfir öll samanburðarhæf vörunúmer síðasta mánuð (óbreyttar vörur teljast sem 0%) — ekki opinber tala", "Average % change across all comparable products in the last month (unchanged products count as 0%). Not an official figure"],
  ["Matvælavísitala Hagstofunnar á mánuði, ${fmtCpiPercent(food.yearChangePercent)} per year", "Official food price index in a month, ${fmtCpiPercent(food.yearChangePercent)} in a year"],
  ['"síðasta sólarhring"', '"in the last 24 hours"'], ['"síðustu viku"', '"in the last week"'], ['"síðasta mánuð"', '"in the last month"'], ['["increasedCount", "hækkuðu"]', '["increasedCount", "went up"]'], ['["decreasedCount", "lækkuðu"]', '["decreasedCount", "went down"]'], ["</b>vörur ${w}", "</b>products ${w}"],
  ["} upp um ${fmtNum(top.pct, 1)}% frá ${", "} up ${fmtNum(top.pct, 1)}% since ${"], ["Svona hefur meðalverðið breyst í vöruflokkunum. Smelltu á flokk til að sjá þróunina.", "How average prices have changed by category. Click a category to see its trend."],
  ["Flokkarnir frá ${", "Categories since ${"], ['"Hækkaði mest í krónum"', '"Biggest rise in ISK"'], ['"Lækkaði mest í krónum"', '"Biggest drop in ISK"'],
  ["<span>úr ${fmtNum(it.priceBefore)} í ${", "<span>from ${fmtNum(it.priceBefore)} to ${"],
  ['"Kílóverðið hækkaði um"', '"Price per kilo went up"'], ['"Kílóverðið lækkaði um"', '"Price per kilo went down"'], ['"Hækkaði um"', '"Went up"'], ['"Lækkaði um"', '"Went down"'],
  ['${byKilo ? "Sama kílóverð" : "Sama verð"} frá ${', '${byKilo ? "Same price per kilo" : "Same price"} since ${'], ["}, var áður ${", "}, previously ${"],
  ['["Fryst verð", "Vörurnar sem Krónan segir að haldi sama verði, bornar saman við raunverulegt verð."]', '["Frozen prices", "The products Krónan says will keep the same price, compared with their actual prices."]'],
  ["Vörurnar sem Krónan segir að haldi sama verði að minnsta kosti til og með ${freezeEnd}, bornar saman við raunverulegt verð.", "The products Krónan says will keep the same price until at least ${freezeEnd}, compared with their actual prices."],
  ['["Ódýrast, dýrast og óstöðugast", "Vörurnar á endum verðbilsins og þær sem skipta oftast um verð."]', '["Cheapest, dearest and most volatile", "The products at each end of the price range, and those that change price most often."]'],
  ['["Hvaða vikudaga breytast verðin?", "Allar skráðar hækkanir og lækkanir, flokkaðar eftir vikudegi."]', '["Which weekdays do prices change?", "All recorded increases and decreases, by day of the week."]'],
  ["Hvað gerðist eftir verðfrystinguna?", "What happened after the price freeze?"], ["Vörurnar sem Krónan sagði að héldu sama verði til og með ${freezeEnd}, og hvað þær kosta núna.", "The products Krónan said would keep the same price until ${freezeEnd}, and what they cost now."],
  // tölfræði
  [">Hækkanir</span>", ">Increases</span>"], [">Lækkanir</span>", ">Decreases</span>"],
  ['name.toLowerCase().replace(/dagur$/, "dögum")', 'dayName(name) + "s"'], ['"Nær engar" : "Fæstar"} hækkanir mælast á ${', '"Almost no" : "The fewest"} increases are recorded on ${'],
  ["Þá hafa mælst ${fmtNum(q.up)} hækkanir af ${fmtNum(totalUp)}.", "Only ${fmtNum(q.up)} of ${fmtNum(totalUp)} increases were recorded then."], ["Bæði hækkanir (${fmtNum(u.up)}) og lækkanir (${fmtNum(d.down)}) mælast oftast á ${", "Both increases (${fmtNum(u.up)}) and decreases (${fmtNum(d.down)}) are most often recorded on ${"], ["Hækkanir mælast oftast á ${", "Most increases are recorded on ${"], [" og lækkanir á ${", " and most decreases on ${"],
  ["Verðin eru sótt einu sinni á dag, oftast að morgni. Breyting sem mælist á sunnudegi getur því hafa orðið á laugardegi.", "Prices are collected once a day, usually in the morning, so a change recorded on a Sunday may have happened on the Saturday."], ["Fyrir tölfræðinörda", "For statistics nerds"], ["Engin tölfræði til ennþá.", "No statistics yet."],
  ["dagar í gagnasafninu", "days in the dataset"], ["hækkanir skráðar", "increases recorded"], ["lækkanir skráðar", "decreases recorded"], 
  [/p-gildin bera hvern dag saman[^<]*?úrskurð\./, 'The p-values compare each day with all the other days combined (Welch t-test). Red and bold means that day differs significantly (p &lt; 0.05). "p (total)" tests the overall number of changes that day, regardless of direction. This is not corrected for multiple comparisons, so treat it as a hint, not a verdict.'],
  ["<th>Vikudagur</th><th>Dagar</th><th>▲ fjöldi</th><th>▼ fjöldi</th>", "<th>Weekday</th><th>Days</th><th>▲ count</th><th>▼ count</th>"], ["p (samtals)", "p (total)"],
  ["ANOVA-próf", "ANOVA test"], ['"hækkunarhlutfalli"', '"share of increases"'], ['"lækkunarhlutfalli"', '"share of decreases"'], ["Fela ítarlegri tölur", "Hide detailed figures"], ["Sjá ítarlegri tölur", "Show detailed figures"],
  ["<th>Vikudagur</th><th>n</th><th>Meðaltal</th>", "<th>Weekday</th><th>n</th><th>Mean</th>"], ["Frelsisgráður (milli/innan)", "Degrees of freedom (between/within)"], ["Kvaðratsumma milli hópa", "Sum of squares between groups"], ["Kvaðratsumma innan hópa", "Sum of squares within groups"], ["Meðalkvaðratsumma milli", "Mean square between"], ["Meðalkvaðratsumma innan", "Mean square within"], ["Fjöldi mælinga", "Observations"], ["Fjöldi hópa", "Groups"],
  [/ekki nóg gögn ennþá — vantar a\.m\.k\.[^<]*/, "not enough data yet.\n      "], ["engin dreifni innan hópa", "no variance within groups"],
  ["Marktækur munur á ${label} eftir vikudegi (p < 0,05).", "Significant difference in ${label} by weekday (p < 0.05)."], ["Enginn marktækur munur á ${label} eftir vikudegi (p ≥ 0,05) — munurinn sem sést gæti verið tilviljun.", "No significant difference in ${label} by weekday (p ≥ 0.05). What you see could be chance."],
  ["Marktækur munur á ${label} eftir vikudegi.", "Significant difference in ${label} by weekday."], ["Enginn marktækur munur á ${label} eftir vikudegi.", "No significant difference in ${label} by weekday."],
];

let html = await readFile(new URL("index.html", root), "utf-8");
for (const name of UNUSED) {
  html = html.replace(new RegExp(`  function ${name}\\([\\s\\S]*?\\n  }\\n`), "");
}
const missing = [];
for (const [is, en, min = 1] of T) {
  const parts = html.split(is);
  if (parts.length - 1 < min) missing.push(String(is));
  html = parts.join(en);
}
html = html.replace("CATEGORY_LABELS = {}, DAY_LABELS = {}", () => `CATEGORY_LABELS = ${JSON.stringify(CATEGORIES)}, DAY_LABELS = ${JSON.stringify(DAYS)}`);

// Er einhver íslenska eftir utan athugasemda? Nöfn og lyklar úr gögnunum mega standa.
const left = html
  .replace(/<!--[\s\S]*?-->|\/\*[\s\S]*?\*\//g, "")
  .split("\n")
  .map((l) => l.replace(/(^|\s)\/\/\s.*$/, ""))
  .filter((l) => !/CATEGORY_LABELS = \{"|<path d=".*',$|\.replace\(\/[áóö]\/g|const fold = |"Óskilgreint"|"Óflokkað"/.test(l))
  .filter((l) => /[áéíóúýþæöðÁÉÍÓÚÝÞÆÖÐ]/.test(l.replace(/Krónan('s)?|Þorsteinn( Magnússon)?|Íslenska/g, "")));

if (missing.length || left.length) {
  console.error("Fannst ekki í index.html:", missing, "\nÓþýtt:", left);
  process.exit(1);
}
await writeFile(new URL("index-en.html", root), html);
console.log("index-en.html uppfærð.");
