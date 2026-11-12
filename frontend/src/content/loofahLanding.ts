import type { IconName } from '../components/icons/Icon';
import type { FunnelComparisonContent, FunnelFaqContent } from '../types/funnel';
import type { LoofahPackageDef } from '../services/loofahOffers';
import { LOOFAH_BATH_SLUG, LOOFAH_KITCHEN_SLUG } from './loofahProducts';

/**
 * Content for the loofah-sponge funnel (LoofahLandingPage.tsx and its
 * section components) — same "not CMS-driven yet, lives in code for fast
 * iteration" status miswakLanding.ts's own docblock describes. Grounded in
 * EGEXO's two reference products (translated from wholesale to retail
 * tone) and a detailed benefit review the user supplied, which cross-
 * checked Bulgarian/international manufacturer pages, dermatology
 * guidance (AAD, Cleveland Clinic) and the one relevant study found
 * (University of Bonn, on microplastic shedding from synthetic kitchen
 * sponges) against popular but unsupported claims. Only claims that review
 * called defensible are asserted here; claims it flagged as unsupported
 * (cellulite removal, collagen release, detox, "naturally antibacterial",
 * universally faster drying/longer life, water/detergent savings) are
 * explicitly denied in the FAQ instead of repeated - no fabricated
 * clinical citations (unlike Miswak's real PubMed-backed claims, loofah
 * has none to cite here, so `sources` stays empty throughout).
 *
 * ONE unified page, not two tabs/pages: both sponge varieties (round
 * kitchen scrubber, raw loofah with rope) are presented together as two
 * varieties of "the sponge" - like Miswak's own pack-size variants are
 * varieties of one product - rather than switching the whole page's
 * content by an active model. Only the purchase panel's selector and the
 * gallery/price/reviews that follow a specific pick are variety-aware;
 * every other section (benefits, comparison, origin, how-to-use, FAQ)
 * is single, shared content covering household, bathing and other
 * cosmetic benefits together, per explicit request.
 */

/** The umbrella identity for the unified page - shown as the <h1>/SEO title regardless of which variety is currently selected in the purchase panel. */
export const loofahProductTitle = 'Естествена луфа гъба';

export const loofahSeo = {
  metaTitle: 'Естествена луфа гъба | Smisul',
  metaDescription: '100% естествена луфа - за дома, кухнята и тялото. Без пластмаса, напълно биоразградима. Две разновидности: кръгла гъба за съдове и луфа с въженце за баня.',
  ogTitle: 'Естествена луфа гъба',
  ogDescription: '100% естествена луфа - за дома, кухнята и тялото. Без пластмаса, напълно биоразградима.',
};

export const loofahTagline =
  '100% естествена луфа - за дома, кухнята и тялото. Без пластмаса, напълно биоразградима.';

export const loofahTrustBullets: string[] = [
  '0% пластмаса',
  '100% естествена',
  'биоразградима',
  'омеква при намокряне',
  'нежен пилинг за кожата',
  'по-мека от метална гъба',
];

/**
 * The two real varieties (separate backend Products - see
 * [[feedback_build_real_separate_entities]]) and their own pack-size
 * tiers, grouped under a shared label for the unified selector
 * (resolveLoofahUnifiedEntries in services/loofahOffers.ts). Order here is
 * the display order: kitchen variety's 3 tiers, then the bath variety's 3.
 */
export const loofahVarieties: { slug: string; typeLabel: string; packages: LoofahPackageDef[] }[] = [
  {
    slug: LOOFAH_KITCHEN_SLUG,
    typeLabel: 'Кръгла гъба за съдове',
    packages: [
      { packSize: 1, detail: '1 бр.', valueLabel: 'За да я изпробваш', buttonText: 'Добави в количката' },
      { packSize: 2, detail: '2 бр.', valueLabel: 'Чифт за кухнята', buttonText: 'Добави в количката' },
      { packSize: 3, detail: '3 бр.', valueLabel: 'Запас за месеци напред', buttonText: 'Добави в количката', badge: 'НАЙ-ДОБРА ЦЕНА' },
    ],
  },
  {
    slug: LOOFAH_BATH_SLUG,
    typeLabel: 'Луфа с въженце за баня',
    packages: [
      { packSize: 1, detail: '1 бр.', valueLabel: 'За да я изпробваш', buttonText: 'Добави в количката' },
      { packSize: 2, detail: '2 бр.', valueLabel: 'Една за баня, една в резерв', buttonText: 'Добави в количката' },
      { packSize: 3, detail: '3 бр.', valueLabel: 'Запас за месеци напред', buttonText: 'Добави в количката', badge: 'НАЙ-ДОБРА ЦЕНА' },
    ],
  },
];

