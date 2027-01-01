export type CurrencyCode = 'USD' | 'PKR' | 'GBP' | 'EUR';

export interface CurrencyConfig {
  code: CurrencyCode;
  label: string;
  symbol: string;
  rate: number;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  USD: { code: 'USD', label: 'USD $', symbol: '$', rate: 1 },
  PKR: { code: 'PKR', label: 'PKR Rs', symbol: 'Rs ', rate: 278 },
  GBP: { code: 'GBP', label: 'GBP £', symbol: '£', rate: 0.79 },
  EUR: { code: 'EUR', label: 'EUR €', symbol: '€', rate: 0.92 },
};

export function formatPrice(usdAmount: number, currency: CurrencyCode): string {
  const c = CURRENCIES[currency];
  const converted = Math.round(usdAmount * c.rate);
  return `${c.symbol}${converted.toLocaleString()}`;
}

export type ProductCategory = 'Brightening' | 'Cleanser' | 'Serum' | 'Moisturizer' | 'Treatment';

export interface ProductSize {
  label: string;
  price: number;
}

export interface ProductPackagingSpec {
  cartonBg: string;
  cartonSideBg: string;
  cartonInk: string;
  cartonAccent: string;
  borderInk: string;
  paperStock: string;
  finish: string;
  dimensions: string;
  vesselMaterial: string;
  batchCode: string;
  sku: string;
  pao: string;
  labelLines: string[];
  subtitle: string;
}

export type VesselType =
  | 'pump'
  | 'dropper'
  | 'jar'
  | 'amber'
  | 'bottle'
  | 'tube'
  | 'vitc'
  | 'arbutin'
  | 'kojic'
  | 'toner'
  | 'eye'
  | 'azelaic';

export interface Product {
  id: string;
  code: string;
  name: string;
  category: ProductCategory;
  price: number;
  volume: string;
  tag: string;
  backdrop: string;
  image?: string;
  vesselType: VesselType;
  short: string;
  actives: string[];
  skinTypes: string;
  usage: string;
  schedule: 'AM + PM' | 'PM Only';
  sizes: ProductSize[];
  packaging: ProductPackagingSpec;
}

export const HERO_IMAGE = '/src/assets/images/hero_serbil_trio_1798810646974.jpg';
export const PACKAGING_TRIO_IMAGE = '/src/assets/images/packaging_carton_trio_1798810932792.jpg';
export const GENERATED_MONOGRAM = '/src/assets/images/serbil_distinct_monogram_1798817025972.jpg';

export const REF_MONOGRAM_CIRCLE = '/assets/aistudio/image_0a0ccfa8.png';
export const REF_RIBBON_GOLD = '/assets/aistudio/image_7346aecd.png';
export const REF_ARCHITECTURAL_TYPE = '/assets/aistudio/image_453ce8d1.png';

