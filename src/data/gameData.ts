import {
  BadgeDefinition,
  BudgetChip,
  CampaignNode,
  DonEuroExpression,
  LeaderboardEntry,
  NpvYearCard,
  PatioDistrict,
  ShopItem,
  SwipeEventCard,
} from '../types/game';
import { config, questions, CourseQuestion } from './questions';
import cordobaHeroBanner from '../assets/images/cordoba_hero_banner_1796159219717.jpg';
import donEuroCuteMascot from '../assets/images/don_euro_cute_mascot_1796159220583.jpg';
import patioJuderiaPhoto from '../assets/images/patio_juderia_photo_1796159220709.jpg';
import hotelMiradorPhoto from '../assets/images/hotel_mirador_photo_1796159221623.jpg';
import patiosEscenaSierra from '../assets/images/patios_escena_sierra_1796159222373.jpg';
import auditorCuteBoss from '../assets/images/auditor_cute_boss_1796159222263.jpg';

export const STITCH_IMAGES = {
  appLogo: donEuroCuteMascot,
  playerAvatar: donEuroCuteMascot,
  donEuroHero: donEuroCuteMascot,
  cordobaBanner: cordobaHeroBanner,
  onboardingHealthPot: patioJuderiaPhoto,
  onboardingPatio: cordobaHeroBanner,
  onboardingAuditor: auditorCuteBoss,
  hotelMiradorCourtyard: hotelMiradorPhoto,
  hotelMiradorDrawer: hotelMiradorPhoto,
  donEuroCelebrating: donEuroCuteMascot,
  donEuroWorried: auditorCuteBoss,
  bossAuditorPortrait: auditorCuteBoss,
  cabinet1Icon: donEuroCuteMascot,
  cabinet2Icon: patioJuderiaPhoto,
  cabinet3Icon: hotelMiradorPhoto,
  cabinet4Icon: patiosEscenaSierra,
  mg1CourtyardKey: patioJuderiaPhoto,
  mg1DonEuro: donEuroCuteMascot,
  donInflacion: auditorCuteBoss,
  patioJuderia: patioJuderiaPhoto,
  patioMirador: hotelMiradorPhoto,
  patioPaseos: cordobaHeroBanner,
  patioRiberaLocked: hotelMiradorPhoto,
  patioEscenaLocked: patiosEscenaSierra,
  patioSierraLocked: patiosEscenaSierra,
  donaPatioAvatar: donEuroCuteMascot,
  donaPatioFull: cordobaHeroBanner,
  auditorFull: auditorCuteBoss,
  shopGeranium: patioJuderiaPhoto,
  shopFountain: cordobaHeroBanner,
  lbMateo:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAWQZD4z58Lu2rO0S76vBrmFNTIdDKQAyt0Tt2dXMT93IYfT-IOBwBVel-tROx7umfUfIfZtQ1yn9snYiKvGQPIa9O5XeA90Wd7JwMlFnPvD7x1VYKqcn_fEG31Gh5oX7pxf-sF5jTQo59GArflz8MdmwW_acGFDsUNkNTcRF0OFWos0819Aw0h1j5MIFS1ue7G8zlM_AfBIlmvnXYdqjaByfn-i9O_YtFMsWCy8CQ',
  lbLucia:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCbO2NFbeNJ_Psc6NNNa15-63csVFQC-jmERIa4L7q3MfCybhb-iPkz62Ddu8zRXT0etoBsm1HGz2HeA3MiVF4LVuJIHbsToZ4y6I4Lc08sXrLMXpRTYyeoeP7hPcKsqOtkLAHgHFENth2kn-erAzhMXGw2ThBjwss0pWqLVWF8TISoni9w-C-8Zhmy02KxxX-kyEt0liO3MPwXW1KlEOh0AdBR57dTfxaUR_n7SsU',
  lbSofia:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBMqC-w9AWloVaYqKqAhHMMmfzQ8GK4r5a27ZlNn54XTwmcLv2Hy7wZMiqKl6hLJc30YERkmJNgiP7SRVp2s7_cUWjG3_ZucVOap6JQLLlbjbiTUatyrjsd-rDtcNE78MTipcjQM2Bm7fXUlMIkj_qsb_clgJLZbL2rQWk6ErcFst_rSXESWsY8eV_e993vSDaS2dhV_fuCLDjEKfnaz88G85Wyc9g-uVkqJX9Ng7I',
  lbCarlos:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDwcxQtYK3M5HG3_B5gqu65-LowsBWFKn5oO644N7yRMIZ6zxLcSq8p-tcCzPMR1V97e1Ar9IKbbf5_Bdur-03VIrbqtAc7vc7u02q4QlHCJklE5TxV4C4Mai87U2EOq8NI3AIzMP3e6URS2m18R-XpsJ168QCCfO6AbHFjs9bAtwHlMaW4GsodY48-9pYqjR4B-AzXo60bj_UpC2LWIsawQbMfkMUTvlDh4AX2CiM',
  lbElena:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCyz-gg9CJ5Tn0Jzb246LtOPb8LoxVwxq3HNBOGg4PYhx8WNz5cXXcbq2OVzbuur13a-i--CVpHGuXXhSGdLTagXksIKOjUejGC0D-Yw7cUveM3zk73gh637ulFuQwlyF69vLvdiTOYHwXgL8esUVBr-Ff6P1kq4jJDLZg7I85EXZ9KlZQ4l15UGWMak4XDdB7DDqcwl63roQ6Zv8DrxzutD3WOFXFiVXJIThzgfA8',
  lbJavier:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCmzWwGzAsDjigFGd8FY6PXHwu7jXVwrYJFkv2liN-kM0J2jHlsOlwYOLnTxIUntr0RNP4tgyGAHpCqN4cIit5GpB6dcc8a02kMyuO9HbQxbeXvibWWeqJk5ZXg8_0-Mr-zH1CUeXZUpo3zGd-bKxcxoXukx0Z8GA-H9c1OS_7HCgnZoXrBOI3W5PQZESuwGRtgpiQs0oIinqD6CCDb4sR1FkvY3g2wGC16n2D-nqM',
  lbCarmen:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBRsp4daWFkODXvk23Mc2UBcMi-PEak2G-LycHoW8rWkP3M0fNcMojZ3PlsgS76cGhMAvULr3ECar7un6fO567sXZILsXTjbAWTb0I9rtxvNVwU3SiH9f6HCYt7O7nBWyUIlpJKtoM1pCbcA0kWmi4Hwan2i3iXGUmshS0LQ3MJflGqH_fIfiQymiIJskssuADyyzyvw58Gm16JxRNksvzamSyU5hqC5zoUBvG8_fs',
};

