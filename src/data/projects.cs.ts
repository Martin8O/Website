import type { Project } from './projects'

/**
 * Czech copy overlay for the Work items (C2 – bilingual site). Only copy +
 * per-language links live here (the Bitcoin article has two DIFFERENT
 * articles, not one translated page); ids/order/window hints stay
 * single-sourced on the EN `PROJECTS`; `projectsFor('cs')` merges this.
 */
export type ProjectCopy = Partial<Pick<Project, 'name' | 'tagline' | 'status' | 'link'>>

export const PROJECT_COPY_CS: Record<string, ProjectCopy> = {
  'moje-cesta': {
    name: 'Moje cesta ke zdraví',
    tagline:
      'Web dokumentující, jak jsem se sám uzdravil z ulcerózní kolitidy – můj první skutečný web. Vytvořeno v roce 2015.',
  },
  rrcentrum: {
    tagline:
      'Web pro regenerační a rehabilitační centrum dvou fyzioterapeutek. Vytvořeno v roce 2022, v roce 2026 ho nahradil web RR Fyzio centrum – odkaz otevře archivovaný původní web.',
  },
  'bitcoin-article': {
    name: 'Poznejte Bitcoin',
    tagline: 'Podrobný úvod do Bitcoinu – (r)evoluce ve světě peněz.',
    link: {
      href: 'https://medium.seznam.cz/clanek/c-m-poznejte-bitcoin-r-evoluci-ve-svete-penez-49909',
      display: 'medium.seznam.cz',
    },
  },
  'due-deck': {
    tagline: 'Přehled záruk, pojistek, smluv a termínů. Běží celý ve vašem prohlížeči; data neopustí vaše zařízení.',
  },
  'wealth-deck': {
    tagline:
      'Sada osobních finančních kalkulaček (hypotéka, spoření, penze, růst investic i výnos) s okamžitými grafy pro každé finanční rozhodnutí. Běží celá ve vašem prohlížeči; data neopustí vaše zařízení.',
  },
  'rand-pulse': {
    tagline: 'Elegantní generátor náhody pro rychlá rozhodnutí a inspiraci.',
  },
  'strc-check': {
    tagline:
      'Experimentální rizikový dashboard pro variabilní prioritní akcii STRC „Stretch“ od Strategy: sleduje cenu vůči paritě, dividendový výnos a amplifikaci.',
  },
  clearfeed: {
    tagline:
      'Rozšíření pro Chrome (MV3), které tiše skryje témata, jež nechcete vídat: politiku, drby, spoilery, sport, krypto, napříč zpravodajstvím i feedy. 16 jazyků, 100% lokálně, žádné sledování.',
    status: 'Zatím není ve store',
  },
  tenovice: {
    name: 'Těnovice',
    tagline:
      'Dvojjazyčná sbírková aplikace pro buddhistické retreatové centrum Těnovice. Živá kalkulačka příslibů, která ukazuje dopad na cíl, anonymní veřejné přísliby a úpravy přes účet, celé na serverless AWS stacku.',
  },
  registrace: {
    tagline:
      'Dvojjazyčná (CZ/EN) platforma pro registrace na akce 25 buddhistických center: ceny počítané na serveru, samoobslužné přihlášky, potvrzovací e-maily a administrace podle rolí.',
  },
  'rl-lab': {
    tagline:
      'Trénujte, sledujte a hrajte proti AI: od CartPole po Atari, fyziku, Doom i deskové hry. 9 algoritmů ve více než 100 prostředích; Data Lab přidává výzkumné metriky, seed sweepy a exporty na jedno kliknutí.',
    status: 'Běží lokálně — bez hostované ukázky',
  },
  brainquest: {
    tagline:
      'Mění znalostní trezor v Obsidianu v učební hru ve stylu Duolinga: rozložené opakování (FSRS), strom dovedností a AI tutor.',
    status: 'Portuji na Android',
  },
  unplottable: {
    tagline:
      'Román o 124 642 slovech ze světa Harryho Pottera, který napsala AI. Nejdřív jsme postavili systém: příručku všeho, co v tom světě platí, tabulku párující každou zasetou stopu s kapitolou, kde se vysvětlí, a kontrolu, kterou musela projít každá kapitola. Anglicky na 54 promptů, rusky jedním během na pozadí s 83 agenty. Nekomerční fanouškovské dílo.',
  },
  'den-ktery-se-nestal': {
    tagline:
      'Původní sci-fi román o 53 470 slovech, který napsala AI rovnou česky – za dva dny a tři zadání. Úřednická sci-fi: verifikátorka Ústavu retrospekce měří, co z minulosti je doložitelné, dokud se se záznamem nerozejde jediná věc – její vlastní vzpomínka. Unplottable si svět vypůjčila; tenhle si musel každé pravidlo nejdřív vymyslet a pak ho dodržet – a v repozitáři leží celý stroj, který na to dohlížel.',
  },
  'out-of-their-minds': {
    tagline:
      '«Не в своём уме» – romantická komedie o 108 423 slovech ze světa Harryho Pottera, kterou napsala AI rovnou rusky, bez překladu a s názvoslovím ruských vydání. Dvě děti v pěstounské péči špatně přeloží starý obřad a do léta není v Británii nikdo ve svém vlastním těle. Třicet pět kapitol a každou od začátku do konce přečetl nezávislý recenzent, než mohla zůstat. Nekomerční fanouškovské dílo.',
  },
  bourky: {
    name: 'Bouřkový hlídač',
    tagline:
      'Varování před bouřkami a přívalovými dešti nad Kolínem až tři hodiny předem – webová stránka a oznámení skrze Telegram bota. Sedm předpovědních modelů a radar ČHMÚ jako dva samostatné zdroje.',
  },
  kiteseason: {
    tagline:
      'Vyplatí se dnes vyrazit na vodu, a s jakým kitem? Aplikace porovná šest meteorologických modelů pro lagunu Lo Stagnone na Sicílii a odpoví jednou větou: kdy to pojede, jak silně bude foukat a který kite z vaší výbavy si vzít podle váhy, prkna a zkušeností. K tomu podrobná předpověď hodinu po hodině na 24 hodin až tři dny, přehled celého týdne a upozornění na vítr od břehu či nárazy. Celá aplikace je jediný soubor HTML, bez serveru.',
  },
  rrfyzio: {
    tagline:
      'Nový web fyzioterapeutického a masážního centra v Kolíně po změně názvu, loga i domény – postavený znovu od základu místo webu, který jsem mu udělal v roce 2022, a bez ztráty jediné adresy, kterou už znaly vyhledávače. Kresba těla odpoví na otázku „Kde vás to bolí?“ terapiemi i lidmi, kteří s tím pomohou; každá terapie má vlastní stránku a dárkový poukaz se objedná formulářem. Statický a rychlý, bez cookies a bez sledování.',
  },
  edmultitool: {
    tagline:
      'Švýcarský nůž pro vesmírnou hru Elite Dangerous: trasy, obchod, služby, vybavení, politika, statistiky, výnosy i mise – napříč celou věrnou kopií simulované Mléčné dráhy.',
  },
  rodokmen: {
    tagline:
      'Rodinná historie poskládaná z českých a moravských matrik, z náhrobků i ze vzpomínek rodiny. Každý údaj má poznamenaný svůj zdroj – u matriky až po konkrétní stránku. Rodina ožívá v rodinném stromu se všemi předky i potomky, ve vějíři předků, na mapě i na časové ose. Skutečná rodina má vlastní web jen pro příbuzné, za přihlášením; veřejná ukázka předvádí vymyšlenou.',
  },
  talksubs: {
    tagline:
      'Aplikace pro Windows, která z nahrávek anglických přednášek udělá časované titulky – šablonu pro překladatele nebo hotové anglické titulky – celé na vašem vlastním počítači. Moderní model řeči načasuje každé slovo, titulky dodrží profesionální pravidla pro délku a rychlost čtení a vestavěný editor se zvukovou křivkou je umožní zkontrolovat, opravit i přeložit přímo při poslechu. Nic se nikam neodesílá a vše, co si aplikace uchovává, je zamčené k vašemu účtu ve Windows.',
  },
  kuchyne: {
    tagline:
      'Ukázkový web pro truhlářství, které dělá kuchyně na míru; firma na něm, její jméno i kontakty jsou smyšlené. Otevírá ho animace vyrenderovaná v Blenderu: prázdná místnost, pak ze stran přilétají desky ve čtyřech vrstvách a samy se složí v hotovou kuchyň – u každého dílu je ověřené, že dosedne přesně a nikdy neprojde zdí. Telefony mají vlastní verzi na výšku.',
  },
  alexstudy: {
    tagline:
      'Nový web lektorky, která online učí angličtinu a ruštinu dospělé i firmy, místo jejího starého webu na WordPressu: stejný obsah, nový vzhled a web, který je rychlý, bezpečný a dobře se najde ve vyhledávačích. Tři jazyky (čeština, angličtina, ruština) a bezplatný adaptivní test úrovně angličtiny přímo v prohlížeči; jeden poptávkový formulář, bez cookies a bez sledování.',
  },
  trellis: {
    tagline:
      'Z jediné fotky otexturovaný 3D model a soubor pro 3D tisk, lokálně na jedné GPU a zcela offline. Vlastní GUI: pět úrovní kvality od minutového náhledu po Max (až 10 minut), živý průběh, tři pokusy vedle sebe, předělání jedné vyznačené části beze změny zbytku, odlehčená kopie pro web a dávky více modelů za sebou, třeba přes noc. Staví na open-source základech TRELLIS.2 od Microsoftu.',
  },
  games: {
    name: 'Souostroví her',
    tagline:
      '40+ her, 650+ úrovní, 10 jazyků. Jedenáct 3D ostrovů, které se hrají rovnou v prohlížeči: vláčky, závody nočním městem, záchrana ve vesmíru, ponorka v hlubinách, kulička v oblacích, logické hlavolamy a více než 2 miliony šachových puzzle. Děti si při hraní procvičí počítání, písmena, hodiny i první programování a u těžších logických her se zapotí i dospělí.\nOvládání dotykem, klávesnicí i herním ovladačem. Zdarma, bez reklam a bez registrace.',
    link: { href: 'https://hry.svobodamartin.dev', display: 'hry.svobodamartin.dev' },
  },
  eponk: {
    tagline:
      'Program pro truhláře, který dovede kuchyň nebo skříň od plánu místnosti až do dílny. Změníte jeden rozměr a přizpůsobí se 3D pohled, kusovník, řezný plán, výkresy i cena. Krok za krokem ukáže, jak se která skříňka skládá, a na jedno kliknutí nakreslí realistický obrázek pro zákazníka. Funguje bez internetu. Odkaz ho otevře přímo v prohlížeči, s vymyšlenými zakázkami a průvodcem o 48 zastaveních; jen zálohy, předávání do Optimiku a obrázky přes Blender potřebují instalaci.',
  },
  'this-site': {
    name: 'Tento web',
    tagline:
      'Scrollytelling web, kterým právě procházíte. Od prázdné složky k živému nasazení do produkce za 4 dny, pak plnohodnotná 3D verze (s vlastním animačním studiem) za dalších 6 dní.',
  },
}