export const PRODUCTS: Product[] = [
  {
    id: 'oat-cleanser',
    code: 'No. 01',
    name: 'Calm Oat Milk Cleanser',
    category: 'Cleanser',
    price: 28,
    volume: '150 ml',
    tag: 'Bestseller',
    backdrop: '#ECEAE5',
    image: '/src/assets/images/product_oat_cleanser_1798810645584.jpg',
    vesselType: 'pump',
    short:
      'Silky, non-foaming gel-milk that lifts SPF and impurities without stripping natural lipids.',
    actives: ['Colloidal Oat 2%', 'Glycerin 6%', 'Panthenol'],
    skinTypes: 'All, especially dry and reactive',
    usage: 'Massage 2 pumps onto damp skin for 60 seconds morning and night. Rinse lukewarm.',
    schedule: 'AM + PM',
    sizes: [
      { label: '150 ml', price: 28 },
      { label: '250 ml', price: 42 },
    ],
    packaging: {
      cartonBg: '#F4F2EE',
      cartonSideBg: '#DFDCD5',
      cartonInk: '#171715',
      cartonAccent: '#8C6E3B',
      borderInk: 'rgba(23,23,21,0.2)',
      paperStock: '350gsm Uncoated Cotton Board (Alabaster)',
      finish: 'Blind-debossed frame · Obsidian soy ink',
      dimensions: '54 × 54 × 158 mm',
      vesselMaterial: 'Frosted ivory glass · Matte obsidian pump',
      batchCode: 'SB-047-A',
      sku: '890412000101',
      pao: '12M',
      labelLines: ['OAT MILK', 'CLEANSER'],
      subtitle: 'Colloidal Oat 2% · pH 5.2',
    },
  },
  {
    id: 'dewdrop-serum',
    code: 'No. 02',
    name: 'Niacinamide Dewdrop Serum',
    category: 'Serum',
    price: 44,
    volume: '30 ml',
    tag: 'Top Rated',
    backdrop: '#E1E2DC',
    image: '/src/assets/images/product_dewdrop_serum_1798810646960.jpg',
    vesselType: 'dropper',
    short:
      'Refines visible pores, steadies oil balance, and softens uneven tone with a glassy finish.',
    actives: ['Niacinamide 5%', 'Centella Asiatica', 'Multi-Weight HA'],
    skinTypes: 'Combination, oily, and dull',
    usage: 'Press 3 to 4 drops onto slightly damp skin after cleansing, before moisturizer.',
    schedule: 'AM + PM',
    sizes: [
      { label: '30 ml', price: 44 },
      { label: '50 ml', price: 62 },
    ],
    packaging: {
      cartonBg: '#141414',
      cartonSideBg: '#0D0D0C',
      cartonInk: '#F4F2EE',
      cartonAccent: '#D6B87A',
      borderInk: 'rgba(214,184,122,0.34)',
      paperStock: '350gsm Matte Dyed Obsidian Board',
      finish: 'Champagne gold foil SS seal · Soft-touch lamination',
      dimensions: '42 × 42 × 116 mm',
      vesselMaterial: 'Frosted mineral glass · Matte obsidian dropper',
      batchCode: 'SB-047-B',
      sku: '890412000202',
      pao: '9M',
      labelLines: ['NIACINAMIDE', 'DEWDROP'],
      subtitle: 'Vitamin B3 5% · Centella',
    },
  },
  {
    id: 'cloud-cream',
    code: 'No. 03',
    name: 'Ceramide Cloud Cream',
    category: 'Moisturizer',
    price: 48,
    volume: '50 ml',
    tag: 'Barrier Icon',
    backdrop: '#EAE7E0',
    image: '/src/assets/images/product_cloud_cream_1798810649165.jpg',
    vesselType: 'jar',
    short:
      'Whipped barrier-sealing emulsion rich in skin-identical ceramides and olive squalane.',
    actives: ['Ceramide NP/AP/EOP', 'Olive Squalane 4%', 'Madecassoside'],
    skinTypes: 'Dry, normal, and sensitized',
    usage: 'Smooth a pearl-sized amount over face and neck morning and evening.',
    schedule: 'AM + PM',
    sizes: [
      { label: '50 ml', price: 48 },
      { label: '100 ml', price: 78 },
    ],
    packaging: {
      cartonBg: '#DAD7D1',
      cartonSideBg: '#C7C3BC',
      cartonInk: '#171715',
      cartonAccent: '#6C5630',
      borderInk: 'rgba(23,23,21,0.22)',
      paperStock: '350gsm Architectural Stone Board (Greige)',
      finish: 'Debossed hairline rule · Charcoal soy ink',
      dimensions: '68 × 68 × 62 mm',
      vesselMaterial: 'Heavyweight frosted glass jar · Matte lid',
      batchCode: 'SB-047-C',
      sku: '890412000303',
      pao: '12M',
      labelLines: ['CERAMIDE', 'CLOUD CREAM'],
      subtitle: 'Triple Ceramide · Squalane',
    },
  },
  {
    id: 'bakuchiol-oil',
    code: 'No. 04',
    name: 'Botanical Bakuchiol Oil',
    category: 'Treatment',
    price: 54,
    volume: '30 ml',
    tag: 'Evening Oil',
    backdrop: '#E5DDD0',
    image: '/src/assets/images/product_bakuchiol_oil_1798810647462.jpg',
    vesselType: 'amber',
    short:
      'Gentle plant-derived retinol alternative to smooth fine lines overnight with zero peeling.',
    actives: ['Bakuchiol 1%', 'Rosehip Seed', 'Sea Buckthorn'],
    skinTypes: 'Mature, dry, and retinoid-sensitive',
    usage: 'Warm 2 to 3 drops between palms and press over moisturizer as your final evening step.',
    schedule: 'PM Only',
    sizes: [{ label: '30 ml', price: 54 }],
    packaging: {
      cartonBg: '#1C1A17',
      cartonSideBg: '#12100E',
      cartonInk: '#F4F2EE',
      cartonAccent: '#D6B87A',
      borderInk: 'rgba(214,184,122,0.3)',
      paperStock: '350gsm Obsidian-Espresso Cotton Board',
      finish: 'Brushed champagne foil monogram · Matte seal',
      dimensions: '42 × 42 × 116 mm',
      vesselMaterial: 'UV-shielding amber apothecary glass',
      batchCode: 'SB-047-D',
      sku: '890412000404',
      pao: '9M',
      labelLines: ['BAKUCHIOL', 'NIGHT OIL'],
      subtitle: '1% Plant Retinol Alternative',
    },
  },
  {
    id: 'clarity-essence',
    code: 'No. 05',
    name: 'BHA & Green Tea Essence',
    category: 'Treatment',
    price: 36,
    volume: '120 ml',
    tag: 'Gentle Resurface',
    backdrop: '#DFE2DC',
    image: '/src/assets/images/product_clarity_essence_1798810647613.jpg',
    vesselType: 'bottle',
    short:
      'Leave-on clarifying water toner that decongests pores while quieting surface redness.',
    actives: ['Salicylic Acid 1.5%', 'Green Tea EGCG', 'Allantoin'],
    skinTypes: 'Oily, textured, and blemish-prone',
    usage: 'Sweep onto clean dry skin 3 to 4 evenings per week with fingertips or reusable pad.',
    schedule: 'PM Only',
    sizes: [{ label: '120 ml', price: 36 }],
    packaging: {
      cartonBg: '#E3E2DD',
      cartonSideBg: '#CECCC5',
      cartonInk: '#171715',
      cartonAccent: '#8C6E3B',
      borderInk: 'rgba(23,23,21,0.2)',
      paperStock: '350gsm Uncoated Mineral Greige Board',
      finish: 'Blind-embossed monogram · Obsidian ink',
      dimensions: '48 × 48 × 148 mm',
      vesselMaterial: 'Frosted mineral glass · Matte screw cap',
      batchCode: 'SB-047-E',
      sku: '890412000505',
      pao: '12M',
      labelLines: ['BHA & GREEN', 'TEA ESSENCE'],
      subtitle: 'Salicylic 1.5% · EGCG',
    },
  },
  {
    id: 'silk-gel-cream',
    code: 'No. 06',
    name: 'Hydra-Silk Gel Moisturizer',
    category: 'Moisturizer',
    price: 42,
    volume: '50 ml',
    tag: 'Featherlight',
    backdrop: '#E5E4E0',
    vesselType: 'tube',
    short:
      'Cooling oil-free hydration cushion formulated specifically for warm, humid climates.',
    actives: ['Beta-Glucan', 'Niacinamide 2%', 'Ectoin'],
    skinTypes: 'Oily, combination, and acne-prone',
    usage: 'Apply generously morning and evening; layers seamlessly beneath mineral SPF.',
    schedule: 'AM + PM',
    sizes: [{ label: '50 ml', price: 42 }],
    packaging: {
      cartonBg: '#ECEAE5',
      cartonSideBg: '#D6D3CC',
      cartonInk: '#171715',
      cartonAccent: '#8C6E3B',
      borderInk: 'rgba(23,23,21,0.2)',
      paperStock: '350gsm Uncoated Mist Cotton Board',
      finish: 'Fine letterpress border · Matte black ink',
      dimensions: '44 × 32 × 142 mm',
      vesselMaterial: 'Recyclable matte aluminum squeeze tube',
      batchCode: 'SB-047-F',
      sku: '890412000606',
      pao: '12M',
      labelLines: ['HYDRA-SILK', 'GEL CREAM'],
      subtitle: 'Beta-Glucan · Ectoin',
    },
  },
  {
    id: 'vitc-radiance-serum',
    code: 'No. 07',
    name: 'Vitamin C 15% Radiance Serum',
    category: 'Brightening',
    price: 52,
    volume: '30 ml',
    tag: 'Brightening Hero',
    backdrop: '#EAE4D8',
    image: '/src/assets/images/product_vitc_serum_1798817026585.jpg',
    vesselType: 'vitc',
    short:
      'Stabilized 15% ethylated Vitamin C paired with ferulic acid to lift dullness and brighten dark spots.',
    actives: ['Ethylated Vit C 15%', 'Ferulic Acid 0.5%', 'Vitamin E'],
    skinTypes: 'Dull, uneven tone, and sun-exposed',
    usage: 'Apply 3 to 4 drops every morning onto clean dry skin before moisturizer and SPF.',
    schedule: 'AM + PM',
    sizes: [
      { label: '30 ml', price: 52 },
      { label: '50 ml', price: 76 },
    ],
    packaging: {
      cartonBg: '#141414',
      cartonSideBg: '#0B0B0A',
      cartonInk: '#F4F2EE',
      cartonAccent: '#D6B87A',
      borderInk: 'rgba(214,184,122,0.36)',
      paperStock: '350gsm Matte Obsidian Cotton Board',
      finish: 'Champagne gold foil emblem · UV seal',
      dimensions: '42 × 42 × 116 mm',
      vesselMaterial: 'Frosted champagne glass · Obsidian dropper',
      batchCode: 'SB-052-A',
      sku: '890412000707',
      pao: '6M',
      labelLines: ['VITAMIN C 15%', 'RADIANCE'],
      subtitle: 'Ferulic Acid · Vitamin E',
    },
  },
  {
    id: 'alpha-arbutin-drops',
    code: 'No. 08',
    name: 'Alpha Arbutin 2% + Tranexamic',
    category: 'Brightening',
    price: 46,
    volume: '30 ml',
    tag: 'Spot Corrector',
    backdrop: '#E8E6E0',
    image: '/src/assets/images/product_alpha_arbutin_1798817027079.jpg',
    vesselType: 'arbutin',
    short:
      'Targeted depigmenting serum that visibly fades post-blemish marks and stubborn hyperpigmentation.',
    actives: ['Alpha Arbutin 2%', 'Tranexamic Acid 3%', 'Panthenol'],
    skinTypes: 'All skin tones with uneven pigmentation',
    usage: 'Smooth 3 drops over areas of discoloration or full face morning and night.',
    schedule: 'AM + PM',
    sizes: [
      { label: '30 ml', price: 46 },
      { label: '50 ml', price: 66 },
    ],
    packaging: {
      cartonBg: '#F4F2EE',
      cartonSideBg: '#DDD9D1',
      cartonInk: '#171715',
      cartonAccent: '#8C6E3B',
      borderInk: 'rgba(23,23,21,0.2)',
      paperStock: '350gsm Alabaster Cotton Board',
      finish: 'Debossed double-S crest · Champagne foil rule',
      dimensions: '42 × 42 × 118 mm',
      vesselMaterial: 'Frosted milky-alabaster apothecary dropper',
      batchCode: 'SB-052-B',
      sku: '890412000808',
      pao: '9M',
      labelLines: ['ALPHA ARBUTIN', 'TRANEXAMIC'],
      subtitle: '2% Arbutin · 3% TXA',
    },
  },
  {
    id: 'kojic-glow-cream',
    code: 'No. 09',
    name: 'Kojic & Licorice Glow Cream',
    category: 'Brightening',
    price: 56,
    volume: '50 ml',
    tag: 'Luminous Finish',
    backdrop: '#EAE8E2',
    image: '/src/assets/images/product_kojic_cream_1798817027500.jpg',
    vesselType: 'kojic',
    short:
      'Velvet brightening moisturizer combining kojic acid dipalmitate and licorice root for glass-skin clarity.',
    actives: ['Kojic Acid 1%', 'Licorice Root Extract', 'Squalane'],
    skinTypes: 'Normal, dry, and uneven complexion',
    usage: 'Press a pearl-sized amount across face and neck morning and evening after serums.',
    schedule: 'AM + PM',
    sizes: [
      { label: '50 ml', price: 56 },
      { label: '100 ml', price: 88 },
    ],
    packaging: {
      cartonBg: '#DAD7D1',
      cartonSideBg: '#C4C0B8',
      cartonInk: '#171715',
      cartonAccent: '#8C6E3B',
      borderInk: 'rgba(23,23,21,0.22)',
      paperStock: '350gsm Architectural Stone Board',
      finish: 'Matte charcoal ink · Gold hairline',
      dimensions: '68 × 68 × 64 mm',
      vesselMaterial: 'Heavyweight porcelain frosted glass jar',
      batchCode: 'SB-052-C',
      sku: '890412000909',
      pao: '12M',
      labelLines: ['KOJIC & LICORICE', 'GLOW CREAM'],
      subtitle: 'Kojic 1% · Glabridin',
    },
  },
  {
    id: 'rice-glycolic-essence',
    code: 'No. 10',
    name: 'Rice & Glycolic Glow Essence',
    category: 'Brightening',
    price: 38,
    volume: '120 ml',
    tag: 'Radiance Prep',
    backdrop: '#E5E0D6',
    image: '/src/assets/images/product_glycolic_toner_1798817026931.jpg',
    vesselType: 'toner',
    short:
      'Alcohol-free brightening toning essence infused with fermented rice filtrate and gentle 4% glycolic acid.',
    actives: ['Glycolic Acid 4%', 'Fermented Rice Filtrate', 'Allantoin'],
    skinTypes: 'Dull, uneven texture, and resilient',
    usage: 'Pat gently into clean skin in the evening 3 to 5 times weekly. Follow with SPF daily.',
    schedule: 'PM Only',
    sizes: [{ label: '120 ml', price: 38 }],
    packaging: {
      cartonBg: '#1C1B19',
      cartonSideBg: '#121110',
      cartonInk: '#F4F2EE',
      cartonAccent: '#D6B87A',
      borderInk: 'rgba(214,184,122,0.32)',
      paperStock: '350gsm Matte Charcoal Cotton Board',
      finish: 'Gold foil vertical crest · Soft-touch matte',
      dimensions: '48 × 48 × 150 mm',
      vesselMaterial: 'Frosted pale-amber cylindrical glass',
      batchCode: 'SB-052-D',
      sku: '890412001010',
      pao: '12M',
      labelLines: ['RICE &', 'GLYCOLIC', 'ESSENCE'],
      subtitle: '4% Glycolic · Rice Filtrate',
    },
  },
  {
    id: 'peptide-eye-serum',
    code: 'No. 11',
    name: 'Luminous Peptide Eye Serum',
    category: 'Serum',
    price: 48,
    volume: '15 ml',
    tag: 'Under-Eye Care',
    backdrop: '#ECEBE7',
    image: '/src/assets/images/product_peptide_eye_1798817026219.jpg',
    vesselType: 'eye',
    short:
      'De-puffing, dark-circle brightening eye emulsion powered by caffeine, copper peptides, and niacinamide.',
    actives: ['Peptide Complex', 'Caffeine 2%', 'Niacinamide 3%'],
    skinTypes: 'All skin types including sensitive eyes',
    usage: 'Tap half a pump gently along the orbital bone with ring finger morning and evening.',
    schedule: 'AM + PM',
    sizes: [{ label: '15 ml', price: 48 }],
    packaging: {
      cartonBg: '#F4F2EE',
      cartonSideBg: '#E0DDD6',
      cartonInk: '#171715',
      cartonAccent: '#8C6E3B',
      borderInk: 'rgba(23,23,21,0.18)',
      paperStock: '350gsm Uncoated Ivory Cotton Board',
      finish: 'Blind-debossed seal · Obsidian ink',
      dimensions: '36 × 36 × 106 mm',
      vesselMaterial: 'Frosted ivory glass · Precision airless pump',
      batchCode: 'SB-052-E',
      sku: '890412001111',
      pao: '9M',
      labelLines: ['PEPTIDE EYE', 'SERUM'],
      subtitle: 'Caffeine 2% · Peptides',
    },
  },
  {
    id: 'azelaic-fluid',
    code: 'No. 12',
    name: 'Azelaic 10% Tone-Evening Fluid',
    category: 'Brightening',
    price: 44,
    volume: '40 ml',
    tag: 'Clarity Fluid',
    backdrop: '#EAE5DB',
    vesselType: 'azelaic',
    short:
      'Lightweight micronized azelaic suspension that calms redness while brightening uneven patches.',
    actives: ['Azelaic Acid 10%', 'Licorice Root', 'Bisabolol'],
    skinTypes: 'Redness-prone, blemish-prone, and dull',
    usage: 'Smooth a thin pea-sized layer over dry skin once daily in the evening or morning.',
    schedule: 'AM + PM',
    sizes: [{ label: '40 ml', price: 44 }],
    packaging: {
      cartonBg: '#E6E0D3',
      cartonSideBg: '#D1C9B9',
      cartonInk: '#171715',
      cartonAccent: '#7C6134',
      borderInk: 'rgba(23,23,21,0.2)',
      paperStock: '350gsm Uncoated Warm Champagne Board',
      finish: 'Fine letterpress border · Deep obsidian ink',
      dimensions: '42 × 30 × 138 mm',
      vesselMaterial: 'Brushed champagne-matte aluminum squeeze tube',
      batchCode: 'SB-052-F',
      sku: '890412001212',
      pao: '12M',
      labelLines: ['AZELAIC 10%', 'BRIGHTENING'],
      subtitle: 'Licorice · Bisabolol',
    },
  },
];