export const DON_EURO_EXPRESSIONS: DonEuroExpression[] = [
  {
    id: 'happy',
    label: 'Happy',
    quote: '“Every saved euro blooms a new patio!”',
    imageUrl: donEuroCuteMascot,
  },
  {
    id: 'thinking',
    label: 'Thinking',
    quote: '“Check when the cash actually arrives!”',
    imageUrl: donEuroCuteMascot,
  },
  {
    id: 'celebrating',
    label: 'Celebrating',
    quote: '“Olé! Budget safe above €15,000!”',
    imageUrl: donEuroCuteMascot,
  },
  {
    id: 'worried',
    label: 'Worried',
    quote: '“Careful—a supplier bill falls due soon!”',
    imageUrl: auditorCuteBoss,
  },
  {
    id: 'shocked',
    label: 'Shocked',
    quote: '“€0 cash?! A €500 rescue loan saves us!”',
    imageUrl: auditorCuteBoss,
  },
  {
    id: 'proud',
    label: 'Proud',
    quote: '“You beat The Auditor across all 6 topics!”',
    imageUrl: donEuroCuteMascot,
  },
];

export const DISTRICT_NODE_ORDER = ['node1', 'node2', 'node3', 'node4', 'node5', 'node6'] as const;

export const CAMPAIGN_NODES: CampaignNode[] = [
  {
    id: 'node1',
    level: 1,
    topicId: 1,
    trialLabel: 'Topic 1 · 10 Qs',
    name: 'La Judería',
    shortName: 'La Judería',
    patioId: 'juderia',
    description: 'Profit vs. cash, deposits & occupancy.',
    icon: 'restaurant',
    imageUrl: patioJuderiaPhoto,
    objectives: ['Profit vs Cash', 'Occupancy'],
    maxStars: 3,
    rewardCoins: 100,
  },
  {
    id: 'node2',
    level: 2,
    topicId: 2,
    trialLabel: 'Topic 2 · 10 Qs',
    name: 'Hotel Mirador',
    shortName: 'Hotel Mirador',
    patioId: 'mirador',
    description: 'Balance sheet, working capital, ROA & ROE.',
    icon: 'storefront',
    imageUrl: hotelMiradorPhoto,
    objectives: ['Working Capital', 'ROA & ROE'],
    maxStars: 3,
    rewardCoins: 100,
  },
  {
    id: 'node3',
    level: 3,
    topicId: 3,
    trialLabel: 'Topic 3 · 10 Qs',
    name: 'Paseos del Mirador',
    shortName: 'Paseos Mirador',
    patioId: 'paseos',
    description: 'Margins, break-even round-up & seasons.',
    icon: 'query_stats',
    imageUrl: cordobaHeroBanner,
    objectives: ['Break-Even', 'Margins'],
    maxStars: 3,
    rewardCoins: 100,
  },
  {
    id: 'node4',
    level: 4,
    topicId: 4,
    trialLabel: 'Topic 4 · 10 Qs',
    name: 'Hotel Ribera Clara',
    shortName: 'Ribera Clara',
    patioId: 'ribera',
    description: 'Feb–Jul cash budgets & €15,000 minimum.',
    icon: 'account_balance',
    imageUrl: hotelMiradorPhoto,
    objectives: ['Cash Budget', 'Due Dates'],
    maxStars: 3,
    rewardCoins: 100,
  },
  {
    id: 'node5',
    level: 5,
    topicId: 5,
    trialLabel: 'Topic 5 · 10 Qs',
    name: 'Patios en Escena',
    shortName: 'Patios Escena',
    patioId: 'escena',
    description: 'NPV at 8%, payback & IRR.',
    icon: 'theater_comedy',
    imageUrl: patiosEscenaSierra,
    objectives: ['NPV @ 8%', 'Payback & IRR'],
    maxStars: 3,
    rewardCoins: 100,
  },
  {
    id: 'node6',
    level: 6,
    topicId: 6,
    trialLabel: 'Topic 6 · 10 Qs',
    name: 'Sierra Walks',
    shortName: 'Sierra Walks',
    patioId: 'sierra',
    description: 'Loans, WACC & September cash buffers.',
    icon: 'landscape',
    imageUrl: patiosEscenaSierra,
    objectives: ['Debt & WACC', 'Cash Buffer'],
    maxStars: 3,
    rewardCoins: 100,
  },
  {
    id: 'boss',
    level: 7,
    topicId: 0,
    trialLabel: 'Final Boss · 15 Qs',
    name: 'The Auditor',
    shortName: 'The Auditor',
    patioId: '',
    description: '15 random questions, 20 seconds each.',
    icon: 'gavel',
    imageUrl: auditorCuteBoss,
    objectives: ['All 6 Topics', '20s Timer'],
    maxStars: 3,
    rewardCoins: 500,
    isBoss: true,
  },
];

