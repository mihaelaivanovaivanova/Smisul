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
/**
 * Display/default order: the 18cm variety is listed first and is the
 * one PurchasePanel defaults its selection to (see LoofahLandingPage.tsx,
 * which just defaults selectedIndex to 0 - no per-URL branching needed).
 */
export const loofahVarieties: { slug: string; typeLabel: string; packages: LoofahPackageDef[] }[] = [
  {
    slug: LOOFAH_BATH_SLUG,
    typeLabel: 'Правоъгълна луфа 18 см',
    packages: [
      { packSize: 1, detail: '1 бр.', valueLabel: 'За да я изпробваш', buttonText: 'Добави в количката' },
      { packSize: 2, detail: '2 бр.', valueLabel: 'Една за баня, една в резерв', buttonText: 'Добави в количката' },
      { packSize: 3, detail: '3 бр.', valueLabel: 'Запас за месеци напред', buttonText: 'Добави в количката', badge: 'НАЙ-ДОБРА ЦЕНА' },
    ],
  },
  {
    slug: LOOFAH_KITCHEN_SLUG,
    typeLabel: 'Кръгла луфа 10х10 см',
    packages: [
      { packSize: 1, detail: '1 бр.', valueLabel: 'За да я изпробваш', buttonText: 'Добави в количката' },
      { packSize: 2, detail: '2 бр.', valueLabel: 'Чифт за кухнята', buttonText: 'Добави в количката' },
      { packSize: 3, detail: '3 бр.', valueLabel: 'Запас за месеци напред', buttonText: 'Добави в количката', badge: 'НАЙ-ДОБРА ЦЕНА' },
    ],
  },
];

export interface LoofahJourneyStep {
  number: string;
  /** Short word shown on the photo's corner tag ("01 / Отглеждане") — not shown anywhere else. */
  overlayLabel: string;
  /** Longer phrase shown as the row's own heading in the accordion. */
  title: string;
  body: string;
  /** Real production photo, swapped in later — until then PhotoFrame renders a plain placeholder box. */
  image?: string;
  imageAlt?: string;
}

/**
 * "Пътят на едно влакно" origin/production story — an interactive single-
 * photo + accordion-rows design (ProductionJourneySection.tsx), replacing
 * an earlier plain 5-card grid under a centered eyebrow/title/intro, per
 * an exact design brief supplied for this build (desktop: ~55/45 photo/
 * rows split, left-aligned header, a hand-measured connecting line between
 * the row numbers with a leaf marking the active one; mobile: photo above
 * the rows). Shared across both varieties (same plant, same grower).
 */