export interface Ingredient {
  id: string;
  num: string;
  name: string;
  concentration: string;
  summary: string;
  detail: string;
  usedIn: string;
}

export const INGREDIENTS: Ingredient[] = [
  {
    id: 'niacinamide',
    num: '01',
    name: 'Niacinamide',
    concentration: '2% – 5%',
    summary: 'Strengthens the lipid barrier and visibly refines pore appearance.',
    detail:
      'At clinically balanced levels without harsh 10%+ spikes, our pharmaceutical-grade Vitamin B3 reduces blotchiness, steadies sebum production, and improves day-long moisture retention.',
    usedIn: 'Niacinamide Dewdrop Serum · Luminous Peptide Eye Serum',
  },
  {
    id: 'ceramides',
    num: '02',
    name: 'Ceramide Complex',
    concentration: 'NP · AP · EOP',
    summary: 'Rebuilds the mortar between skin cells to prevent moisture loss.',
    detail:
      'Mimicking the exact lipid ratio found in resilient skin, our triple-ceramide matrix rapidly relieves tightness, dry patches, and post-exfoliation reactivity.',
    usedIn: 'Ceramide Cloud Cream',
  },
  {
    id: 'bakuchiol',
    num: '03',
    name: 'Bakuchiol',
    concentration: '1.0% Pure',
    summary: 'Botanical retinol alternative for smoother firmness overnight.',
    detail:
      'Cold-extracted from babchi seeds, bakuchiol supports skin renewal pathways without triggering retinoid stinging, flaking, or increased sun sensitivity.',
    usedIn: 'Botanical Bakuchiol Oil',
  },
  {
    id: 'centella',
    num: '04',
    name: 'Centella Asiatica',
    concentration: 'Madecassoside',
    summary: 'Calms visible redness and restores comfortable skin tone.',
    detail:
      'Standardized tiger grass extracts rich in asiaticoside and madecassoside help quiet heat sensitivity, urban stress, and recovering blemishes.',
    usedIn: 'Niacinamide Dewdrop Serum · Ceramide Cloud Cream',
  },
  {
    id: 'vitamin-c',
    num: '05',
    name: 'Ethylated Vitamin C',
    concentration: '15% + Ferulic',
    summary: 'Lifts dullness and protects against daily oxidative dulling.',
    detail:
      'A highly stable lipid- and water-soluble derivative of Vitamin C paired with ferulic acid to brighten uneven skin tone and support collagen clarity without oxidation or sting.',
    usedIn: 'Vitamin C 15% Radiance Serum',
  },
  {
    id: 'alpha-arbutin',
    num: '06',
    name: 'Alpha Arbutin & TXA',
    concentration: '2% / 3% Complex',
    summary: 'Visibly fades dark spots, sun marks, and post-acne discoloration.',
    detail:
      'Synergistic dual brighteners calm excess melanin transfer gently across all skin tones—delivering clear, even luminosity without hydroquinone or barrier irritation.',
    usedIn: 'Alpha Arbutin 2% + Tranexamic · Kojic & Licorice Glow Cream',
  },
];