// Course-grounded Mini-Game 1 (Round 1 = exact Topic 1, 2 & 4 cases)
export const COURSE_SWIPE_EVENTS: SwipeEventCard[] = [
  {
    id: 'cg-e1',
    category: 'TOPIC 1 • DEPOSITS',
    text: 'A guest pays a €100 deposit in March for a €300 stay in August',
    answer: 'right',
    explain:
      'Topic 1: Cash receipt arrives in March (+€100 cash), while €300 sales revenue is recorded in August when delivered!',
  },
  {
    id: 'cg-e2',
    category: 'TOPIC 1 • JUNE TOURS',
    text: 'Rutas del Patio sells €200 of tours today and collects €200 cash on departure',
    answer: 'up',
    explain:
      'Topic 1: Immediate cash sales boost BOTH cash in the register and earned revenue/profit.',
  },
  {
    id: 'cg-e3',
    category: 'TOPIC 1 • FINANCING',
    text: 'The bank credits a €5,000 loan to the tourism business account',
    answer: 'right',
    explain:
      'Topic 1: A loan brings Cash in (+€5,000), but creates a repayment obligation—it is financing, not revenue!',
  },
  {
    id: 'cg-e4',
    category: 'TOPIC 1 • JUNE CREDIT',
    text: 'In June the business delivers €6,000 of tours, with €3,500 still unpaid by clients',
    answer: 'left',
    explain:
      'Topic 1: All €6,000 counts toward June revenue/profit even before customers settle the €3,500 receivable!',
  },
  {
    id: 'cg-e5',
    category: 'TOPIC 4 • RIBERA CLARA',
    text: 'Hotel Ribera Clara pays €17,120 in March staff wages on 28 March',
    answer: 'up',
    explain:
      'Topic 4: March wages paid in March reduce BOTH March operating profit and the March cash balance.',
  },
  {
    id: 'cg-e6',
    category: 'TOPIC 1 • EQUIPMENT',
    text: 'Business buys €6,000 audio equipment today (3-year life, paid in full up front)',
    answer: 'right',
    explain:
      'Topic 1: Full €6,000 leaves cash today, whereas Profit & Loss only charges €2,000/year depreciation!',
  },
];