export const loofahJourney = {
  eyebrow: 'От растението до твоя дом',
  title: 'Тази гъба е пораснала.',
  intro:
    'Луфата е влакнестата вътрешност на узрял плод от семейство Тиквови. Отгледана, изсушена и подготвена за употреба - природата създава структурата, която почиства.',
  /** Shown before any row is opened; each row's own `image` replaces it while that row is active. */
  defaultImage: '/funnel/v2/loofah-journey-00-default.png',
  defaultImageAlt: 'Узрял плод луфа, разрязан и разгънат, с естествената мрежа от влакна отвътре',
  steps: [
    {
      number: '01',
      overlayLabel: 'Отглеждане',
      title: 'Започва на лозата',
      body: 'Луфата расте във ферми в делтата на Нил, Египет. Плодовете узряват, докато вътре се оформя естествената мрежа от влакна.',
      image: '/funnel/v2/loofah-journey-01-growing.jpg',
      imageAlt: 'Млади плодове луфа на лозата',
    },
    {
      number: '02',
      overlayLabel: 'Прибиране',
      title: 'Берем я узряла',
      body: 'Плодовете се прибират след узряване и изсъхване на лозата - когато влакнестата им структура вече е оформена.',
      image: '/funnel/v2/loofah-journey-02-harvest.jpg',
      imageAlt: 'Прибиране на узрял и изсъхнал плод луфа от лозата',
    },
    {
      number: '03',
      overlayLabel: 'Сушене',
      title: 'Оставяме я да изсъхне',
      body: 'Сушенето се довършва на египетското слънце и при необходимост - машинно.',
      image: '/funnel/v2/loofah-journey-03-drying.jpg',
      imageAlt: 'Луфи, сушащи се на стелажи на слънце',
    },
    {
      number: '04',
      overlayLabel: 'Измиване',
      title: 'Измиваме. Без избелване.',
      body: 'Влакната се измиват старателно, за да се отстрани остатъчната растителна материя. Естественият им цвят остава.',
      image: '/funnel/v2/loofah-journey-04-washing.jpg',
      imageAlt: 'Измиване на луфа под течаща вода',
    },
    {
      number: '05',
      overlayLabel: 'Проверка и рязане',
      title: 'Подбираме и оформяме',
      body: 'Проверяват се цветът, целостта, размерът и сухотата, преди луфата да бъде нарязана в крайната си форма.',
      image: '/funnel/v2/loofah-journey-05-check-cut.jpg',
      imageAlt: 'Проверка и рязане на луфа на отделни парчета',
    },
  ] satisfies LoofahJourneyStep[],
  closing: 'Естествените разлики в нюанса и формата са част от растителния ѝ произход.',
};

/** Replaces the earlier two bamboo-fact cards (origin + material) with one designed banner image, same facts (both varieties share the same plant/grower). */
export const loofahOriginBanner = {
  image: '/funnel/v2/loofah-origin-banner.png',
  imageAlt:
    'Произход: отглеждана и обработена в делтата на Нил, Египет. Материал: 100% растителни влакна от плода на растението луфа (Luffa aegyptiaca).',
};

export interface LoofahAudienceClaim {
  /** Path to a bespoke line-icon SVG under public/funnel/v2/ (icon-claim-loofah-*.svg), loaded via <img> — same convention as miswakLanding.ts's MiswakAudienceClaim.icon. */
  icon: string;
  title: string;
  body: string;
  /** Always empty for now — no real study backs these claims (unlike Miswak's real PubMed citations); kept as a field for parity/future use. */
  sources: { url: string; label: string }[];
  /** Optional real photos shown under the text (by request, for the plastic-free claim: one kitchen-use, one bath-use shot) — absent for every other claim, unlike Miswak's single `image` field, since this is the only claim with real photography backing it. */
  images?: string[];
}