/**
 * Origin/history/production story — shared across both varieties (same
 * plant, same grower). Grounded in general research on the Luffa plant
 * (genus in the cucumber/gourd family, Southeast Asian origin, c. 2000
 * years of use as a dried sponge in Egypt and Asia, commercial cultivation
 * since Japan started exporting it in the early 1890s) and in our
 * Egyptian grower's own description of its process (Nile Delta farms, sun
 * + machine drying, a wash step with no bleaching, hand-checked quality
 * before cutting).
 */
export const loofahHistory = {
  eyebrow: 'Произход',
  title: 'От лоза до гъба за дома',
  intro:
    'Луфата (Luffa) е вид лоза от семейство тиквови, за която се смята, че произхожда от Югоизточна Азия. Изсушените ѝ влакнести плодове се използват като гъба в Египет и Азия от близо две хилядолетия, а в края на XIX век Япония поставя началото на търговското ѝ отглеждане за износ. Днес естествената луфа е устойчива, биоразградима алтернатива на синтетичните гъби.',
};

export interface LoofahProductionStep {
  title: string;
  body: string;
}

export const loofahProductionSteps: LoofahProductionStep[] = [
  { title: 'Отглеждане', body: 'Луфата расте на лози по собствени и партньорски ферми в делтата на Нил, Египет.' },
  { title: 'Прибиране', body: 'Плодовете се берат узрели и изсъхнали на лозата, за да се оформят здрави влакна.' },
  { title: 'Сушене', body: 'Съчетание от силно египетско слънце и машинно сушене, според нуждата.' },
  { title: 'Измиване', body: 'Влакната се измиват старателно, без избелване, за да се отстрани остатъчната растителна материя.' },
  { title: 'Проверка и рязане', body: 'Всяка партида се проверява на ръка за цвят, дупки, размер и сухота, преди да бъде нарязана в крайната си форма.' },
];

export interface LoofahSpec {
  icon: IconName;
  title: string;
  text: string;
}

/** Facts true of both varieties - same plant, same grower. */
export const loofahSharedSpecs: LoofahSpec[] = [
  { icon: 'globe', title: 'Произход', text: 'Отглеждана и обработена в делтата на Нил, Египет.' },
  { icon: 'leaf', title: 'Материал', text: '100% естествени влакна от растението луфа (Luffa aegyptiaca).' },
];

export interface LoofahVarietySpec {
  typeLabel: string;
  size: string;
  accessory: string;
}

/** What differs between the two varieties - shown as its own small comparison row right under the shared facts above. */
export const loofahVarietySpecs: LoofahVarietySpec[] = [
  { typeLabel: 'Кръгла гъба за съдове', size: 'Диаметър около 10 см, двустранна подложка.', accessory: 'Каишка от 100% памук за окачване.' },
  { typeLabel: 'Луфа с въженце за баня', size: 'Цяло парче с дължина около 18 см.', accessory: 'Въженце от 100% памук за окачване.' },
];

export interface LoofahAudienceClaim {
  /** Built-in Icon.tsx glyph (no bespoke icon graphics exist for loofah yet, unlike Miswak's custom SVGs) — see AudienceClaimsSection rendering <Icon name={claim.icon} /> instead of an <img>. */
  icon: IconName;
  title: string;
  body: string;
  /** Always empty for now — no real study backs these claims (unlike Miswak's real PubMed citations); kept as a field for parity/future use. */
  sources: { url: string; label: string }[];
}

export const loofahAudienceHeader = {
  eyebrow: 'Защо луфа',
  title: 'Естествена алтернатива - за дома и за тялото',
  intro: 'Едно растение, много предимства - в кухнята, в банята и отвъд тях.',
};

/**
 * One merged set covering household, bathing and other cosmetic benefits
 * together, per explicit request - not split behind a model tab. Narrowed
 * to the claims a careful review of manufacturer pages, dermatology
 * guidance (AAD, Cleveland Clinic) and the one relevant study found
 * (University of Bonn, on microplastic shedding from synthetic kitchen
 * sponges) actually supports - deliberately excludes popular but
 * unsupported claims seen elsewhere (cellulite removal, collagen release,
 * detox, "naturally antibacterial", faster drying/longer life as a
 * universal property) rather than repeating them.
 */