export const RANDOM_SWIPE_POOL: SwipeEventCard[] = [
  {
    id: 'rg-e1',
    category: 'TOPIC 2 • AGENCIA HORIZONTE',
    text: 'Travel agency collects €60,000 gross booking, passing €54,000 to suppliers; keeps €6,000 commission',
    answer: 'up',
    explain:
      'Only the €6,000 commission is the agency’s own income; the rest belongs to suppliers.',
  },
  {
    id: 'rg-e2',
    category: 'TOPIC 4 • OTA SETTLEMENT',
    text: 'Hotel Ribera Clara completes an April stay; net €20,492 arrives on 20 April',
    answer: 'up',
    explain:
      'Delivered in April and settled in cash on 20 April—impacts both revenue and cash!',
  },
  {
    id: 'rg-e3',
    category: 'TOPIC 4 • INVOICE TERMS',
    text: 'Group invoice dated 13 February (€8,000) granted 30-day payment terms',
    answer: 'left',
    explain:
      'Revenue is earned on service delivery, while cash is not expected until 15 March (+30 days).',
  },
  {
    id: 'rg-e4',
    category: 'TOPIC 6 • OWNERS EQUITY',
    text: 'Owners inject €15,000 equity in March for Sierra Walks vehicle purchase',
    answer: 'right',
    explain:
      'Owners’ capital increases Cash in March, but equity financing is never sales revenue or profit.',
  },
  {
    id: 'rg-e5',
    category: 'TOPIC 5 • SUNK COST',
    text: 'A €2,000 preliminary study was already paid before deciding on Patios en Escena',
    answer: 'right',
    explain:
      'The €2,000 cash already left previously and is a sunk cost—excluded from future incremental appraisal.',
  },
  {
    id: 'rg-e6',
    category: 'TOPIC 1 • DEPRECIATION',
    text: 'Annual €2,000 depreciation charge on previously purchased audio guides',
    answer: 'left',
    explain:
      'Depreciation is an accounting expense reducing Profit, with €0 cash outflow this year!',
  },
];

// Course-grounded Mini-Game 3 (Hotel Ribera Clara Feb–Jul schedule)
// Opening balance Feb = €36,540; Minimum cash = €15,000.
// Baseline values are computed so that placing chips in their real Ribera Clara months reproduces exact closing balances:
// Feb: 17,749 | Mar: -2,329 | Apr: 12,949 | May: 43,874 | Jun: 65,780 | Jul: 57,986.
export const RIBERA_CLARA_OPENING = 36540;
export const RIBERA_CLARA_MIN = 15000;
export const RIBERA_CLARA_BASELINE: [number, number, number, number, number, number] = [
  -3048,   // Feb net (-18,791) minus Feb chip (-15,743)
  8287,    // Mar net (-20,078) minus Mar chips (+14,476 - 23,010 - 19,831 = -28,365)
  -5214,   // Apr net (+15,278) minus Apr chip (+20,492)
  30925,   // May net (+30,925)
  21906,   // Jun net (+21,906)
  -7794,   // Jul net (-7,794)
];

