export interface SlidePdfFile {
  topic: number;
  title: string;
  fileUrl: string;
  totalPages: number;
}

export interface SlideSupportEntry {
  questionId: string;
  topic: number;
  slideTitle: string;
  sourceRef: string;
  pdfPage?: number;
  conceptRule: string;
  steps: string[];
  table?: {
    caption: string;
    headers: string[];
    rows: (string | number)[][];
  };
  watchOut?: string;
}

export const TOPIC_PDF_FILES: Record<number, SlidePdfFile> = {
  2: {
    topic: 2,
    title: 'Topic 2 — Visual Slides (Hotel Mirador & Financial Statements)',
    fileUrl: '/assets/aistudio/Topic_2_-_Visual_slides_English__1__4afbb533.pdf',
    totalPages: 56,
  },
  3: {
    topic: 3,
    title: 'Topic 3 — Cost-Volume-Profit & Break-Even (Paseos del Mirador)',
    fileUrl: '/assets/aistudio/Topic_3_-_Slides_-_English_08684507.pdf',
    totalPages: 35,
  },
  4: {
    topic: 4,
    title: 'Unit 4 — Cash Budgets & Seasonal Planning (Hotel Ribera Clara)',
    fileUrl: '/assets/aistudio/Unit_4_-_Cash_budgets_and_seasonal_financial_planing__-__Reparado_cc1e5c07.pdf',
    totalPages: 64,
  },
  5: {
    topic: 5,
    title: 'Topic 5 — Investment Appraisal (Patios en Escena)',
    fileUrl: '/assets/aistudio/Topic_5_-_Presentation_-_British_English_74c8b62f.pdf',
    totalPages: 46,
  },
  6: {
    topic: 6,
    title: 'Topic 6 — Financing & Risk (Guided Walks Expansion)',
    fileUrl: '/assets/aistudio/Topic_6_-_Final_presentation_-_British_English_99550b8d.pdf',
    totalPages: 35,
  },
};

const MIRADOR_BS_TABLE = {
  caption: 'Hotel Mirador — Balance Sheet Inputs (Topic 2, Slides 7–8)',
  headers: ['Item (€k)', 'Year 1', 'Year 2'],
  rows: [
    ['Building & Equipment (Non-current)', '900', '960'],
    ['Inventory + Receivables + Cash (Current)', '20 + 120 + 60 = 200', '25 + 185 + 30 = 240'],
    ['Equity', '550', '590'],
    ['Long-Term Debt', '350', '330'],
    ['Short-Term Debt (Current Liabilities)', '200', '280'],
  ],
};

const MIRADOR_IS_TABLE = {
  caption: 'Hotel Mirador — Income Statement Inputs (Topic 2, Slides 11–13)',
  headers: ['Line Item (€k)', 'Year 1', 'Year 2'],
  rows: [
    ['Sales Revenue', '1,000', '1,200'],
    ['Operating Expenses (incl. Depreciation)', '900', '1,110'],
    ['Interest Expense', '30', '34'],
    ['Corporate Tax', '20', '16'],
  ],
};

const PASEOS_BASE_TABLE = {
  caption: 'Paseos del Mirador — Unit Economics (Topic 3, Slides 8–16)',
  headers: ['Parameter', 'Base Case', 'Source'],
  rows: [
    ['Ticket Price (p)', '€30 / place', 'Slide 9'],
    ['Variable Cost (v = €8 admission + €2 materials)', '€10 / place', 'Slide 8'],
    ['Fixed Monthly Costs (F)', '€4,000 / month', 'Slide 13'],
    ['Schedule Capacity (20 departures × 15 max)', '300 places / month', 'Slide 21'],
  ],
};

const RIBERA_BUDGET_TABLE = {
  caption: 'Hotel Ribera Clara — Monthly Cash Flows (Topic 4, Slides 23, 30, 32)',
  headers: ['Month', 'Receipts (€)', 'Payments (€)', 'Opening Cash (€)'],
  rows: [
    ['February', '32,754', '51,545', '36,540'],
    ['March', '41,663', '61,741', 'Feb Closing'],
    ['April', '58,210', '42,932', 'Mar Closing'],
    ['May', '75,230', '44,305', 'Apr Closing'],
    ['June', '63,515', '41,609', 'May Closing'],
    ['July', '35,925', '43,719', 'Jun Closing'],
  ],
};

const PATIOS_CF_TABLE = {
  caption: 'Patios en Escena — 4-Year Case Schedule (Topic 5, Slides 6–12)',
  headers: ['Period', 'Project Components', 'Notes'],
  rows: [
    ['Year 0 (I₀)', 'Staging €24k + AV €18k + Content €12k + Deposit €2k + Op. Res. €4k', 'Excludes €2k sunk study & €30k loan'],
    ['Year 1', 'With project €19k vs Alternative rental €3k', 'Incremental = With − Without'],
    ['Year 2', 'With project €22k vs Alternative rental €3k', 'Discount rate k = 8%'],
    ['Year 3', 'With project €25k vs Alternative rental €3k', 'Cumulative tracks recovery'],
    ['Year 4', 'Op. €24k vs €3k + Deposit €2k + Op. Res. €4k (+€3.5k sale − €3.5k dismantle)', 'Terminal inflows at year-end'],
  ],
};

const GUIDED_WALKS_TABLE = {
  caption: 'Guided Walks — Options A vs B & Sep Threshold (Topic 6, Slides 17–29)',
  headers: ['Feature', 'Option A', 'Option B'],
  rows: [
    ['Equipment Total (€40,000)', '€10k Equity + €30k Loan', '€15k Equity + €25k Loan'],
    ['Explicit Financing Cost', '€4,200', '€4,500'],
    ['September Instalment Due', '€5,800', '€3,500'],
    ['Expected Sep Cash Before Instalment', '€7,000', '€7,000 (Adverse: €5,200)'],
    ['Minimum Cash Buffer Target', '€2,000', '€2,000'],
  ],
};