export interface Review {
  id: string;
  quote: string;
  author: string;
  profile: string;
  product: string;
}

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    quote:
      'My redness across my cheeks settled within a week of switching to the Oat Milk Cleanser and Dewdrop Serum. It genuinely feels calm all day.',
    author: 'Amina Hussain',
    profile: 'Sensitive · Combination Skin',
    product: 'No. 01 & No. 02',
  },
  {
    id: 'r2',
    quote:
      'The Vitamin C 15% and Alpha Arbutin duo faded stubborn post-acne marks in four weeks with zero stinging. My tone looks noticeably clearer.',
    author: 'Claire Delacroix',
    profile: 'Dull · Uneven Tone',
    product: 'No. 07 & No. 08',
  },
  {
    id: 'r3',
    quote:
      'Kojic & Licorice Glow Cream gives a soft satin luminosity without feeling greasy in humidity. The minimalist frosted jar looks sculptural on my shelf.',
    author: 'Zainab Rahman',
    profile: 'Combination · Radiance',
    product: 'Kojic & Licorice Glow Cream',
  },
];

export type SkinTypeChoice = 'dry' | 'oily' | 'combination' | 'sensitive';
export type GoalChoice = 'barrier' | 'glow' | 'texture' | 'calm';
export type FinishChoice = 'dewy' | 'velvet' | 'light';