export const RIBERA_CLARA_CHIPS: BudgetChip[] = [
  { id: 'rc-feb-inv', label: '-€15,743 Breakfast Inv (Feb)', amount: -15743, type: 'payment' },
  { id: 'rc-mar-bal', label: '+€14,476 Direct Balances', amount: 14476, type: 'receipt' },
  { id: 'rc-mar-staff', label: '-€23,010 Staff Payments', amount: -23010, type: 'payment' },
  { id: 'rc-mar-inv', label: '-€19,831 Breakfast Inv (25 Mar)', amount: -19831, type: 'payment' },
  { id: 'rc-apr-ota', label: '+€20,492 Net OTA Settlement', amount: 20492, type: 'receipt' },
];

export const RIBERA_INITIAL_PLACED: Record<number, string[]> = {
  0: ['rc-feb-inv'],
  1: ['rc-mar-bal', 'rc-mar-staff', 'rc-mar-inv'],
  2: ['rc-apr-ota'],
  3: [],
  4: [],
  5: [],
};

// Course-grounded Mini-Game 4 (Patios en Escena 4-year @ 8% and Transfer Case 3-year @ 10%)
export const PATIOS_ESCENA_NPV_CARDS: NpvYearCard[] = [
  { year: 1, nominal: 16000 },
  { year: 2, nominal: 19000 },
  { year: 3, nominal: 22000 },
  { year: 4, nominal: 27000 },
];

export const TRANSFER_CASE_NPV_CARDS: NpvYearCard[] = [
  { year: 1, nominal: 8000 },
  { year: 2, nominal: 9000 },
  { year: 3, nominal: 10000 },
];

export const PATIO_DISTRICTS: PatioDistrict[] = [
  {
    id: 'juderia',
    topicId: 1,
    nodeId: 'node1',
    name: 'La Judería',
    imageUrl: patioJuderiaPhoto,
    weeklyIncome: 140,
    bloomLevel: 1,
    donaQuote: '“¡Olé! Topic 1 cash vs. profit mastered—La Judería is blooming!”',
    lockedQuote: '“Score 1★ on Topic 1 to bloom La Judería.”',
  },
  {
    id: 'mirador',
    topicId: 2,
    nodeId: 'node2',
    name: 'Hotel Mirador',
    imageUrl: hotelMiradorPhoto,
    weeklyIncome: 185,
    bloomLevel: 1,
    donaQuote: '“Hotel Mirador shines! Working capital & ROA keep it strong.”',
    lockedQuote: '“Score 1★ on Topic 2 to bloom Hotel Mirador.”',
  },
  {
    id: 'paseos',
    topicId: 3,
    nodeId: 'node3',
    name: 'Paseos del Mirador',
    imageUrl: cordobaHeroBanner,
    weeklyIncome: 220,
    bloomLevel: 1,
    donaQuote: '“200+ places cleared! Geraniums thrive above break-even.”',
    lockedQuote: '“Score 1★ on Topic 3 to bloom Paseos del Mirador.”',
  },
  {
    id: 'ribera',
    topicId: 4,
    nodeId: 'node4',
    name: 'Hotel Ribera Clara',
    imageUrl: hotelMiradorPhoto,
    weeklyIncome: 260,
    bloomLevel: 1,
    donaQuote: '“No March dip can stop you—Ribera Clara stays liquid!”',
    lockedQuote: '“Score 1★ on Topic 4 to bloom Ribera Clara.”',
  },
  {
    id: 'escena',
    topicId: 5,
    nodeId: 'node5',
    name: 'Patios en Escena',
    imageUrl: patiosEscenaSierra,
    weeklyIncome: 310,
    bloomLevel: 1,
    donaQuote: '“+€8,414.37 NPV approved! Lanterns glow on stage.”',
    lockedQuote: '“Score 1★ on Topic 5 to bloom Patios en Escena.”',
  },
  {
    id: 'sierra',
    topicId: 6,
    nodeId: 'node6',
    name: 'Sierra Walks',
    imageUrl: patiosEscenaSierra,
    weeklyIncome: 380,
    bloomLevel: 1,
    donaQuote: '“WACC & buffers balanced—Sierra Walks overlooks Córdoba!”',
    lockedQuote: '“Score 1★ on Topic 6 to bloom Sierra Walks.”',
  },
];