export const SLIDE_SUPPORT_MAP: Record<string, SlideSupportEntry> = {
  // ================= TOPIC 1 =================
  'T1-01': {
    questionId: 'T1-01',
    topic: 1,
    slideTitle: 'Accrual Revenue vs. Cash Receipt',
    sourceRef: 'Topic 1, slides 7-8',
    conceptRule: 'Revenue is recognised in the month the service is delivered to the guest, regardless of when the cash deposit or final transfer is collected.',
    steps: [
      'Check which stays were physically delivered in March (not booked for April/May).',
      'Count the full value of stays delivered in March as March sales revenue.',
      'Exclude advance deposits collected in March for stays taking place in later months.',
    ],
    watchOut: 'Never confuse cash received on booking with accrual sales revenue.',
  },
  'T1-02': {
    questionId: 'T1-02',
    topic: 1,
    slideTitle: 'Closing Cash Balance Roll-Forward',
    sourceRef: 'Topic 1, slide 13',
    conceptRule: 'Cash at the end of any period equals opening cash plus all actual money received minus all actual money paid.',
    steps: [
      'Start with the opening bank/cash balance given in the scenario.',
      'Add only actual cash receipts collected during the period.',
      'Subtract only actual cash payments made during the period.',
    ],
  },
  'T1-03': {
    questionId: 'T1-03',
    topic: 1,
    slideTitle: 'Monthly Profit (Revenue vs. Expenses)',
    sourceRef: 'Topic 1, slide 23',
    conceptRule: 'Accounting profit compares earned revenue for the month against incurred expenses for that same month (not cash timing).',
    steps: [
      'Take June earned revenue (services delivered in June).',
      'Subtract June incurred operating expenses (even if paid in July or billed earlier).',
      'Result = Revenue − Expenses.',
    ],
  },
  'T1-04': {
    questionId: 'T1-04',
    topic: 1,
    slideTitle: 'Forecast Closing Cash When Collections Lag',
    sourceRef: 'Topic 1, slide 24',
    conceptRule: 'A profitable month can still end with negative cash if suppliers are paid immediately while customers or agencies pay later.',
    steps: [
      'Take June opening cash balance.',
      'Add ONLY cash actually collected in June (ignore credit sales collected later).',
      'Subtract cash actually paid out in June.',
    ],
    watchOut: 'Credit sales contribute to profit immediately, but do NOT help June cash until collected.',
  },
  'T1-05': {
    questionId: 'T1-05',
    topic: 1,
    slideTitle: 'Profitable ≠ Liquid',
    sourceRef: 'Topic 1, slides 24, 29',
    conceptRule: 'Profit measures economic value created; cash liquidity measures whether money is in the bank on the exact due dates.',
    steps: [
      'Compare timing of collections (e.g., 30–60 day receivables or deposits) vs supplier payments.',
      'Remember capital expenditures and loan repayments drain cash without lowering profit immediately.',
    ],
  },
  'T1-06': {
    questionId: 'T1-06',
    topic: 1,
    slideTitle: 'Owner Capital Injection in the Cash Account',
    sourceRef: 'Topic 1, slide 26',
    conceptRule: 'Owner equity injections are real cash receipts that raise the bank balance, even though they are NOT sales revenue.',
    steps: [
      'Add the owner capital contribution to opening cash + customer receipts.',
      'Subtract all cash payments made during the period.',
    ],
  },
  'T1-07': {
    questionId: 'T1-07',
    topic: 1,
    slideTitle: 'Straight-Line Annual Depreciation',
    sourceRef: 'Topic 1, slide 28',
    conceptRule: 'Equipment cost is paid in cash upfront, but in the Income Statement it is spread evenly over its useful life as non-cash depreciation expense.',
    steps: [
      'Identify the purchase cost of the asset.',
      'Divide by the useful life in years: Annual Depreciation = Cost / Useful life.',
    ],
  },
  'T1-08': {
    questionId: 'T1-08',
    topic: 1,
    slideTitle: 'Pure Cash Flow Isolation',
    sourceRef: 'Topic 1, slides 30-33',
    conceptRule: 'Non-cash expenses like depreciation and uncollected invoices must be ignored when calculating closing cash.',
    steps: [
      'Start from Opening Cash.',
      'Include only actual cash inflows and actual cash outflows.',
      'Compute Closing = Opening + Receipts − Payments.',
    ],
  },
  'T1-09': {
    questionId: 'T1-09',
    topic: 1,
    slideTitle: 'Financing Receipts vs. Revenue',
    sourceRef: 'Topic 1, slides 15, 19-20',
    conceptRule: 'Money borrowed from a bank enters the bank account as a cash receipt, but creates a liability to repay—never operating revenue.',
    steps: [
      'Ask: Was a tourism service sold, or must the funds be returned?',
      'Classify borrowed funds as a financing cash receipt / liability, not sales profit.',
    ],
  },
  'T1-10': {
    questionId: 'T1-10',
    topic: 1,
    slideTitle: 'Intermediary Gross Bookings vs. Own Revenue',
    sourceRef: 'Topic 1, slide 42',
    conceptRule: 'Online travel agencies (OTAs) and intermediaries handle gross guest payments, but only their commission is own revenue.',
    steps: [
      'Identify the total gross booking amount collected from guests.',
      'Separate the share passed on to hotels/suppliers from the intermediary’s retained fee/commission.',
    ],
  },
  'T1-11': {
    questionId: 'T1-11',
    topic: 1,
    slideTitle: 'Capacity Utilisation / Occupancy Rate',
    sourceRef: 'Topic 1, slide 39',
    conceptRule: 'Occupancy rate measures how much of total available capacity was sold.',
    steps: [
      'Divide rooms/places sold by total rooms/places available.',
      'Multiply by 100 to express as a percentage.',
    ],
  },
  'T1-12': {
    questionId: 'T1-12',
    topic: 1,
    slideTitle: 'Tour Departure Revenue vs. Mixed Costs',
    sourceRef: 'Topic 1, slide 38',
    conceptRule: 'Separate per-departure costs (guide fee) from per-participant variable costs (tickets/materials) before subtracting from tour revenue.',
    steps: [
      'Compute Tour Revenue = participants × ticket price.',
      'Compute Total Tour Cost = fixed per-departure guide fee + (participants × per-person cost).',
      'Subtract Total Tour Cost from Tour Revenue.',
    ],
  },
  'T1-13': {
    questionId: 'T1-13',
    topic: 1,
    slideTitle: 'Seasonal Cash Carry-Forward',
    sourceRef: 'Topic 1, slides 45-47',
    conceptRule: 'The closing cash balance of high/shoulder season becomes the opening cash balance of low season.',
    steps: [
      'Compute High Season closing cash first (Opening + Receipts − Payments).',
      'Carry that exact balance forward as Low Season opening cash.',
      'Add Low Season receipts and subtract Low Season payments.',
    ],
  },

  // ================= TOPIC 2 =================
  'T2-01': {
    questionId: 'T2-01',
    topic: 2,
    slideTitle: 'Balance Sheet Fundamental Equation',
    sourceRef: 'Topic 2, slides 5, 8, 13',
    pdfPage: 8,
    conceptRule: 'Total Assets (economic structure) must always equal Total Financing (Equity + Long-Term Liabilities + Current Liabilities).',
    steps: [
      'Sum Equity + Non-current Liabilities + Current Liabilities (or sum Non-current Assets + Current Assets).',
      'Confirm both sides of the Balance Sheet balance identically.',
    ],
    table: MIRADOR_BS_TABLE,
  },
  'T2-02': {
    questionId: 'T2-02',
    topic: 2,
    slideTitle: 'Operating Profit (EBIT)',
    sourceRef: 'Topic 2, slides 11, 13',
    pdfPage: 13,
    conceptRule: 'Operating Profit measures core hospitality operations before financing interest and corporate taxes.',
    steps: [
      'Start with Sales Revenue for the chosen year.',
      'Subtract all Operating Expenses (staff, consumables, external services, depreciation).',
      'Stop BEFORE subtracting Interest and Tax.',
    ],
    table: MIRADOR_IS_TABLE,
  },
  'T2-03': {
    questionId: 'T2-03',
    topic: 2,
    slideTitle: 'Net Profit (Bottom Line)',
    sourceRef: 'Topic 2, slide 13',
    pdfPage: 13,
    conceptRule: 'Net Profit deducts both financing interest and corporate income taxes from Operating Profit.',
    steps: [
      'Take Operating Profit (Sales − Operating Expenses).',
      'Subtract Interest Expense and Tax Expense.',
    ],
    table: MIRADOR_IS_TABLE,
  },
  'T2-04': {
    questionId: 'T2-04',
    topic: 2,
    slideTitle: 'Agencia Horizonte — Intermediary Profit',
    sourceRef: 'Topic 2, slides 15-17',
    pdfPage: 16,
    conceptRule: 'An agency that collects €60,000 for suppliers (€54,000 due in 1 week) only earns its €6,000 commission as own revenue.',
    steps: [
      'Identify own commission earned (€6,000).',
      'Subtract the agency’s own operating expenses (€4,000).',
      'Ignore gross client receipts passed on to hotels/guides.',
    ],
    watchOut: 'Slide 17 warns: Do not fund an €8,000 marketing campaign from €60,000 of client money owed to suppliers!',
  },
  'T2-05': {
    questionId: 'T2-05',
    topic: 2,
    slideTitle: 'Working Capital (Liquidity Cushion)',
    sourceRef: 'Topic 2, slides 19, 23, 29',
    pdfPage: 19,
    conceptRule: 'Working Capital = Current Assets − Current Liabilities. Negative Working Capital signals short-term debt exceeds short-term assets.',
    steps: [
      'Sum Current Assets (Inventory + Receivables + Cash).',
      'Identify Current Liabilities (Short-term debt / payables due within 12 months).',
      'Subtract Current Liabilities from Current Assets.',
    ],
    table: MIRADOR_BS_TABLE,
  },
  'T2-06': {
    questionId: 'T2-06',
    topic: 2,
    slideTitle: 'Current Ratio (Short-Term Liquidity)',
    sourceRef: 'Topic 2, slides 20, 29',
    pdfPage: 20,
    conceptRule: 'Current Ratio divides Current Assets by Current Liabilities. Values below 1.00 show current assets do not cover short-term debt.',
    steps: [
      'Total Current Assets = Inventory + Receivables + Cash.',
      'Divide Current Assets by Current Liabilities and round to 2 decimals.',
    ],
    table: MIRADOR_BS_TABLE,
  },
  'T2-07': {
    questionId: 'T2-07',
    topic: 2,
    slideTitle: 'Indebtedness Ratio (%)',
    sourceRef: 'Topic 2, slides 24, 29',
    pdfPage: 24,
    conceptRule: 'Indebtedness measures the share of Total Assets financed by external debt (Long-Term + Short-Term Liabilities).',
    steps: [
      'Sum Long-Term Debt + Current Liabilities = Total Liabilities.',
      'Divide Total Liabilities by Total Assets and multiply by 100.',
    ],
    table: MIRADOR_BS_TABLE,
  },
  'T2-08': {
    questionId: 'T2-08',
    topic: 2,
    slideTitle: 'Balance-Sheet Solvency Ratio',
    sourceRef: 'Topic 2, slides 25, 29',
    pdfPage: 25,
    conceptRule: 'Balance-Sheet Solvency = Total Assets / Total Liabilities. Above 1.00 means total assets cover all total debts (positive net worth).',
    steps: [
      'Take Total Assets and divide by Total Liabilities (Long-Term + Short-Term).',
      'Round to 2 decimal places.',
    ],
    table: MIRADOR_BS_TABLE,
  },
  'T2-09': {
    questionId: 'T2-09',
    topic: 2,
    slideTitle: 'Operating Profit Margin (%)',
    sourceRef: 'Topic 2, slides 27, 40',
    pdfPage: 40,
    conceptRule: 'Operating Margin shows what percentage of every euro of sales turns into core Operating Profit.',
    steps: [
      'Compute Operating Profit = Sales − Operating Expenses.',
      'Divide Operating Profit by Sales Revenue and multiply by 100.',
    ],
    table: MIRADOR_IS_TABLE,
  },
  'T2-10': {
    questionId: 'T2-10',
    topic: 2,
    slideTitle: 'Net Profit Margin (%)',
    sourceRef: 'Topic 2, slide 40',
    pdfPage: 40,
    conceptRule: 'Net Margin shows what percentage of sales remains as final Net Profit after interest and tax.',
    steps: [
      'Take Net Profit (Operating Profit − Interest − Tax).',
      'Divide Net Profit by Sales Revenue and multiply by 100 (2 decimals).',
    ],
    table: MIRADOR_IS_TABLE,
  },
  'T2-11': {
    questionId: 'T2-11',
    topic: 2,
    slideTitle: 'Return on Assets (ROA)',
    sourceRef: 'Topic 2, slides 36, 41',
    pdfPage: 41,
    conceptRule: 'ROA measures how efficiently average assets generate Operating Profit before financing structure.',
    steps: [
      'Use Operating Profit (NOT Net Profit) in the numerator.',
      'Divide by Average Total Assets (e.g., Year 1 Avg €1,050k; Year 2 Avg €1,150k) × 100.',
    ],
    table: MIRADOR_IS_TABLE,
    watchOut: 'Hotel Mirador Slides 36 & 43 use Average Assets (€1,050k in Y1, €1,150k in Y2) with Operating Profit.',
  },
  'T2-12': {
    questionId: 'T2-12',
    topic: 2,
    slideTitle: 'Return on Equity (ROE)',
    sourceRef: 'Topic 2, slides 36, 41',
    pdfPage: 41,
    conceptRule: 'ROE measures final Net Profit earned relative to owners’ Average Equity.',
    steps: [
      'Use Net Profit (after interest and tax) in the numerator.',
      'Divide by Average Equity (Year 1 Avg €525k; Year 2 Avg €570k) × 100.',
    ],
    table: MIRADOR_IS_TABLE,
  },
  'T2-13': {
    questionId: 'T2-13',
    topic: 2,
    slideTitle: 'Percentage Points vs. Relative % Drop',
    sourceRef: 'Topic 2, slide 40',
    pdfPage: 34,
    conceptRule: 'Dropping from 10% to 7% is a 3 percentage-point (pp) fall, but relative to 10% the percentage drop is (7 − 10) / 10 = −30%.',
    steps: [
      'Compute the absolute change: New % − Old %.',
      'Divide that difference by the initial Old % and multiply by 100.',
    ],
    watchOut: 'Always check whether the question asks for percentage points (pp) or relative % change.',
  },
  'T2-14': {
    questionId: 'T2-14',
    topic: 2,
    slideTitle: 'Higher Sales Can Hide Lower Margins',
    sourceRef: 'Topic 2, slides 4, 14',
    pdfPage: 14,
    conceptRule: 'In Year 2, Hotel Mirador grew sales by +20% (€1,000k → €1,200k), yet Net Profit fell (€50k → €40k) because costs and debt rose faster.',
    steps: [
      'Compare Net Profit, Operating Margin, and Working Capital across Year 1 vs Year 2.',
      'Revenue growth without cost or liquidity control can weaken financial health.',
    ],
  },
  'T2-15': {
    questionId: 'T2-15',
    topic: 2,
    slideTitle: 'Equity vs. Cash in the Bank',
    sourceRef: 'Topic 2, slide 5',
    pdfPage: 5,
    conceptRule: 'Equity is a financing source on the right side of the Balance Sheet; it is typically tied up in buildings, equipment, or receivables—not sitting as bank cash.',
    steps: [
      'Check Hotel Mirador Year 2: Equity is €590k while Cash in the bank is only €30k!',
    ],
  },

  // ================= TOPIC 3 =================
  'T3-01': {
    questionId: 'T3-01',
    topic: 3,
    slideTitle: 'Contribution Margin per Place',
    sourceRef: 'Topic 3, slides 9-10',
    pdfPage: 9,
    conceptRule: 'Contribution margin (m) is the net euros each guest adds toward paying fixed costs after covering their own variable cost.',
    steps: [
      'Identify Ticket Price (p) and Variable Cost per place (v = admission + materials).',
      'Calculate m = p − v.',
    ],
    table: PASEOS_BASE_TABLE,
  },
  'T3-02': {
    questionId: 'T3-02',
    topic: 3,
    slideTitle: 'Total Variable Cost at Given Volume',
    sourceRef: 'Topic 3, slide 8',
    pdfPage: 8,
    conceptRule: 'Variable costs scale strictly with the number of participants (q), while Fixed Costs stay constant.',
    steps: [
      'Multiply participants (q) by the variable cost per participant (v).',
      'Do NOT include Fixed Costs (€4,000) in Total Variable Cost.',
    ],
    table: PASEOS_BASE_TABLE,
  },
  'T3-03': {
    questionId: 'T3-03',
    topic: 3,
    slideTitle: 'Monthly Operating Result (CVP)',
    sourceRef: 'Topic 3, slides 13-14',
    pdfPage: 14,
    conceptRule: 'Operating Result = Total Contribution (q × m) minus Monthly Fixed Costs (F).',
    steps: [
      'Find contribution margin m = p − v.',
      'Multiply forecast places (q) × m, then subtract F.',
    ],
    table: PASEOS_BASE_TABLE,
  },
  'T3-04': {
    questionId: 'T3-04',
    topic: 3,
    slideTitle: 'Break-Even Point (Places / Month)',
    sourceRef: 'Topic 3, slide 16',
    pdfPage: 16,
    conceptRule: 'Break-even volume (q₀) is the number of places where Total Contribution equals Fixed Costs (Result = €0).',
    steps: [
      'Divide Fixed Costs (F) by contribution margin per place (m = p − v).',
      'Always round UP to the next whole place if fractional.',
    ],
    table: PASEOS_BASE_TABLE,
  },
  'T3-05': {
    questionId: 'T3-05',
    topic: 3,
    slideTitle: 'Operating Below Break-Even',
    sourceRef: 'Topic 3, slides 17-18',
    pdfPage: 17,
    conceptRule: 'Whenever sales volume is below q₀, each missing place loses one unit of contribution margin (m).',
    steps: [
      'Compute R = (q × m) − F, or (q − q₀) × m.',
      'Expect a negative result when q < q₀.',
    ],
    table: PASEOS_BASE_TABLE,
  },
  'T3-06': {
    questionId: 'T3-06',
    topic: 3,
    slideTitle: 'Operating Above Break-Even',
    sourceRef: 'Topic 3, slides 17-18',
    pdfPage: 18,
    conceptRule: 'Once Fixed Costs are covered at q₀, every additional place sold adds its full contribution margin (m) straight to profit.',
    steps: [
      'Compute R = (q × m) − F, or (q − q₀) × m.',
    ],
    table: PASEOS_BASE_TABLE,
  },
  'T3-07': {
    questionId: 'T3-07',
    topic: 3,
    slideTitle: 'Monthly Physical Capacity Limit',
    sourceRef: 'Topic 3, slide 21',
    pdfPage: 21,
    conceptRule: 'Service businesses cannot sell beyond physical departure capacity without adding extra departures (and possibly fixed costs).',
    steps: [
      'Multiply number of monthly departures by maximum group size per departure.',
    ],
    table: PASEOS_BASE_TABLE,
  },
  'T3-08': {
    questionId: 'T3-08',
    topic: 3,
    slideTitle: 'Checking 170 Sales Against Capacity & Break-Even',
    sourceRef: 'Topic 3, slide 21',
    pdfPage: 21,
    conceptRule: 'Check first that volume fits inside capacity (300), then evaluate R = q × m − F.',
    steps: [
      'Use m = €20 and F = €4,000.',
      'Calculate (170 × m) − F.',
    ],
    table: PASEOS_BASE_TABLE,
  },
  'T3-09': {
    questionId: 'T3-09',
    topic: 3,
    slideTitle: 'Margin Impact of a Price Cut',
    sourceRef: 'Topic 3, slides 22-23',
    pdfPage: 22,
    conceptRule: 'Cutting ticket price shrinks contribution margin euro-for-euro because variable cost per guest (admission + materials) does not fall.',
    steps: [
      'Take the new lower ticket price p_new (€25).',
      'Subtract unchanged variable cost v (€10).',
    ],
    table: PASEOS_BASE_TABLE,
  },
  'T3-10': {
    questionId: 'T3-10',
    topic: 3,
    slideTitle: 'Break-Even Rounding Rule (Whole Places)',
    sourceRef: 'Topic 3, slide 23',
    pdfPage: 23,
    conceptRule: 'Course rule: fractional break-even places must ALWAYS be rounded UP so fixed costs are fully covered (you cannot sell a fraction of a tourist).',
    steps: [
      'Divide F (€4,000) by the new margin m (€15).',
      'Check the integer below vs above: the integer below still shows a small loss; round UP to the next whole place.',
    ],
  },
  'T3-11': {
    questionId: 'T3-11',
    topic: 3,
    slideTitle: 'Evaluating the Price-Cut Forecast',
    sourceRef: 'Topic 3, slide 24',
    pdfPage: 24,
    conceptRule: 'Higher volume does NOT rescue profit if the drop in margin outweighs the extra places sold.',
    steps: [
      'Multiply the forecast places (240) by the new contribution margin (€15).',
      'Subtract Fixed Costs (€4,000).',
    ],
  },
  'T3-12': {
    questionId: 'T3-12',
    topic: 3,
    slideTitle: 'Annual Result Across 3 Seasons',
    sourceRef: 'Topic 3, slide 26',
    pdfPage: 26,
    conceptRule: 'Sum monthly results across High (4 mo × 280), Shoulder (4 mo × 220), and Low (4 mo × 120) seasons.',
    steps: [
      'Compute monthly result R = q × €20 − €4,000 for each season.',
      'Multiply each season’s monthly result by 4 months and sum all three.',
    ],
    table: {
      caption: 'Paseos del Mirador — Seasonal Base Plan (Topic 3, Slides 25–26)',
      headers: ['Season', 'Months', 'Volume / mo'],
      rows: [
        ['High', '4', '280 places'],
        ['Shoulder', '4', '220 places'],
        ['Low', '4', '120 places'],
      ],
    },
  },
  'T3-13': {
    questionId: 'T3-13',
    topic: 3,
    slideTitle: 'Adverse Low-Season Sensitivity',
    sourceRef: 'Topic 3, slide 28',
    pdfPage: 28,
    conceptRule: 'When low-season demand drops from 120 to 80 places/month, only those 4 low-season months change—while Fixed Costs stay €4,000/month.',
    steps: [
      'Keep High (+€6,400) and Shoulder (+€1,600) totals.',
      'Recompute 4 Low-season months at 80 places/month: 4 × (80 × €20 − €4,000).',
      'Add all 3 seasons together.',
    ],
  },
  'T3-14': {
    questionId: 'T3-14',
    topic: 3,
    slideTitle: 'Value of High-Season Spare Capacity',
    sourceRef: 'Topic 3, slide 30',
    pdfPage: 30,
    conceptRule: 'Because Fixed Costs are already paid, filling empty seats within existing capacity adds full contribution margin (m) per seat.',
    steps: [
      'Find spare capacity per High-season month = Capacity (300) − Current Sales (280).',
      'Multiply spare seats/mo × 4 months × contribution margin (€20).',
    ],
  },
  'T3-15': {
    questionId: 'T3-15',
    topic: 3,
    slideTitle: 'Patios y Sabores — Direct Channel',
    sourceRef: 'Topic 3, slide 33',
    pdfPage: 33,
    conceptRule: 'Always check contribution margin first before multiplying by volume.',
    steps: [
      'Compute Direct margin m = Direct price (€32) − Direct variable cost (€12).',
      'Multiply by 320 direct places and subtract Fixed Costs (€6,000).',
    ],
    table: {
      caption: 'Patios y Sabores — Direct vs. Campaign (Topic 3, Slides 33–35)',
      headers: ['Channel', 'Price (p)', 'Var Cost (v)', 'Volume (q)', 'Fixed (F)'],
      rows: [
        ['Direct', '€32', '€12', '320', '€6,000'],
        ['Campaign', '€28', '€14 (incl. comm.)', '400', '€6,000'],
      ],
    },
  },
  'T3-16': {
    questionId: 'T3-16',
    topic: 3,
    slideTitle: 'Patios y Sabores — Promotional Campaign Trap',
    sourceRef: 'Topic 3, slides 33-35',
    pdfPage: 34,
    conceptRule: 'Discounts + intermediary commissions squeeze margin from both sides: even 400 participants can lose money if m shrinks too much.',
    steps: [
      'Compute Campaign margin m = €28 − €14 (commission is already inside €14).',
      'Multiply by 400 places and subtract Fixed Costs (€6,000).',
    ],
  },
  'T3-17': {
    questionId: 'T3-17',
    topic: 3,
    slideTitle: 'Zero or Negative Contribution Margin Rule',
    sourceRef: 'Topic 3, slide 19',
    pdfPage: 19,
    conceptRule: 'If p ≤ v (so m ≤ 0), every extra sale brings zero or negative contribution—meaning higher sales NEVER cover positive Fixed Costs.',
    steps: [
      'Look at R = q × m − F: when m ≤ 0 and F > 0, R stays ≤ −F for all positive q.',
    ],
  },

  // ================= TOPIC 4 =================
  'T4-01': {
    questionId: 'T4-01',
    topic: 4,
    slideTitle: 'Monthly Net Cash Flow (February)',
    sourceRef: 'Topic 4, slides on cash budget',
    pdfPage: 32,
    conceptRule: 'Net Cash Flow for a month equals Total Cash Receipts collected minus Total Cash Payments disbursed in that month.',
    steps: [
      'Take February Total Receipts (€32,754).',
      'Subtract February Total Payments (€51,545).',
    ],
    table: RIBERA_BUDGET_TABLE,
  },
  'T4-02': {
    questionId: 'T4-02',
    topic: 4,
    slideTitle: 'Closing Cash Balance Roll-Forward (February)',
    sourceRef: 'Topic 4, cash budget',
    pdfPage: 33,
    conceptRule: 'Closing Cash = Opening Cash + Net Cash Flow. Opening cash (€36,540) already includes €27,325 in prior booking deposits—never add them twice.',
    steps: [
      'Take February Opening Cash (€36,540).',
      'Add February Net Cash Flow (Receipts − Payments).',
    ],
    table: RIBERA_BUDGET_TABLE,
  },
  'T4-03': {
    questionId: 'T4-03',
    topic: 4,
    slideTitle: 'March Closing Cash Balance',
    sourceRef: 'Topic 4, cash budget',
    pdfPage: 35,
    conceptRule: 'March opens with February’s closing balance, then adds March receipts and subtracts March payments.',
    steps: [
      'Start with February Closing Cash (€17,749).',
      'Compute March Net CF = March Receipts (€41,663) − March Payments (€61,741).',
      'Add March Net CF to March Opening Cash.',
    ],
    table: RIBERA_BUDGET_TABLE,
  },
  'T4-04': {
    questionId: 'T4-04',
    topic: 4,
    slideTitle: 'OTA Net Settlement Schedule',
    sourceRef: 'Topic 4, receipts schedule',
    pdfPage: 19,
    conceptRule: 'OTAs collect the gross guest payment, retain their commission, and transfer ONLY the net settlement to the hotel on the settlement date (20 April).',
    steps: [
      'Take Gross guest charges (€24,541).',
      'Subtract the OTA commission already retained (€4,049).',
    ],
    watchOut: 'Do NOT deduct the €4,049 commission a second time in payments!',
  },
  'T4-05': {
    questionId: 'T4-05',
    topic: 4,
    slideTitle: 'Direct Bookings: 30% Deposit / 70% Departure',
    sourceRef: 'Topic 4, slide March stays',
    pdfPage: 16,
    conceptRule: 'Direct March stays total €20,680: 30% was collected as deposits at booking time (Jan/Feb/Mar), and 70% is collected on departure in March.',
    steps: [
      'Take total March direct stay value (€20,680).',
      'Multiply by 70% (0.70) for the balance collected on March departures.',
    ],
  },
  'T4-06': {
    questionId: 'T4-06',
    topic: 4,
    slideTitle: 'Combined March Cash Receipts Column',
    sourceRef: 'Topic 4, slide March receipts column',
    pdfPage: 23,
    conceptRule: 'Total March cash receipts combine ALL streams arriving in March—including March deposits for future stays and agency settlements from February.',
    steps: [
      'Sum Direct receipts arriving in March (€18,670) + OTA net receipts arriving in March (€17,295) + Agency receipts arriving in March (€5,698).',
    ],
    table: {
      caption: 'Hotel Ribera Clara — March Receipts Breakdown (Slide 23)',
      headers: ['Channel', 'March Cash Receipt (€)'],
      rows: [
        ['Direct Guests (30% future deposits + 70% Mar balances)', '18,670'],
        ['OTA Net Settlements Arriving in March', '17,295'],
        ['Travel Agency Invoice Settled in March', '5,698'],
      ],
    },
  },
  'T4-07': {
    questionId: 'T4-07',
    topic: 4,
    slideTitle: 'March Staff Cash Payments',
    sourceRef: 'Topic 4, payment schedule',
    pdfPage: 26,
    conceptRule: 'Cash payments in March include March net payroll PAID in March PLUS prior social/tax liabilities from earlier months falling due in March. March’s own €6,620 liability is paid in April.',
    steps: [
      'Add March net wages paid in March (€17,120) + earlier month liabilities paid in March (€5,890).',
      'Exclude March’s €6,620 payroll liabilities because they leave the bank in April.',
    ],
  },
  'T4-08': {
    questionId: 'T4-08',
    topic: 4,
    slideTitle: 'Staged Breakfast-Room Investment Outflow',
    sourceRef: 'Topic 4, payment schedule',
    pdfPage: 28,
    conceptRule: 'When an asset purchase is split into supplier milestones, record each milestone in the exact month it is paid—and sum them for total capex.',
    steps: [
      'Add the February milestone (€15,743) + the 25 March milestone (€19,831).',
    ],
  },
  'T4-09': {
    questionId: 'T4-09',
    topic: 4,
    slideTitle: 'Shortfall Against Minimum Cash Reserve',
    sourceRef: 'Topic 4, minimum balance',
    pdfPage: 36,
    conceptRule: 'Businesses keep a minimum safety reserve (€15,000) so unexpected timing dips do not bounce payments. Compare closing balance to €15,000, not €0.',
    steps: [
      'Shortfall = Minimum Balance (€15,000) − Month Closing Balance.',
      'Only positive gaps represent a funding shortfall.',
    ],
  },
  'T4-10': {
    questionId: 'T4-10',
    topic: 4,
    slideTitle: 'Funding Need When Cash Balance is Negative',
    sourceRef: 'Topic 4, slide Deficit and funding need',
    pdfPage: 37,
    conceptRule: 'When March closing cash is −€2,329, bringing cash back up to the €15,000 minimum requires covering BOTH the €2,329 overdraft AND the €15,000 buffer.',
    steps: [
      'Apply Need = Minimum (€15,000) − Balance (−€2,329).',
      'Remember subtracting a negative adds its magnitude!',
    ],
  },
  'T4-11': {
    questionId: 'T4-11',
    topic: 4,
    slideTitle: 'Peak (Maximum) Monthly Funding Need',
    sourceRef: 'Topic 4, slide Maximum need',
    pdfPage: 38,
    conceptRule: 'Never sum shortfalls from consecutive months (credit lines cover a cumulative peak, not double-counted balances). Use the single largest shortfall.',
    steps: [
      'Compare March shortfall (€17,329) vs April shortfall (€2,051).',
      'Select the single largest peak need.',
    ],
    watchOut: 'Adding March + April shortfalls is a classic error—April’s shortfall already reflects recovery after March!',
  },
  'T4-12': {
    questionId: 'T4-12',
    topic: 4,
    slideTitle: 'Within-Month Cash Bottleneck (28 March)',
    sourceRef: 'Topic 4, slide March between due dates',
    pdfPage: 44,
    conceptRule: 'Monthly totals hide within-month timing traps: large outflows (rent, payroll, €19,831 capex) hit BEFORE month-end receipts arrive on 31 March.',
    steps: [
      'Start from March Opening Cash (€17,749).',
      'Apply cash movements in chronological due-date order up to 28 March.',
      'Exclude receipts arriving on 30–31 March when finding the 28 March low point.',
    ],
    table: {
      caption: 'Hotel Ribera Clara — March Chronological Movements (Slides 43–46)',
      headers: ['Date', 'Event', 'Running Balance (€)'],
      rows: [
        ['1 Mar', 'Opening Balance', '17,749'],
        ['5 Mar', 'Outflows before early receipts', '−6,841'],
        ['15 Mar', 'Agency receipt (+€5,698) & mid-month', 'Recovering partially'],
        ['25–28 Mar', 'Breakfast milestone (−€19,831) & payroll before 31 Mar receipts', 'Peak Intra-Month Low'],
        ['31 Mar', 'Month-end receipts arrive', '−2,329'],
      ],
    },
  },
  'T4-13': {
    questionId: 'T4-13',
    topic: 4,
    slideTitle: '30-Day Invoice Collection Rule',
    sourceRef: 'Topic 4, slide Thirty days from which date?',
    pdfPage: 21,
    conceptRule: 'Credit terms like "30 days from invoice date" start counting from the invoice issue date—not the booking or guest check-out date.',
    steps: [
      'Check the invoice date (e.g. 16 March in a 31-day month).',
      'Count +30 calendar days forward: March has 15 remaining days after 16 Mar, leaving 15 days into April → 15 April.',
    ],
  },
  'T4-14': {
    questionId: 'T4-14',
    topic: 4,
    slideTitle: 'High-Season Surplus Cannot Automatically Pay March Bills',
    sourceRef: 'Topic 4, slide Cash at the end of July',
    pdfPage: 47,
    conceptRule: 'Cash arriving in May–July (€57,986 by end of July) comes months AFTER March suppliers, payroll, and rent fall due.',
    steps: [
      'Compare when the cash surplus arrives (May–Jul) vs when the deficit hits (March).',
      'Short-term bridge financing is still required in March.',
    ],
  },
  'T4-15': {
    questionId: 'T4-15',
    topic: 4,
    slideTitle: 'OTA Net Settlement Already Deducts Commission',
    sourceRef: 'Topic 4, slide The net settlement arrives on 20 April',
    pdfPage: 20,
    conceptRule: 'Because the OTA transfers the net €20,492 AFTER deducting its €4,049 commission, the hotel NEVER issues a separate cash payment for that commission.',
    steps: [
      'Gross (€24,541) − Commission (€4,049) = Net Cash Received (€20,492).',
    ],
  },

  // ================= TOPIC 5 =================
  'T5-01': {
    questionId: 'T5-01',
    topic: 5,
    slideTitle: 'Incremental Cash Flow (With vs. Without)',
    sourceRef: 'Topic 5, slide Incremental cash flows',
    pdfPage: 8,
    conceptRule: 'Appraisal evaluates ONLY extra cash flows caused by the project—always subtract foregone alternative earnings (opportunity cost).',
    steps: [
      'Take Year 1 Cash Flow WITH Patios en Escena (€19,000).',
      'Subtract Year 1 Cash Flow WITHOUT project (alternative evening rental €3,000).',
    ],
    table: PATIOS_CF_TABLE,
  },
  'T5-02': {
    questionId: 'T5-02',
    topic: 5,
    slideTitle: 'Total Initial Outlay (I₀)',
    sourceRef: 'Topic 5, slide Initial investment',
    pdfPage: 6,
    conceptRule: 'I₀ includes ALL cash tied up at Year 0 to launch operations: fixed equipment/staging PLUS refundable deposits and initial operating resources.',
    steps: [
      'Sum Staging (€24,000) + AV (€18,000) + Content (€12,000) + Deposit (€2,000) + Operating Resources (€4,000).',
      'Exclude the €2,000 preliminary study (sunk cost) and the €30,000 loan.',
    ],
    table: PATIOS_CF_TABLE,
  },
  'T5-03': {
    questionId: 'T5-03',
    topic: 5,
    slideTitle: 'Terminal (Closure) Cash Flow in Year 4',
    sourceRef: 'Topic 5, slide Terminal cash flow',
    pdfPage: 10,
    conceptRule: 'At project closure in Year 4, tied-up deposits and operating resources are recovered as cash inflows, while net salvage = sale proceeds − dismantling.',
    steps: [
      'Add Deposit recovery (€2,000) + Operating Resources release (€4,000).',
      'Add Equipment Sale (€3,500) − Dismantling Cost (€3,500) = €0.',
    ],
    table: PATIOS_CF_TABLE,
  },
  'T5-04': {
    questionId: 'T5-04',
    topic: 5,
    slideTitle: 'Sunk Cost Treatment (€2,000 Preliminary Study)',
    sourceRef: 'Topic 5, slide Cash flow selection: solution',
    pdfPage: 11,
    conceptRule: 'Money already spent before the decision (like a preliminary study) cannot be recovered regardless of whether you accept or reject—it is a sunk cost.',
    steps: [
      'Ask: Does saying "Yes" vs "No" today change this €2,000 outflow? No.',
      'Therefore EXCLUDE sunk costs from the project cash-flow table.',
    ],
  },
  'T5-05': {
    questionId: 'T5-05',
    topic: 5,
    slideTitle: 'Separating Investment Appraisal from Financing',
    sourceRef: 'Topic 5, slide Cash flow selection: solution',
    pdfPage: 11,
    conceptRule: 'Capital budgeting appraises the economic merit of the asset BEFORE financing—loan proceeds and loan repayments are captured inside the discount rate (k), never in operating cash flows.',
    steps: [
      'Exclude both the €30,000 bank loan inflow and its interest/principal repayments from project cash flows.',
    ],
  },
  'T5-06': {
    questionId: 'T5-06',
    topic: 5,
    slideTitle: 'Discounting Year 1 Cash Flow (TVM)',
    sourceRef: 'Topic 5, slide Time value of money',
    pdfPage: 19,
    conceptRule: 'To convert future Year t euros into today’s equivalent euros, divide by (1 + k)^t.',
    steps: [
      'Use CF₁ = €16,000, discount rate k = 0.08, and t = 1.',
      'Compute PV₁ = 16,000 / 1.08.',
    ],
  },
  'T5-07': {
    questionId: 'T5-07',
    topic: 5,
    slideTitle: 'Discounting Year 4 Total Cash Flow',
    sourceRef: 'Topic 5, slide NPV: case solution',
    pdfPage: 22,
    conceptRule: 'Year 4 total cash flow combines incremental operating CF (€21,000) + terminal closure recovery (€6,000) = €27,000 discounted over 4 years.',
    steps: [
      'Total CF₄ = €21,000 + €6,000 = €27,000.',
      'Compute PV₄ = 27,000 / (1.08)^4.',
    ],
  },
  'T5-08': {
    questionId: 'T5-08',
    topic: 5,
    slideTitle: 'Net Present Value (NPV @ 8%)',
    sourceRef: 'Topic 5, slide NPV: case solution',
    pdfPage: 22,
    conceptRule: 'NPV equals the sum of Present Values of Years 1–4 inflows minus the Year 0 initial outlay I₀.',
    steps: [
      'Discount CF₁=16k, CF₂=19k, CF₃=22k, CF₄=27k at 8% and sum their PVs.',
      'Subtract I₀ = €60,000.',
    ],
    table: PATIOS_CF_TABLE,
  },
  'T5-09': {
    questionId: 'T5-09',
    topic: 5,
    slideTitle: 'Fractional Payback Period',
    sourceRef: 'Topic 5, slides Payback',
    pdfPage: 15,
    conceptRule: 'Track cumulative cash flow year by year. At the end of Year 3, €3,000 remains unrecovered; course convention uses Year 4 OPERATING cash flow (€21,000) since closure recovery (€6,000) occurs only at year-end.',
    steps: [
      'Cumulatives: Y0 −60k → Y1 −44k → Y2 −25k → Y3 −3k.',
      'Fraction = Remaining unrecovered (€3,000) / Year 4 operating CF (€21,000).',
      'Payback = 3 + (3,000 / 21,000) rounded to 2 decimals.',
    ],
    watchOut: 'Dividing €3,000 by €27,000 instead of €21,000 assumes closure happens evenly during the year—Topic 5 Slide 15–16 explicitly uses €21,000!',
  },
  'T5-10': {
    questionId: 'T5-10',
    topic: 5,
    slideTitle: 'Internal Rate of Return (IRR)',
    sourceRef: 'Topic 5, slide IRR',
    pdfPage: 29,
    conceptRule: 'IRR is the discount rate where NPV becomes exactly €0. Because NPV is +€2,250.55 at 12% and −€3,080.47 at 16%, IRR lies between 12% and 16%.',
    steps: [
      'Solve −60k + 16k/(1+r) + 19k/(1+r)² + 22k/(1+r)³ + 27k/(1+r)⁴ = 0 (or interpolate between 12% and 16%).',
    ],
  },
  'T5-11': {
    questionId: 'T5-11',
    topic: 5,
    slideTitle: 'Mutually Exclusive Projects: Full vs. Compact',
    sourceRef: 'Topic 5, slides Comparing alternatives',
    pdfPage: 33,
    conceptRule: 'Compact has a higher % IRR (17.04% vs 13.62%) and faster Payback (2.86 vs 3.14 yrs), but Full creates MORE net euro value (higher NPV at 8%).',
    steps: [
      'Compare NPV @ 8%: Full (+€8,414.37) vs Compact (+€6,548.86).',
      'Rule: For mutually exclusive projects, choose the option with the HIGHEST positive NPV.',
    ],
    table: {
      caption: 'Full vs. Compact Comparison (Topic 5, Slides 32–34)',
      headers: ['Metric', 'Full (€60k)', 'Compact (€30k)'],
      rows: [
        ['Payback', '3.14 yrs', '2.86 yrs'],
        ['NPV @ 8%', '+€8,414.37', '+€6,548.86'],
        ['IRR', '13.62%', '17.04%'],
      ],
    },
  },
  'T5-12': {
    questionId: 'T5-12',
    topic: 5,
    slideTitle: 'Capex Overrun Sensitivity (+10% I₀)',
    sourceRef: 'Topic 5, slide NPV sensitivity: application',
    pdfPage: 36,
    conceptRule: 'If initial investment rises by +10% (from €60,000 to €66,000) with unchanged future inflows, NPV drops euro-for-euro by that €6,000 Year-0 overrun.',
    steps: [
      'Compute new I₀ = €60,000 × 1.10.',
      'Subtract new I₀ from the unchanged PV of inflows (€68,414.37).',
    ],
  },
  'T5-13': {
    questionId: 'T5-13',
    topic: 5,
    slideTitle: 'Operating Cash Flow Drop (−€3,000/yr)',
    sourceRef: 'Topic 5, slide NPV sensitivity: results',
    pdfPage: 37,
    conceptRule: 'Losing €3,000 every year for 4 years (CFs become 13k, 16k, 19k, 24k) removes 3,000 × PVIFA(8%, 4) ≈ €9,936.38 from total Present Value.',
    steps: [
      'Take base NPV (+€8,414.37) and subtract €9,936.38 (or re-discount 13k, 16k, 19k, 24k at 8% and subtract 60k).',
    ],
  },
  'T5-14': {
    questionId: 'T5-14',
    topic: 5,
    slideTitle: 'Maximum Viable Initial Outlay Threshold',
    sourceRef: 'Topic 5, slide Initial investment threshold',
    pdfPage: 38,
    conceptRule: 'The maximum outlay I₀ that still achieves the required 8% return is the point where NPV = €0—meaning Max I₀ = Total PV of future inflows.',
    steps: [
      'Sum the Present Values of Years 1–4 inflows at 8% (= Base NPV + Base I₀).',
    ],
  },
  'T5-15': {
    questionId: 'T5-15',
    topic: 5,
    slideTitle: 'Adverse Scenario: Positive Nominal vs. Negative NPV',
    sourceRef: 'Topic 5, slide Nominal recovery and NPV',
    pdfPage: 40,
    conceptRule: 'In the Adverse scenario (12k, 15k, 17k, 22k), nominal inflows sum to €66,000 (> €60,000 outlay), yet discounting at 8% reveals value destruction (negative NPV).',
    steps: [
      'Discount 12k, 15k, 17k, 22k at 8% (1.08¹, 1.08², 1.08³, 1.08⁴).',
      'Sum their Present Values and subtract €60,000.',
    ],
  },
  'T5-16': {
    questionId: 'T5-16',
    topic: 5,
    slideTitle: '3-Year Transfer Case @ 10%',
    sourceRef: 'Topic 5, slide Transfer case: solution',
    pdfPage: 45,
    conceptRule: 'Apply the exact same NPV formula over 3 years using discount rate k = 10% (1.10).',
    steps: [
      'Discount €8,000 / 1.10 + €9,000 / 1.10² + €10,000 / 1.10³.',
      'Subtract I₀ = €20,000.',
    ],
  },
  'T5-17': {
    questionId: 'T5-17',
    topic: 5,
    slideTitle: 'Why IRR Can Mislead on Mutually Exclusive Projects',
    sourceRef: 'Topic 5, slide Choosing between alternatives',
    pdfPage: 34,
    conceptRule: 'IRR is a percentage rate that ignores project scale. A tiny project can have a high % IRR while creating fewer net euros than a larger project.',
    steps: [
      'Recall Compact (17.04% IRR, €6,549 NPV) vs Full (13.62% IRR, €8,414 NPV).',
    ],
  },
  'T5-18': {
    questionId: 'T5-18',
    topic: 5,
    slideTitle: 'What Positive NPV Really Means',
    sourceRef: 'Topic 5, slide NPV: acceptance criterion',
    pdfPage: 23,
    conceptRule: 'NPV measures economic value created above the 8% hurdle rate—NOT physical cash sitting in the bank today (today’s bank actually spends −€60,000!).',
    steps: [
      'Distinguish present-value wealth creation from actual Year-0 bank liquidity.',
    ],
  },

  // ================= TOPIC 6 =================
  'T6-01': {
    questionId: 'T6-01',
    topic: 6,
    slideTitle: 'Calculating Quarterly Interest',
    sourceRef: 'Topic 6, slide Calculating quarterly interest',
    pdfPage: 13,
    conceptRule: 'Quarterly interest is charged ONLY on the outstanding unpaid principal balance at the start of the quarter.',
    steps: [
      'Take Outstanding Loan Balance (€20,000).',
      'Multiply by the quarterly interest rate (1.25% = 0.0125).',
    ],
  },
  'T6-02': {
    questionId: 'T6-02',
    topic: 6,
    slideTitle: 'Total Quarterly Debt Service Cash Outflow',
    sourceRef: 'Topic 6, slide What happens when the instalment falls due?',
    pdfPage: 14,
    conceptRule: 'Both the principal amortisation AND the quarterly interest leave the company’s bank account together on the instalment date.',
    steps: [
      'Add Principal Repayment (€2,000) + Quarterly Interest (€250).',
    ],
  },
  'T6-03': {
    questionId: 'T6-03',
    topic: 6,
    slideTitle: 'Remaining Principal Balance After Instalment',
    sourceRef: 'Topic 6, slide What happens when the instalment falls due?',
    pdfPage: 15,
    conceptRule: 'Paying interest is the cost of borrowing—it does NOT pay down loan principal. Only the principal portion reduces the debt balance.',
    steps: [
      'Subtract ONLY the principal repaid (€2,000) from the opening balance (€20,000).',
    ],
  },
  'T6-04': {
    questionId: 'T6-04',
    topic: 6,
    slideTitle: 'Upfront Equity Comparison (Option A vs. B)',
    sourceRef: 'Topic 6, slide Two ways to raise €40,000',
    pdfPage: 18,
    conceptRule: 'Both Option A and Option B finance the same €40,000 equipment, shifting between owner equity and long-term loan.',
    steps: [
      'Compare Option B upfront equity (€15,000) vs Option A upfront equity (€10,000).',
    ],
    table: GUIDED_WALKS_TABLE,
  },
  'T6-05': {
    questionId: 'T6-05',
    topic: 6,
    slideTitle: 'Total Financing Cost Comparison',
    sourceRef: 'Topic 6, slide Which offer costs less?',
    pdfPage: 19,
    conceptRule: 'Option A has lower total explicit interest/fees (€4,200 vs €4,500), even though its September instalment is heavier.',
    steps: [
      'Subtract Option A financing cost (€4,200) from Option B financing cost (€4,500).',
    ],
    table: GUIDED_WALKS_TABLE,
  },
  'T6-06': {
    questionId: 'T6-06',
    topic: 6,
    slideTitle: 'September Liquidity Under Option A',
    sourceRef: 'Topic 6, slide What happens in September?',
    pdfPage: 20,
    conceptRule: 'Test whether expected September cash (€7,000) covers the heavy €5,800 Option A instalment.',
    steps: [
      'Subtract Option A’s September instalment (€5,800) from Expected September Cash (€7,000).',
    ],
    table: GUIDED_WALKS_TABLE,
  },
  'T6-07': {
    questionId: 'T6-07',
    topic: 6,
    slideTitle: 'Checking Cash Remaining Against the €2,000 Buffer',
    sourceRef: 'Topic 6, slide Which option preserves the cash buffer?',
    pdfPage: 21,
    conceptRule: 'Even if cash remains positive after paying the bank, dipping below the €2,000 safety buffer exposes the business to liquidity risk.',
    steps: [
      'Take cash remaining under Option A (€1,200) and subtract the €2,000 minimum buffer.',
      'A negative gap means below buffer; positive means safely above.',
    ],
    table: GUIDED_WALKS_TABLE,
  },
  'T6-08': {
    questionId: 'T6-08',
    topic: 6,
    slideTitle: 'Minimum Pre-Instalment Cash Threshold (Option B)',
    sourceRef: 'Topic 6, slide How much cash is needed before the payment?',
    pdfPage: 26,
    conceptRule: 'To pay Option B’s €3,500 September instalment AND end with at least €2,000 in reserve, pre-payment cash must equal both combined.',
    steps: [
      'Add September Instalment (€3,500) + Minimum Cash Buffer (€2,000).',
    ],
    table: GUIDED_WALKS_TABLE,
  },
  'T6-09': {
    questionId: 'T6-09',
    topic: 6,
    slideTitle: 'Adverse September Bookings Buffer Shortfall',
    sourceRef: 'Topic 6, slide What if bookings fall?',
    pdfPage: 27,
    conceptRule: 'Under adverse bookings, September pre-instalment cash drops to €5,200. After paying €3,500, €1,700 remains—falling short of the €2,000 buffer.',
    steps: [
      'Either compute Threshold (€5,500) − Adverse Cash (€5,200),',
      'Or compute Buffer (€2,000) − Cash Remaining (€5,200 − €3,500).',
    ],
  },
  'T6-10': {
    questionId: 'T6-10',
    topic: 6,
    slideTitle: 'Evaluating Contingency Measures Against Shortfall',
    sourceRef: 'Topic 6, slide How much is needed, and by when?',
    pdfPage: 30,
    conceptRule: 'Any contingency action must BOTH equal the €300 shortfall AND take effect BEFORE the September instalment date (an October action is too late).',
    steps: [
      'Compare total shortfall (€300) minus the September supplier deferral (€200).',
    ],
  },
  'T6-11': {
    questionId: 'T6-11',
    topic: 6,
    slideTitle: 'Weighted Average Cost of Capital (WACC)',
    sourceRef: 'Topic 6, slide What changes when the funding mix changes?',
    pdfPage: 23,
    conceptRule: 'WACC blends the cost of equity and cost of debt weighted by each source’s share of total capital.',
    steps: [
      'Multiply Equity weight × Equity cost (e.g. 0.40 × 10%).',
      'Multiply Debt weight × Debt cost (e.g. 0.60 × 5%).',
      'Sum both weighted contributions.',
    ],
  },
  'T6-12': {
    questionId: 'T6-12',
    topic: 6,
    slideTitle: 'Maturity Matching Principle',
    sourceRef: 'Topic 6, slide How should the funding term be set?',
    pdfPage: 8,
    conceptRule: 'Match financing duration to the asset/need life: multi-year equipment (€40k) needs equity + long-term debt/leasing, while a 3-month working-capital gap (€10k Apr–Jun) fits a short-term credit line.',
    steps: [
      'Long-term assets → long-term financing.',
      'Temporary seasonal cash gaps → short-term revolving facilities.',
    ],
  },
  'T6-13': {
    questionId: 'T6-13',
    topic: 6,
    slideTitle: 'Evaluating a Credit Line: Limit, Cost & Maturity',
    sourceRef: 'Topic 6, slide A €10,000 credit line for the shortfall',
    pdfPage: 10,
    conceptRule: 'A €10,000 credit line covers the peak amount needed in Apr–Jun, BUT if it matures in June it demands repayment BEFORE July surpluses arrive!',
    steps: [
      'Always verify 3 criteria: Size limit, Financing cost, AND Repayment maturity date.',
    ],
  },
  'T6-14': {
    questionId: 'T6-14',
    topic: 6,
    slideTitle: 'Grant Timing Trap (March Purchase vs. October Receipt)',
    sourceRef: 'Topic 6, slide Applying for, securing and receiving a grant',
    pdfPage: 11,
    conceptRule: 'A public grant approved for October cannot pay the equipment supplier in March—the full €40,000 must still be bridged up front.',
    steps: [
      'Compare supplier payment date (March) vs grant disbursement date (October).',
    ],
  },
  'T6-15': {
    questionId: 'T6-15',
    topic: 6,
    slideTitle: 'Financing Cost vs. Total Debt Service',
    sourceRef: 'Topic 6, slide What does the loan cost and what is due?',
    pdfPage: 12,
    conceptRule: 'Explicit Financing Cost counts ONLY Interest + Fees (cost of money). Debt Service counts Principal Repayment + Interest (total cash required on due dates).',
    steps: [
      'Financing cost = Interest + Fees.',
      'Debt service = Principal repayments + Interest.',
    ],
  },
};

export function getSlideSupport(questionId: string): SlideSupportEntry | undefined {
  return SLIDE_SUPPORT_MAP[questionId];
}