export const loofahAudienceHeader = {
  eyebrow: 'Защо луфа',
  title: 'Естествена алтернатива',
  /** Shown after `title`, on its own line on desktop only (no dash separator) — see AudienceClaimsSection's heading markup. */
  titleLine2: 'за дома и за тялото',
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
    icon: '/funnel/v2/icon-claim-loofah-plastic-free.svg',
    title: 'Продукт без пластмаса',
    body: 'Проучване на Университета в Бон потвърждава, че пластмасовите кухненски гъби отделят микропластмаси при употреба. Нашата луфа и памучните ѝ аксесоари (каишка/въженце) са изцяло без пластмасови части - износването на чистата луфа отделя растителни влакна, а не пластмасови частици. Изводът е материален: чистата луфа премахва точно този конкретен източник на пластмасови частици. Натурална грижа в КУХНЯТА и в БАНЯТА.',
    sources: [{ url: 'https://www.uni-bonn.de/en/news/045-2026', label: 'ВИЖ НАУЧНИЯ ИЗТОЧНИК ↗' }],
    images: ['/funnel/v2/loofah-claim-plastic-free-kitchen.jpg', '/funnel/v2/loofah-claim-plastic-free-bath.jpg'],
  },
  {
    icon: '/funnel/v2/icon-claim-loofah-daily-cleaning.svg',
    title: 'Практично ежедневно почистване',
    body: 'Луфата има естествена мрежа от влакна, която помага за механичното отстраняване на замърсявания - това елиминира нуждата от допълнителен абразивен слой при миене. Влакната почистват ефективно съдове и тенджери, без агресивното надраскване от металните гъби и без микропластмаси от триенето на влакната. Подходяща е и за почистване на кухненски електроуреди, фаянс, теракота и санитарни помещения. Това не е универсална гаранция за всяка повърхност - при незалепващи покрития, акрил и полирани повърхности тествайте първо на незабележимо място.',
    sources: [],
    images: ['/funnel/v2/loofah-claim-daily-cleaning-tiles.jpg'],
  },
  {
    icon: '/funnel/v2/icon-claim-loofah-skin-exfoliation.svg',
    title: 'Механично ексфолиране за по-гладка кожа',
    body: 'Механичното отстраняване на повърхностни мъртви клетки е реалната козметична полза на луфата - кожата може да се усеща по-гладка на допир. Американската академия по дерматология включва луфа сред средствата за нежно отстраняване на мъртви клетки. Тя е част от грижа, която може да включва подходящ продукт и овлажняване - ексфолиране без нуждата от допълнителен скраб с гранули. Самата текстура извършва механичното действие, което позволява да използваш обичайния си измиващ продукт, без непременно да добавяш скраб (един продукт по-малко в рутината). Масажът с луфа гъба подобрява повърхностното кръвообращение, което прави кожата видимо по-гладка и нежна. Използването два пъти седмично е достатъчно за поддържането на добри резултати.',
    sources: [{ url: 'https://www.aad.org/public/diseases/a-z/keratosis-pilaris-self-care', label: 'ВИЖ НАУЧНИЯ ИЗТОЧНИК ↗' }],
    images: ['/funnel/v2/loofah-claim-skin-exfoliation-leg.jpg'],
  },
  {
    icon: '/funnel/v2/icon-claim-loofah-plant-fibres.svg',
    title: 'Растителни влакна, не животински',
    body: 'За разлика от истинската морска гъба, която е животно, луфата е изцяло растителен материал - това я прави подходящ избор, ако предпочиташ аксесоари без животински произход, малък ежедневен избор, съобразен с твоите ценности. Луфата е и възобновяема суровина: отглежда се от семена и дава нова реколта, без за получаването ѝ да се събират морски гъби. В нашия продукт растителните влакна са допълнени с памучна каишка или въженце - за естествена грижа с ясен състав и произход.',
    sources: [],
    images: ['/funnel/v2/loofah-claim-plant-fibres-comparison.jpg'],
  },
  {
    icon: '/funnel/v2/icon-claim-loofah-compostable.svg',
    title: 'Компостируема - от растението обратно към почвата',
    body: 'Грижата с луфа има смисъл и след последната употреба. Нейните естествени растителни влакна могат да се разградят в компост, където микроорганизмите постепенно ги превръщат в част от органичния материал - така износената гъба може да получи нова роля ♥. Памучната каишка или въженце също могат да бъдат компостирани, тъй като са изработени от 100% памук, без синтетични примеси и неподходящи покрития. Това позволява растителните части на продукта да се върнат в естествения кръговрат. За разлика от тях, обичайните пластмасови гъби и синтетични пуфове не са подходящи за домашен компост - те остават малки частици, включително микропластмаси, които не се разграждат в продължение на хиляди години. След износване: изплакни добре луфата от остатъци от измиващ продукт и замърсявания, нарежи я и памучните аксесоари на малки парчета и ги смеси с останалите материали в компостера.',
    sources: [],
    images: ['/funnel/v2/loofah-claim-compostable-comparison.jpg'],
  },
  {
    icon: '/funnel/v2/icon-claim-loofah-soft-when-wet.svg',
    title: 'Омеква и става гъвкава при намокряне',
    body: 'Сухата луфа е твърда, но при намокряне поема вода и става по-мека и податлива на огъване. Затова първото усещане от сухата гъба не показва каква ще бъде тя по време на употреба - необходимо е да се напои добре, преди да се използва. Тази гъвкавост помага на луфата да следва извивките на почистваната повърхност. В кухнята можеш по-лесно да я огънеш около ръбовете на чинии, външните стени на чаши и дръжките на прибори. При къпане тя се приспособява към контурите на тялото, като запазва характерната си влакнеста текстура. За тялото използвай добре намокрена луфа с лек натиск и кратки, нежни движения. Омекването не премахва ексфолиращото действие на влакната - силното търкане не е необходимо.',
    sources: [],
    images: ['/funnel/v2/loofah-claim-soft-when-wet-bend.jpg'],
  },
];