export const SHOP_ITEMS: ShopItem[] = [
  {
    id: 'hint',
    name: "Banker's Hint",
    description: 'Free quiz hint + slide support (€50 value).',
    price: 50,
    category: 'powerups',
    icon: 'lightbulb',
    iconBg: 'bg-primary-fixed',
    iconColor: 'text-on-primary-fixed',
  },
  {
    id: 'heart',
    name: 'Extra Heart',
    description: '+1 max life (up to 5) for tough trials.',
    price: 200,
    category: 'powerups',
    icon: 'favorite',
    iconBg: 'bg-error-container',
    iconColor: 'text-on-error-container',
  },
  {
    id: 'shield',
    name: 'Auditor Shield',
    description: 'Blocks one -€150 penalty & life loss.',
    price: 350,
    category: 'powerups',
    icon: 'shield',
    iconBg: 'bg-tertiary-fixed',
    iconColor: 'text-on-tertiary-fixed',
  },
  {
    id: 'xp',
    name: 'Double-XP Boost',
    description: '2x XP on your next 3 correct answers.',
    price: 300,
    category: 'powerups',
    icon: 'auto_awesome',
    iconBg: 'bg-secondary-fixed',
    iconColor: 'text-on-secondary-fixed',
  },
  {
    id: 'geranium',
    name: 'Geranium Wall Pot',
    description: 'Brightens your patio (+25 XP).',
    price: 150,
    category: 'patio',
    icon: 'local_florist',
    iconBg: 'bg-tertiary-fixed',
    iconColor: 'text-on-tertiary-fixed',
    imageUrl: patioJuderiaPhoto,
  },
  {
    id: 'fountain',
    name: 'Azulejo Fountain',
    description: 'Courtyard centerpiece (+45 XP).',
    price: 500,
    category: 'patio',
    icon: 'water_drop',
    iconBg: 'bg-primary-fixed',
    iconColor: 'text-on-primary-fixed',
    imageUrl: cordobaHeroBanner,
  },
];

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {
    id: 'first_trial',
    name: 'First Ledger Cleared',
    description: 'Pass 1 district (≥50%).',
    icon: 'verified',
    tone: 'cobalt',
  },
  {
    id: 'perfect_three',
    name: '3-Star Strategist',
    description: 'Score 90%+ in any district.',
    icon: 'star',
    tone: 'gold',
  },
  {
    id: 'streak_x3',
    name: 'x3 Streak Master',
    description: 'Hit max x3 answer streak.',
    icon: 'local_fire_department',
    tone: 'crimson',
  },
  {
    id: 'patio_collector',
    name: 'Patio Collector',
    description: 'Bloom 3+ Córdoba patios.',
    icon: 'potted_plant',
    tone: 'emerald',
  },
  {
    id: 'loan_free_survivor',
    name: 'Loan-Free Survivor',
    description: 'Clear a district with 0 loans.',
    icon: 'savings',
    tone: 'emerald',
  },
  {
    id: 'full_campaign',
    name: 'Córdoba Treasurer',
    description: 'Clear all 6 campaign topics.',
    icon: 'castle',
    tone: 'cobalt',
  },
  {
    id: 'auditor_vanquished',
    name: 'Auditor Vanquished',
    description: 'Beat The Auditor Boss Exam.',
    icon: 'gavel',
    tone: 'crimson',
  },
  {
    id: 'arcade_champion',
    name: 'Arcade Tactician',
    description: 'Win NPV Boss Rush.',
    icon: 'sports_esports',
    tone: 'gold',
  },
];