export interface QuizState {
  type: SkinTypeChoice;
  goal: GoalChoice;
  finish: FinishChoice;
}

export interface CartItem {
  key: string;
  id: string;
  name: string;
  size: string;
  price: number;
  code: string;
  backdrop: string;
  image?: string;
  vesselType: Product['vesselType'];
  qty: number;
}

export function getRecommendedProducts(quiz: QuizState): Product[] {
  const { type, goal, finish } = quiz;
  const ids: string[] = ['oat-cleanser'];

  if (goal === 'glow') {
    ids.push('vitc-radiance-serum', 'alpha-arbutin-drops');
  } else {
    ids.push('dewdrop-serum');
  }

  let moisturizerId = 'cloud-cream';
  if (goal === 'glow' && finish !== 'light') {
    moisturizerId = 'kojic-glow-cream';
  } else if (finish === 'light' || (type === 'oily' && finish !== 'dewy')) {
    moisturizerId = 'silk-gel-cream';
  }
  ids.push(moisturizerId);

  if (goal === 'texture' || type === 'oily') {
    ids.push('clarity-essence');
  } else if (goal === 'barrier' && type === 'dry') {
    ids.push('bakuchiol-oil');
  } else if (goal === 'calm') {
    ids.push('azelaic-fluid');
  }

  return ids
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));
}

export const FREE_SHIPPING_THRESHOLD = 75;
export const FLAT_SHIPPING_FEE = 8;
export const PROMO_CODE = 'SERBIL15';
export const PROMO_DISCOUNT_RATE = 0.15;