export const loofahAudienceClaims: LoofahAudienceClaim[] = [
  {
    icon: 'leaf',
    title: 'Растителни влакна, не животински',
    body: 'За разлика от морската гъба, луфата е изцяло растителен продукт - естествена, възобновяема алтернатива за хора, които предпочитат материал без животински произход.',
    sources: [],
  },
  {
    icon: 'no-plastic',
    title: 'Продукт без пластмаса',
    body: 'Нашата луфа и памучните ѝ аксесоари (каишка/въженце) са изцяло без пластмасови части. Проучване на Университета в Бон потвърждава, че пластмасовите кухненски гъби отделят микропластмаси при употреба - чистата луфа премахва точно този източник.',
    sources: [],
  },
  {
    icon: 'recycle',
    title: 'Компостируема',
    body: 'Луфата и памучната ѝ каишка/въженце се компостират напълно след употреба - за разлика от синтетичните гъби и пуфове, които отнемат десетилетия да се разградят.',
    sources: [],
  },
  {
    icon: 'sparkle',
    title: 'Омеква и става гъвкава при намокряне',
    body: 'Сухата луфа е твърда, но бързо омеква при накисване - по-лесно обхваща извити съдове, чаши и прибори, както и тялото при къпане.',
    sources: [],
  },
  {
    icon: 'shield',
    title: 'Практично ежедневно почистване',
    body: 'Влакната почистват ефективно съдове и тенджери, без агресивното надраскване на металните гъби. Това не е универсална гаранция за всяка повърхност - при незалепващи покрития, акрил и полирани повърхности тествайте първо на незабележимо място.',
    sources: [],
  },
  {
    icon: 'heart',
    title: 'Механично ексфолиране за по-гладка кожа',
    body: 'Механичното отстраняване на повърхностни мъртви клетки е реалната козметична полза на луфата - кожата може да се усеща по-гладка на допир. Не е нужно да се използва повече от два пъти седмично.',
    sources: [],
  },
];

export interface LoofahHowToUseStep {
  title: string;
  body: string;
}

/**
 * One generic ritual covering both uses - kitchen and bath - rather than
 * two separate tracks. Care steps follow Cleveland Clinic's guidance on
 * natural loofah use (no more than twice a week on the body, full drying
 * outside the humid shower area, weekly cleaning, replacement roughly
 * every 3-4 weeks) rather than the vaguer "every few weeks" estimate this
 * copy used before that research was supplied.
 */
export const loofahHowToUse: { title: string; subtitle: string; steps: LoofahHowToUseStep[] } = {
  title: 'Накисни. Използвай. Простри.',
  subtitle: 'Един лесен ритуал - за кухнята и за тялото.',
  steps: [
    { title: 'НАКИСНИ', body: 'Преди първа употреба накисни луфата във вода, за да омекне.' },
    { title: 'ИЗПОЛЗВАЙ', body: 'За съдове - измивай с препарат, както обикновена гъба. За тяло - с лек натиск, не повече от 2 пъти седмично; не я използвай на лице, интимни части или наскоро обръсната кожа.' },
    { title: 'ИЗПЛАКНИ', body: 'Изплакни обилно след всяка употреба.' },
    { title: 'ПРОСТРИ', body: 'Остави да изсъхне напълно на проветриво място, извън влажната зона на банята или мивката.' },
    { title: 'ПОДМЕНИ', body: 'Почиствай веднъж седмично и подменяй на около 3-4 седмици редовна употреба, по-рано при мухъл или неприятна миризма.' },
  ],
};

/**
 * Reuses FunnelComparisonContent's exact field names (miswak_label/
 * brush_label/miswak_value/brush_value) so the shared ComparisonSection
 * component works completely unmodified for loofah too — "miswak_*" here
 * just means "our product" column, "brush_*" means "the alternative"
 * column; the field names are internal plumbing, never shown to shoppers.
 * Rows cover both the kitchen and the bathing/cosmetic use case together.
 */