export const WEEKLY_LEADERBOARD_OTHERS: LeaderboardEntry[] = [
  { id: 'mateo', name: 'Mateo R.', level: 7, cash: 3250, avatarUrl: STITCH_IMAGES.lbMateo },
  { id: 'lucia', name: 'Lucía G.', level: 6, cash: 2650, avatarUrl: STITCH_IMAGES.lbLucia },
  { id: 'sofia', name: 'Sofía M.', level: 5, cash: 2150, avatarUrl: STITCH_IMAGES.lbSofia },
  { id: 'carlos', name: 'Carlos V.', level: 4, cash: 1750, avatarUrl: STITCH_IMAGES.lbCarlos },
  { id: 'elena', name: 'Elena P.', level: 3, cash: 1450, avatarUrl: STITCH_IMAGES.lbElena },
  { id: 'javier', name: 'Javier L.', level: 2, cash: 1150, avatarUrl: STITCH_IMAGES.lbJavier },
  { id: 'carmen', name: 'Carmen D.', level: 1, cash: 850, avatarUrl: STITCH_IMAGES.lbCarmen },
];

export const ALLTIME_LEADERBOARD_OTHERS: LeaderboardEntry[] = [
  { id: 'lucia', name: 'Lucía G.', level: 12, cash: 6450, avatarUrl: STITCH_IMAGES.lbLucia },
  { id: 'mateo', name: 'Mateo R.', level: 11, cash: 5800, avatarUrl: STITCH_IMAGES.lbMateo },
  { id: 'carlos', name: 'Carlos V.', level: 9, cash: 4650, avatarUrl: STITCH_IMAGES.lbCarlos },
  { id: 'sofia', name: 'Sofía M.', level: 8, cash: 3900, avatarUrl: STITCH_IMAGES.lbSofia },
  { id: 'elena', name: 'Elena P.', level: 6, cash: 2950, avatarUrl: STITCH_IMAGES.lbElena },
  { id: 'javier', name: 'Javier L.', level: 5, cash: 2200, avatarUrl: STITCH_IMAGES.lbJavier },
  { id: 'carmen', name: 'Carmen D.', level: 4, cash: 1650, avatarUrl: STITCH_IMAGES.lbCarmen },
];

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Picks `count` (default 10) questions for a topic, ensuring mixed question types
 * (numeric, mcq, truefalse) when present in the topic's pool.
 */
export function pickDistrictQuestions(
  topicId: number,
  count = config.rules.questionsPerLevel
): CourseQuestion[] {
  const pool = questions.filter((q) => q.topic === topicId);
  if (pool.length <= count) return shuffleArray(pool);

  const mcqs = shuffleArray(pool.filter((q) => q.type === 'mcq'));
  const tfs = shuffleArray(pool.filter((q) => q.type === 'truefalse'));
  const nums = shuffleArray(pool.filter((q) => q.type === 'numeric'));

  const picked: CourseQuestion[] = [];
  const usedIds = new Set<string>();

  // Guarantee at least 1 of each type available in the topic
  if (mcqs.length > 0) {
    picked.push(mcqs[0]);
    usedIds.add(mcqs[0].id);
  }
  if (tfs.length > 0) {
    picked.push(tfs[0]);
    usedIds.add(tfs[0].id);
  }
  if (nums.length > 0) {
    picked.push(nums[0]);
    usedIds.add(nums[0].id);
  }

  const remaining = shuffleArray(pool.filter((q) => !usedIds.has(q.id)));
  for (const q of remaining) {
    if (picked.length >= count) break;
    picked.push(q);
  }

  return shuffleArray(picked);
}

/**
 * Picks `count` (default 15) random questions from the `bossPool: true` subset across all topics.
 */
export function pickBossQuestions(
  count = config.rules.bossQuestions
): CourseQuestion[] {
  const pool = questions.filter((q) => q.bossPool);
  return shuffleArray(pool).slice(0, Math.min(count, pool.length));
}

export function getTopicMeta(topicId: number) {
  return config.topics.find((t) => t.id === topicId);
}