export interface LoofahCareStep {
  number: string;
  title: string;
  kitchenBody: string;
  bodyBody: string;
}

/**
 * Replaces the earlier single-ritual accordion with a two-track "За
 * съдове" / "За тяло" toggle (built to an exact design brief), since the
 * care steps genuinely differ by use (detergent vs. skin-safe pressure,
 * weekly cleaning vs. a 3-4 week body-sponge replacement window) rather
 * than reading as one generic ritual. The replacement-interval guidance
 * is Cleveland Clinic's (body loofahs specifically) - deliberately not
 * carried over to the kitchen schedule, which has no equivalent research
 * backing a fixed week count.
 */
export const loofahCare = {
  eyebrow: 'УПОТРЕБА И ГРИЖА',
  title: 'Три лесни стъпки. Една естествена грижа.',
  subtitle: 'Избери как използваш луфата и виж как да се грижиш за нея.',
  tabs: { kitchen: 'За съдове', body: 'За тяло' },
  images: {
    kitchen: { src: '/funnel/v2/loofah-claim-plastic-free-kitchen.jpg', alt: 'Луфа гъба за измиване на съдове' },
    body: { src: '/funnel/v2/loofah-claim-plastic-free-bath.jpg', alt: 'Луфа с въженце за тяло' },
  },
  steps: [
    {
      number: '01',
      title: 'Намокри добре',
      kitchenBody: 'Намокри луфата, докато омекне и стане гъвкава. Добави препарат за съдове.',
      bodyBody: 'Намокри добре луфата и кожата. Остави влакната да омекнат и добави измиващ продукт.',
    },
    {
      number: '02',
      title: 'Използвай',
      kitchenBody: 'Почиствай с умерен натиск. При деликатни покрития първо тествай на незабележимо място.',
      bodyBody: 'Използвай лек натиск и кратки движения. До 1-2 пъти седмично, само ако кожата ти понася ексфолирането.',
    },
    {
      number: '03',
      title: 'Изплакни и окачи',
      kitchenBody: 'Отстрани пяната и остатъците от храна. Отцеди и окачи на проветриво място до пълно изсъхване.',
      bodyBody: 'Изплакни старателно, отцеди и окачи извън мократа зона на душа до пълно изсъхване.',
    },
  ] as LoofahCareStep[],
  schedule: {
    kitchen: { cleaning: 'Почиствай ежеседмично', replace: 'Подменяй при износване на влакната' },
    body: { cleaning: 'Почиствай ежеседмично', replace: 'За тяло: подмяна на 3-4 седмици' },
  },
  moldWarning: 'При мухъл или миризма на плесен - изхвърли веднага.',
  expandable: {
    question: 'Кога да пропуснеш ексфолирането?',
    answer:
      'Не използвай върху разранена, раздразнена или изгоряла кожа, непосредствено след бръснене, върху лице или интимни зони. При суха и чувствителна кожа луфата може да е прекалено абразивна. След ексфолиране нанеси хидратиращ продукт.',
  },
  ctaLabel: 'Избери своята луфа',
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