export const loofahComparison: FunnelComparisonContent = {
  title: 'Естествена луфа срещу синтетични алтернативи',
  miswak_label: 'Нашата естествена луфа',
  brush_label: 'Синтетични гъби и пуфове',
  rows: [
    { label: 'Без пластмаса', miswak_value: '✓', brush_value: '✕' },
    { label: '100% биоразградима (вкл. аксесоара)', miswak_value: '✓', brush_value: '✕' },
    { label: 'Не отделя пластмасови частици при износване', miswak_value: '✓', brush_value: '✕' },
    { label: 'По-мека от стоманена тел*', miswak_value: '✓', brush_value: '✕' },
    { label: 'Механично ексфолиране за по-гладка кожа', miswak_value: '✓', brush_value: 'обикновено по-груб' },
    { label: 'Може да се реже и оформя според нуждата', miswak_value: '✓', brush_value: '✕' },
  ],
  closing: '* Тествай върху малка площ преди първа употреба на деликатни покрития.',
};

export const loofahFaq: FunnelFaqContent = {
  title: 'Въпроси за естествената луфа',
  items: [
    {
      question: 'Безопасна ли е за съдове с незалепващо покритие?',
      answer: 'Луфата е по-мека от стоманена тел, но „не драска“ не е универсална гаранция за всяка повърхност - при незалепващи покрития, акрил и полирани повърхности тествайте първо на незабележимо място.',
      attachment_url: '',
      attachment_label: '',
    },
    {
      question: 'Колко често мога да я използвам за тяло?',
      answer: 'Не е нужно да се използва повече от 2 пъти седмично. При чувствителна, възпалена или наскоро обръсната кожа изчакайте и започнете по-внимателно.',
      attachment_url: '',
      attachment_label: '',
    },
    {
      question: 'Безопасна ли е за лице или интимни части?',
      answer: 'Не препоръчваме употреба на лицето или интимните части - кожата там е по-чувствителна и изисква по-нежни средства.',
      attachment_url: '',
      attachment_label: '',
    },
    {
      question: 'Подобрява ли кръвообращението или намалява ли целулита?',
      answer: 'Не - пилингът премахва мъртви клетки и оставя кожата по-гладка на допир, но няма клинични доказателства за ефект върху кръвообращението или целулита.',
      attachment_url: '',
      attachment_label: '',
    },
    {
      question: 'Отделя ли колаген или детоксикира ли кожата?',
      answer: 'Не - това са разпространени, но недоказани твърдения. Луфата е растителна влакнеста структура; реалната ѝ полза е механичното отстраняване на мъртви клетки, не лечебен ефект.',
      attachment_url: '',
      attachment_label: '',
    },
    {
      question: 'Антибактериална ли е по природа?',
      answer: 'Не твърдим това - публикувани изследвания показват, че влажна, зле подсушена луфа може да поддържа бактериален растеж. Затова редовното изплакване и пълното изсъхване между употреби са важни, не самият материал.',
      attachment_url: '',
      attachment_label: '',
    },
    {
      question: 'Колко време издържа и кога да я подменя?',
      answer: 'При редовна грижа - добро изплакване и пълно изсъхване между употреби - естествената луфа за тяло обикновено се подменя на около 3-4 седмици, по-рано при мухъл или неприятна миризма. Кухненската гъба се подменя, когато влакната се разнищят или омекнат прекомерно.',
      attachment_url: '',
      attachment_label: '',
    },
    {
      question: 'Как да я поддържам между употреби?',
      answer: 'Изплакнете обилно след употреба и оставете да изсъхне напълно на проветриво място, извън влажната зона на банята или мивката - пълното изсъхване е решаващо. Почиствайте веднъж седмично.',
      attachment_url: '',
      attachment_label: '',
    },
    {
      question: 'За какво друго мога да я използвам?',
      answer: 'Благодарение на естествената си структура може да се реже и използва и за леко домакинско почистване или груминг на домашни любимци - препоръчваме отделна гъба за всяка задача, особено за храна и за тяло.',
      attachment_url: '',
      attachment_label: '',
    },
    {
      question: 'Може ли да се компостира, когато се износи?',
      answer: 'Да - за разлика от синтетичните гъби и пуфове, натуралната луфа (вкл. памучната каишка/въженце) е 100% биоразградима и подходяща за компостиране.',
      attachment_url: '',
      attachment_label: '',
    },
    {
      question: 'Къде се произвежда?',
      answer: 'Отглеждаме и обработваме луфата в делтата на Нил, Египет - сушене на слънце и машинно, измиване без избелване, с ръчна проверка на всяка партида преди рязане.',
      attachment_url: '',
      attachment_label: '',
    },
  ],
};
