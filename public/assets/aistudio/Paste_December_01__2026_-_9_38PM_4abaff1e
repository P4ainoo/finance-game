// CASH KINGDOM Córdoba - verified question bank
export const config = {
  "game": "CASH KINGDOM Córdoba",
  "rules": {
    "startingCash": 1000,
    "correct": 100,
    "streakBonusPerLevel": 50,
    "maxStreakLevel": 3,
    "wrong": -150,
    "hint": -50,
    "questionsPerLevel": 10,
    "lives": 3,
    "bossQuestions": 15,
    "bossSecondsPerQuestion": 20,
    "insolvencyAt": 0,
    "restartWithLoan": 500,
    "stars": {
      "3": 0.9,
      "2": 0.7,
      "1": 0.5
    }
  },
  "topics": [
    {
      "id": 1,
      "name": "The financial logic of tourism activities",
      "district": "La Judería",
      "source": "Topic 1"
    },
    {
      "id": 2,
      "name": "Economic and financial analysis of tourism businesses",
      "district": "Hotel Mirador",
      "source": "Topic 2"
    },
    {
      "id": 3,
      "name": "Costs, margins, prices and break-even",
      "district": "Paseos del Mirador",
      "source": "Topic 3"
    },
    {
      "id": 4,
      "name": "Cash budgets and seasonal financial planning",
      "district": "Hotel Ribera Clara",
      "source": "Topic 4 / Unit 4"
    },
    {
      "id": 5,
      "name": "Appraisal of tourism investments",
      "district": "Patios en Escena",
      "source": "Topic 5"
    },
    {
      "id": 6,
      "name": "Financing, risk and financial sustainability",
      "district": "Sierra Walks",
      "source": "Topic 6"
    }
  ]
};
export const formulas = [
  {
    "topic": 1,
    "name": "Closing cash",
    "formula": "Closing = Opening + Receipts − Payments"
  },
  {
    "topic": 1,
    "name": "Profit or loss",
    "formula": "Revenue − Expenses"
  },
  {
    "topic": 1,
    "name": "Depreciation",
    "formula": "Cost / Useful life"
  },
  {
    "topic": 1,
    "name": "Occupancy",
    "formula": "Used capacity / Capacity × 100"
  },
  {
    "topic": 2,
    "name": "Working capital",
    "formula": "Current assets − Current liabilities"
  },
  {
    "topic": 2,
    "name": "Current ratio",
    "formula": "Current assets / Current liabilities"
  },
  {
    "topic": 2,
    "name": "Indebtedness",
    "formula": "Total liabilities / Total assets × 100"
  },
  {
    "topic": 2,
    "name": "Solvency",
    "formula": "Total assets / Total liabilities"
  },
  {
    "topic": 2,
    "name": "Operating margin",
    "formula": "Operating profit / Sales × 100"
  },
  {
    "topic": 2,
    "name": "Net margin",
    "formula": "Net profit / Sales × 100"
  },
  {
    "topic": 2,
    "name": "ROA",
    "formula": "Operating profit / Average assets × 100"
  },
  {
    "topic": 2,
    "name": "ROE",
    "formula": "Net profit / Average equity × 100"
  },
  {
    "topic": 3,
    "name": "Contribution margin",
    "formula": "m = p − v"
  },
  {
    "topic": 3,
    "name": "Result",
    "formula": "R = q × m − F"
  },
  {
    "topic": 3,
    "name": "Break-even",
    "formula": "q₀ = F / m (round up to whole places)"
  },
  {
    "topic": 4,
    "name": "Cash budget",
    "formula": "Closing = Opening + Receipts − Payments"
  },
  {
    "topic": 4,
    "name": "Shortfall vs minimum",
    "formula": "Minimum − Balance (if positive)"
  },
  {
    "topic": 4,
    "name": "Maximum need",
    "formula": "Largest shortfall (never add months)"
  },
  {
    "topic": 5,
    "name": "Incremental CF",
    "formula": "CF with project − CF without project"
  },
  {
    "topic": 5,
    "name": "Present value",
    "formula": "PV = CF / (1+k)^t"
  },
  {
    "topic": 5,
    "name": "NPV",
    "formula": "NPV = −I₀ + Σ CFt / (1+k)^t"
  },
  {
    "topic": 5,
    "name": "Payback",
    "formula": "Full years + unrecovered / next year's CF"
  },
  {
    "topic": 5,
    "name": "IRR",
    "formula": "Rate where NPV = 0; accept if IRR > k"
  },
  {
    "topic": 6,
    "name": "Interest",
    "formula": "Balance × Rate"
  },
  {
    "topic": 6,
    "name": "Debt service",
    "formula": "Principal + Interest"
  },
  {
    "topic": 6,
    "name": "September threshold",
    "formula": "Instalment + Cash buffer"
  },
  {
    "topic": 6,
    "name": "WACC",
    "formula": "Σ weight × cost of each source"
  }
];
export const questions = [
  {
    "id": "T1-01",
    "topic": 1,
    "district": "La Judería",
    "difficulty": "easy",
    "bossPool": false,
    "scenario": "A guest books an August stay for €300. In March the guest pays a €100 deposit. In August the guest stays and pays the remaining €200.",
    "question": "How much SALES REVENUE does the business record in March?",
    "explanation": "Revenue belongs to the period when the service is provided (August). The March deposit is a cash receipt, not revenue.",
    "formula": "Revenue = service delivered; Receipt = money in",
    "hint": "Was the stay delivered in March?",
    "source": "Topic 1, slides 7-8",
    "type": "numeric",
    "answer": 0,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 100,
        "feedback": "That is the cash receipt, not revenue."
      },
      {
        "value": 300,
        "feedback": "Full revenue is recorded in August, when the stay happens."
      }
    ]
  },
  {
    "id": "T1-02",
    "topic": 1,
    "district": "La Judería",
    "difficulty": "easy",
    "bossPool": false,
    "scenario": "The business starts the week with €500, receives €900 and pays €1,100.",
    "question": "What is the closing cash balance?",
    "explanation": "Closing balance = opening + receipts − payments = 500 + 900 − 1,100 = €300.",
    "formula": "Closing = Opening + Receipts − Payments",
    "hint": "Add what comes in, subtract what goes out.",
    "source": "Topic 1, slide 13",
    "type": "numeric",
    "answer": 300,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 2500,
        "feedback": "You added the payments instead of subtracting them."
      },
      {
        "value": -200,
        "feedback": "Do not forget the opening balance."
      }
    ]
  },
  {
    "id": "T1-03",
    "topic": 1,
    "district": "La Judería",
    "difficulty": "easy",
    "bossPool": false,
    "scenario": "In June the business provides tours worth €6,000 and has €4,000 of expenses for those tours. No other transactions or taxes.",
    "question": "What is June's profit?",
    "explanation": "Profit = revenue − expenses = 6,000 − 4,000 = €2,000.",
    "formula": "Profit = Revenue − Expenses",
    "hint": "Compare revenue and expenses of the same month.",
    "source": "Topic 1, slide 23",
    "type": "numeric",
    "answer": 2000,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 6000,
        "feedback": "You forgot to deduct expenses."
      },
      {
        "value": -500,
        "feedback": "That is the forecast cash balance, not profit."
      }
    ]
  },
  {
    "id": "T1-04",
    "topic": 1,
    "district": "La Judería",
    "difficulty": "medium",
    "bossPool": true,
    "scenario": "June: opening balance €1,000. The business collects €2,500 and must pay €4,000 (it sold €6,000 of tours; some are not yet paid).",
    "question": "What is the forecast cash balance at the end of June?",
    "explanation": "1,000 + 2,500 − 4,000 = −€500. It makes a PROFIT of €2,000 but still has a cash shortfall: some sales are not yet collected.",
    "formula": "Closing = Opening + Receipts − Payments",
    "hint": "Use receipts (money collected), not sales.",
    "source": "Topic 1, slide 24",
    "type": "numeric",
    "answer": -500,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 3000,
        "feedback": "You used sales (6,000) instead of cash receipts (2,500)."
      },
      {
        "value": 2000,
        "feedback": "That is profit, not cash."
      }
    ]
  },
  {
    "id": "T1-05",
    "topic": 1,
    "district": "La Judería",
    "difficulty": "easy",
    "bossPool": false,
    "scenario": "True or false?",
    "question": "If a business makes a profit in a month, it always has enough cash to pay its bills.",
    "explanation": "Profit and cash are different. A business can have a profit but a cash shortfall if customers have not paid yet (June example: profit €2,000, cash −€500).",
    "formula": "",
    "hint": "Think about June: profit but negative cash.",
    "source": "Topic 1, slides 24, 29",
    "type": "truefalse",
    "answer": false
  },
  {
    "id": "T1-06",
    "topic": 1,
    "district": "La Judería",
    "difficulty": "medium",
    "bossPool": false,
    "scenario": "The owners contribute €10,000 to a new business. It has no sales yet and pays €2,000 for an advertising campaign.",
    "question": "What is the closing CASH balance?",
    "explanation": "Cash = 0 + 10,000 − 2,000 = €8,000. The owners' contribution is financing, not a sale. Profit/loss is a €2,000 loss.",
    "formula": "Cash = Opening + Receipts − Payments",
    "hint": "Owners' money counts as a receipt of cash.",
    "source": "Topic 1, slide 26",
    "type": "numeric",
    "answer": 8000,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": -2000,
        "feedback": "That is the loss. Cash includes the owners' €10,000."
      },
      {
        "value": 10000,
        "feedback": "You forgot the €2,000 payment."
      }
    ]
  },
  {
    "id": "T1-07",
    "topic": 1,
    "district": "La Judería",
    "difficulty": "easy",
    "bossPool": false,
    "scenario": "A business buys audio equipment for €6,000, pays at the start and uses it for 3 years (even allocation, no resale value).",
    "question": "What is the annual depreciation expense?",
    "explanation": "6,000 / 3 years = €2,000 per year. The full payment happens at the start.",
    "formula": "Depreciation = Cost / Useful life",
    "hint": "Spread the cost over the useful life.",
    "source": "Topic 1, slide 28",
    "type": "numeric",
    "answer": 2000.0,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 6000,
        "feedback": "That is the cash payment, made once at the start."
      },
      {
        "value": 3000,
        "feedback": "Divide by 3 years, not 2."
      }
    ]
  },
  {
    "id": "T1-08",
    "topic": 1,
    "district": "La Judería",
    "difficulty": "medium",
    "bossPool": true,
    "scenario": "In a month a business provides services worth €4,800 (expenses €3,200). It receives €2,400 and pays €3,000. Opening balance €400.",
    "question": "What is the forecast closing cash balance?",
    "explanation": "400 + 2,400 − 3,000 = −€200. Profit is 4,800 − 3,200 = €1,600: a profit with a cash shortfall.",
    "formula": "Closing = Opening + Receipts − Payments",
    "hint": "Ignore revenue and expenses; use receipts and payments.",
    "source": "Topic 1, slides 30-33",
    "type": "numeric",
    "answer": -200,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 1600,
        "feedback": "That is the profit, not the cash balance."
      },
      {
        "value": 2000,
        "feedback": "You used revenue instead of receipts."
      }
    ]
  },
  {
    "id": "T1-09",
    "topic": 1,
    "district": "La Judería",
    "difficulty": "medium",
    "bossPool": false,
    "scenario": "The bank credits a €5,000 loan to the business account.",
    "question": "How should this be classified?",
    "explanation": "A loan increases cash but creates a repayment obligation. It is financing, not revenue.",
    "formula": "Loan = financing receipt, not revenue",
    "hint": "Does the business have to give this money back?",
    "source": "Topic 1, slides 15, 19-20",
    "type": "mcq",
    "options": [
      "Operating profit for the month",
      "Debt financing: cash comes in, but it is not sales revenue",
      "Sales revenue: it is money that came in",
      "Equity financing from the owners"
    ],
    "answerIndex": 1,
    "answerText": "Debt financing: cash comes in, but it is not sales revenue"
  },
  {
    "id": "T1-10",
    "topic": 1,
    "district": "La Judería",
    "difficulty": "easy",
    "bossPool": false,
    "scenario": "A traveller pays €100 for a booking through an OTA that keeps a €10 commission and passes €90 to the accommodation.",
    "question": "What is the OTA's OWN revenue?",
    "explanation": "The OTA handles €100 but only the €10 commission is its own revenue. The €90 belongs to the supplier.",
    "formula": "Own revenue = commission",
    "hint": "Money handled is not money earned.",
    "source": "Topic 1, slide 42",
    "type": "numeric",
    "answer": 10,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 100,
        "feedback": "That is money handled, not earned."
      },
      {
        "value": 90,
        "feedback": "That belongs to the supplier."
      }
    ]
  },
  {
    "id": "T1-11",
    "topic": 1,
    "district": "La Judería",
    "difficulty": "easy",
    "bossPool": false,
    "scenario": "15 of the 20 rooms are sold in a night.",
    "question": "What is the occupancy rate?",
    "explanation": "Occupancy = sold / capacity × 100 = 15/20 × 100 = 75%.",
    "formula": "Occupancy = Used capacity / Capacity × 100",
    "hint": "Divide rooms sold by rooms available.",
    "source": "Topic 1, slide 39",
    "type": "numeric",
    "answer": 75.0,
    "unit": "%",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 25,
        "feedback": "That is the share unsold."
      },
      {
        "value": 133.33,
        "feedback": "Divide sold by capacity, not the reverse."
      }
    ]
  },
  {
    "id": "T1-12",
    "topic": 1,
    "district": "La Judería",
    "difficulty": "medium",
    "bossPool": false,
    "scenario": "Rutas del Patio sells a tour at €20 per person; 10 participants forecast. Guide: €100 per departure. Materials: €2 per participant.",
    "question": "What is the difference between revenue and these costs for one tour?",
    "explanation": "Revenue 200 − (guide 100 + materials 20) = €80. Not yet total profit: administration, advertising and equipment are missing.",
    "formula": "Difference = Revenue − Costs",
    "hint": "The guide is paid per departure, materials per person.",
    "source": "Topic 1, slide 38",
    "type": "numeric",
    "answer": 80,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 100,
        "feedback": "You forgot the materials (10 × €2)."
      },
      {
        "value": 98,
        "feedback": "Materials cost €2 PER participant."
      }
    ]
  },
  {
    "id": "T1-13",
    "topic": 1,
    "district": "La Judería",
    "difficulty": "hard",
    "bossPool": true,
    "scenario": "Opening balance €1,000. High season: receipts €20,000, payments €15,000. Low season: receipts €2,000, payments €9,000.",
    "question": "What is the cash balance at the end of the low season?",
    "explanation": "After high season: 1,000 + 20,000 − 15,000 = 6,000. After low season: 6,000 + 2,000 − 9,000 = −€1,000. High-season cash must cover low-season commitments.",
    "formula": "Balance carries forward",
    "hint": "The closing balance of one season opens the next.",
    "source": "Topic 1, slides 45-47",
    "type": "numeric",
    "answer": -1000,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 6000,
        "feedback": "That is only the end of high season."
      },
      {
        "value": -7000,
        "feedback": "You forgot the carried-forward balance."
      }
    ]
  },
  {
    "id": "T2-01",
    "topic": 2,
    "district": "Hotel Mirador",
    "difficulty": "easy",
    "bossPool": false,
    "scenario": "Hotel Mirador year 2: equity €590,000, long-term obligations €330,000, short-term obligations €280,000.",
    "question": "What are the TOTAL ASSETS (balance sheet equation)?",
    "explanation": "Assets = Equity + Liabilities = 590,000 + 330,000 + 280,000 = €1,200,000.",
    "formula": "Assets = Equity + Liabilities",
    "hint": "Add all the financing.",
    "source": "Topic 2, slides 5, 8, 13",
    "type": "numeric",
    "answer": 1200000,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 920000,
        "feedback": "You left out short-term obligations."
      },
      {
        "value": 870000,
        "feedback": "You left out long-term obligations."
      }
    ]
  },
  {
    "id": "T2-02",
    "topic": 2,
    "district": "Hotel Mirador",
    "difficulty": "easy",
    "bossPool": false,
    "scenario": "Year 2: sales €1,200,000; operating expenses €1,110,000.",
    "question": "What is the OPERATING profit?",
    "explanation": "1,200,000 − 1,110,000 = €90,000.",
    "formula": "Operating profit = Sales − Operating expenses",
    "hint": "Do not deduct interest or tax yet.",
    "source": "Topic 2, slides 11, 13",
    "type": "numeric",
    "answer": 90000,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 40000,
        "feedback": "That is net profit (after interest and tax)."
      },
      {
        "value": 1200000,
        "feedback": "You forgot to deduct expenses."
      }
    ]
  },
  {
    "id": "T2-03",
    "topic": 2,
    "district": "Hotel Mirador",
    "difficulty": "medium",
    "bossPool": false,
    "scenario": "Operating profit €90,000; interest €34,000; tax €16,000.",
    "question": "What is the NET profit?",
    "explanation": "90,000 − 34,000 − 16,000 = €40,000.",
    "formula": "Net profit = Operating profit − Interest − Tax",
    "hint": "Deduct both interest and tax.",
    "source": "Topic 2, slide 13",
    "type": "numeric",
    "answer": 40000,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 56000,
        "feedback": "You forgot the tax."
      },
      {
        "value": 74000,
        "feedback": "You forgot the interest."
      }
    ]
  },
  {
    "id": "T2-04",
    "topic": 2,
    "district": "Hotel Mirador",
    "difficulty": "medium",
    "bossPool": false,
    "scenario": "Agencia Horizonte collects €60,000 for bookings; €54,000 belongs to suppliers; own commission €6,000; own monthly expenses €4,000.",
    "question": "What is the agency's profit BEFORE the €8,000 campaign?",
    "explanation": "Own income is the €6,000 commission. 6,000 − 4,000 = €2,000. The €60,000 collected is money handled, not profit.",
    "formula": "Profit = Own income − Own expenses",
    "hint": "Only the commission is the agency's income.",
    "source": "Topic 2, slides 15-17",
    "type": "numeric",
    "answer": 2000,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 56000,
        "feedback": "You counted the suppliers' money as income."
      },
      {
        "value": 6000,
        "feedback": "Deduct the €4,000 of expenses."
      }
    ]
  },
  {
    "id": "T2-05",
    "topic": 2,
    "district": "Hotel Mirador",
    "difficulty": "medium",
    "bossPool": false,
    "scenario": "Year 2: current assets €240,000; current liabilities €280,000.",
    "question": "What is WORKING CAPITAL?",
    "explanation": "WC = 240,000 − 280,000 = −€40,000: current obligations exceed current resources.",
    "formula": "WC = Current assets − Current liabilities",
    "hint": "Subtract liabilities from assets.",
    "source": "Topic 2, slides 19, 23, 29",
    "type": "numeric",
    "answer": -40000,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 40000,
        "feedback": "Check the sign: liabilities are larger than assets."
      },
      {
        "value": 0.86,
        "feedback": "That is the current ratio, not WC."
      }
    ]
  },
  {
    "id": "T2-06",
    "topic": 2,
    "district": "Hotel Mirador",
    "difficulty": "medium",
    "bossPool": false,
    "scenario": "Year 2: current assets €240,000; current liabilities €280,000.",
    "question": "What is the CURRENT RATIO (2 decimals)?",
    "explanation": "240,000 / 280,000 = 0.86. Less than 1 means €0.86 of current resources per €1 of short-term obligations.",
    "formula": "Current ratio = Current assets / Current liabilities",
    "hint": "Divide, do not subtract.",
    "source": "Topic 2, slides 20, 29",
    "type": "numeric",
    "answer": 0.86,
    "unit": "ratio",
    "tolerance": 0.011,
    "commonMistakes": [
      {
        "value": 1.17,
        "feedback": "You inverted the ratio."
      },
      {
        "value": 1.0,
        "feedback": "That was year 1."
      }
    ]
  },
  {
    "id": "T2-07",
    "topic": 2,
    "district": "Hotel Mirador",
    "difficulty": "medium",
    "bossPool": false,
    "scenario": "Year 2: total liabilities = 330,000 + 280,000 = €610,000; total assets €1,200,000.",
    "question": "What is INDEBTEDNESS (%, 2 decimals)?",
    "explanation": "610,000 / 1,200,000 × 100 = 50.83%.",
    "formula": "Indebtedness = Total liabilities / Total assets × 100",
    "hint": "Use total liabilities, not equity.",
    "source": "Topic 2, slides 24, 29",
    "type": "numeric",
    "answer": 50.83,
    "unit": "%",
    "tolerance": 0.02,
    "commonMistakes": [
      {
        "value": 49.17,
        "feedback": "That is equity / assets."
      },
      {
        "value": 50.0,
        "feedback": "That was year 1."
      }
    ]
  },
  {
    "id": "T2-08",
    "topic": 2,
    "district": "Hotel Mirador",
    "difficulty": "medium",
    "bossPool": false,
    "scenario": "Year 2: total assets €1,200,000; total liabilities €610,000.",
    "question": "What is BALANCE-SHEET SOLVENCY (2 decimals)?",
    "explanation": "1,200,000 / 610,000 = 1.97: €1.97 in assets for each €1 of obligations.",
    "formula": "Solvency = Total assets / Total liabilities",
    "hint": "Assets on top.",
    "source": "Topic 2, slides 25, 29",
    "type": "numeric",
    "answer": 1.97,
    "unit": "ratio",
    "tolerance": 0.011,
    "commonMistakes": [
      {
        "value": 0.51,
        "feedback": "You inverted the ratio."
      },
      {
        "value": 2.0,
        "feedback": "That was year 1."
      }
    ]
  },
  {
    "id": "T2-09",
    "topic": 2,
    "district": "Hotel Mirador",
    "difficulty": "medium",
    "bossPool": false,
    "scenario": "Year 2: operating profit €90,000; sales €1,200,000.",
    "question": "What is the OPERATING MARGIN (%)?",
    "explanation": "90,000 / 1,200,000 × 100 = 7.50%. Each €100 of sales leaves €7.50 (it was €10 in year 1).",
    "formula": "Operating margin = Operating profit / Sales × 100",
    "hint": "Profit divided by sales.",
    "source": "Topic 2, slides 27, 40",
    "type": "numeric",
    "answer": 7.5,
    "unit": "%",
    "tolerance": 0.02,
    "commonMistakes": [
      {
        "value": 3.33,
        "feedback": "That is the net margin."
      },
      {
        "value": 10.0,
        "feedback": "That was year 1."
      }
    ]
  },
  {
    "id": "T2-10",
    "topic": 2,
    "district": "Hotel Mirador",
    "difficulty": "medium",
    "bossPool": false,
    "scenario": "Year 2: net profit €40,000; sales €1,200,000.",
    "question": "What is the NET MARGIN (%, 2 decimals)?",
    "explanation": "40,000 / 1,200,000 × 100 = 3.33%.",
    "formula": "Net margin = Net profit / Sales × 100",
    "hint": "Use net profit after interest and tax.",
    "source": "Topic 2, slide 40",
    "type": "numeric",
    "answer": 3.33,
    "unit": "%",
    "tolerance": 0.02,
    "commonMistakes": [
      {
        "value": 7.5,
        "feedback": "That is the operating margin."
      },
      {
        "value": 5.0,
        "feedback": "That was year 1."
      }
    ]
  },
  {
    "id": "T2-11",
    "topic": 2,
    "district": "Hotel Mirador",
    "difficulty": "hard",
    "bossPool": true,
    "scenario": "Year 2: operating profit €90,000; average assets €1,150,000.",
    "question": "What is ROA (%, 2 decimals)?",
    "explanation": "90,000 / 1,150,000 × 100 = 7.83% (down from 9.52%). Occupancy and turnover improved, but the margin fell more.",
    "formula": "ROA = Operating profit / Average assets × 100",
    "hint": "ROA uses operating profit and average assets.",
    "source": "Topic 2, slides 36, 41",
    "type": "numeric",
    "answer": 7.83,
    "unit": "%",
    "tolerance": 0.02,
    "commonMistakes": [
      {
        "value": 7.5,
        "feedback": "Use AVERAGE assets (1,150,000), not year-end."
      },
      {
        "value": 3.48,
        "feedback": "ROA uses operating profit."
      }
    ]
  },
  {
    "id": "T2-12",
    "topic": 2,
    "district": "Hotel Mirador",
    "difficulty": "hard",
    "bossPool": true,
    "scenario": "Year 2: net profit €40,000; average equity €570,000.",
    "question": "What is ROE (%, 2 decimals)?",
    "explanation": "40,000 / 570,000 × 100 = 7.02% (down from 9.52%).",
    "formula": "ROE = Net profit / Average equity × 100",
    "hint": "ROE uses net profit and equity.",
    "source": "Topic 2, slides 36, 41",
    "type": "numeric",
    "answer": 7.02,
    "unit": "%",
    "tolerance": 0.02,
    "commonMistakes": [
      {
        "value": 15.79,
        "feedback": "ROE uses NET profit."
      },
      {
        "value": 3.48,
        "feedback": "ROE divides by equity, not assets."
      }
    ]
  },
  {
    "id": "T2-13",
    "topic": 2,
    "district": "Hotel Mirador",
    "difficulty": "medium",
    "bossPool": false,
    "scenario": "Restaurant example: margin falls from 10% to 7%.",
    "question": "By what percent has the margin fallen RELATIVE to the initial margin?",
    "explanation": "(7 − 10)/10 × 100 = −30%. It is a fall of 3 percentage points, or 30% of the initial margin.",
    "formula": "Relative change = (New − Old)/Old × 100",
    "hint": "Percentage points and percent differ.",
    "source": "Topic 2, slide 40",
    "type": "numeric",
    "answer": -30.0,
    "unit": "%",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": -3,
        "feedback": "That is the fall in percentage points."
      },
      {
        "value": 30,
        "feedback": "Right size, but it is a fall: use a negative sign."
      }
    ]
  },
  {
    "id": "T2-14",
    "topic": 2,
    "district": "Hotel Mirador",
    "difficulty": "easy",
    "bossPool": false,
    "scenario": "True or false?",
    "question": "Higher sales always mean the business is doing better.",
    "explanation": "Hotel Mirador sold more (€1.0M → €1.2M) but net profit fell from €50,000 to €40,000 and cash from €60,000 to €30,000.",
    "formula": "",
    "hint": "Compare profit, not just sales.",
    "source": "Topic 2, slides 4, 14",
    "type": "truefalse",
    "answer": false
  },
  {
    "id": "T2-15",
    "topic": 2,
    "district": "Hotel Mirador",
    "difficulty": "easy",
    "bossPool": false,
    "scenario": "True or false?",
    "question": "Equity is the same thing as cash available in the bank.",
    "explanation": "Equity is the owners' funds and may be invested in premises and equipment. It is not the bank balance.",
    "formula": "",
    "hint": "Equity can be invested in a building.",
    "source": "Topic 2, slide 5",
    "type": "truefalse",
    "answer": false
  },
  {
    "id": "T3-01",
    "topic": 3,
    "district": "Paseos del Mirador",
    "difficulty": "easy",
    "bossPool": false,
    "scenario": "Paseos del Mirador: price €30 per place; variable cost €8 admission + €2 materials per participant.",
    "question": "What is the CONTRIBUTION MARGIN per place?",
    "explanation": "m = p − v = 30 − 10 = €20 per participant.",
    "formula": "m = p − v",
    "hint": "Price minus variable cost.",
    "source": "Topic 3, slides 9-10",
    "type": "numeric",
    "answer": 20,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 30,
        "feedback": "You forgot to deduct the variable cost."
      },
      {
        "value": 10,
        "feedback": "That is the variable cost, not the margin."
      }
    ]
  },
  {
    "id": "T3-02",
    "topic": 3,
    "district": "Paseos del Mirador",
    "difficulty": "easy",
    "bossPool": false,
    "scenario": "Fixed costs: €4,000/month. Variable cost €10 per participant. Compare months with 150 and 250 participants.",
    "question": "What is the TOTAL variable cost with 250 participants?",
    "explanation": "250 × €10 = €2,500 (it is €1,500 with 150). Fixed costs stay at €4,000.",
    "formula": "Total variable = q × v",
    "hint": "Variable cost per place stays €10.",
    "source": "Topic 3, slide 8",
    "type": "numeric",
    "answer": 2500,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 6500,
        "feedback": "Do not add fixed costs here."
      },
      {
        "value": 1500,
        "feedback": "That is the 150-participant month."
      }
    ]
  },
  {
    "id": "T3-03",
    "topic": 3,
    "district": "Paseos del Mirador",
    "difficulty": "medium",
    "bossPool": false,
    "scenario": "Price €30, variable cost €10, fixed costs €4,000/month. 220 places forecast.",
    "question": "What is the monthly RESULT?",
    "explanation": "R = q × m − F = 220 × 20 − 4,000 = €400.",
    "formula": "R = q × m − F",
    "hint": "Contribution of all sales minus fixed costs.",
    "source": "Topic 3, slides 13-14",
    "type": "numeric",
    "answer": 400,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 4400,
        "feedback": "You forgot to deduct fixed costs."
      },
      {
        "value": 2600,
        "feedback": "Use the margin (€20), not the price."
      }
    ]
  },
  {
    "id": "T3-04",
    "topic": 3,
    "district": "Paseos del Mirador",
    "difficulty": "medium",
    "bossPool": true,
    "scenario": "Margin €20 per place; fixed costs €4,000/month.",
    "question": "What is the BREAK-EVEN point (places per month)?",
    "explanation": "q₀ = F / m = 4,000 / 20 = 200 places. At 200 places the result is €0.",
    "formula": "q₀ = F / m",
    "hint": "How many €20 contributions cover €4,000?",
    "source": "Topic 3, slide 16",
    "type": "numeric",
    "answer": 200.0,
    "unit": "places",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 133.33,
        "feedback": "Divide by the margin (€20), not the price."
      },
      {
        "value": 400.0,
        "feedback": "Divide by the margin, not the variable cost."
      }
    ]
  },
  {
    "id": "T3-05",
    "topic": 3,
    "district": "Paseos del Mirador",
    "difficulty": "easy",
    "bossPool": false,
    "scenario": "Same business with only 150 places sold in the month.",
    "question": "What is the monthly RESULT?",
    "explanation": "150 × 20 − 4,000 = −€1,000: still €1,000 short of covering fixed costs.",
    "formula": "R = q × m − F",
    "hint": "Below 200 places the result is negative.",
    "source": "Topic 3, slides 17-18",
    "type": "numeric",
    "answer": -1000,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 3000,
        "feedback": "Deduct the €4,000 fixed costs."
      },
      {
        "value": 1000,
        "feedback": "Check the sign: it is a loss."
      }
    ]
  },
  {
    "id": "T3-06",
    "topic": 3,
    "district": "Paseos del Mirador",
    "difficulty": "easy",
    "bossPool": false,
    "scenario": "Same business with 250 places sold.",
    "question": "What is the monthly RESULT?",
    "explanation": "250 × 20 − 4,000 = €1,000 surplus.",
    "formula": "R = q × m − F",
    "hint": "50 places above break-even × €20.",
    "source": "Topic 3, slides 17-18",
    "type": "numeric",
    "answer": 1000,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 5000,
        "feedback": "Deduct the €4,000 fixed costs."
      },
      {
        "value": -1000,
        "feedback": "Above break-even the result is positive."
      }
    ]
  },
  {
    "id": "T3-07",
    "topic": 3,
    "district": "Paseos del Mirador",
    "difficulty": "easy",
    "bossPool": false,
    "scenario": "20 departures per month, each with a maximum of 15 participants.",
    "question": "What is the monthly CAPACITY (places)?",
    "explanation": "20 × 15 = 300 places per month.",
    "formula": "Capacity = departures × places",
    "hint": "Multiply departures by group size.",
    "source": "Topic 3, slide 21",
    "type": "numeric",
    "answer": 300,
    "unit": "places",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 35,
        "feedback": "You added instead of multiplying."
      }
    ]
  },
  {
    "id": "T3-08",
    "topic": 3,
    "district": "Paseos del Mirador",
    "difficulty": "medium",
    "bossPool": false,
    "scenario": "Base model (price €30). Only 170 places are sold in the month.",
    "question": "What is the monthly RESULT?",
    "explanation": "170 × 20 − 4,000 = −€600. Capacity (300) is enough, but demand is not.",
    "formula": "R = q × m − F",
    "hint": "170 is below break-even (200).",
    "source": "Topic 3, slide 21",
    "type": "numeric",
    "answer": -600,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 600,
        "feedback": "It is a loss: negative."
      },
      {
        "value": 3400,
        "feedback": "Deduct fixed costs."
      }
    ]
  },
  {
    "id": "T3-09",
    "topic": 3,
    "district": "Paseos del Mirador",
    "difficulty": "medium",
    "bossPool": false,
    "scenario": "Management proposes cutting the price from €30 to €25. Variable cost stays €10.",
    "question": "What is the NEW margin per place?",
    "explanation": "25 − 10 = €15 per place (it was €20).",
    "formula": "m = p − v",
    "hint": "New price minus variable cost.",
    "source": "Topic 3, slides 22-23",
    "type": "numeric",
    "answer": 15,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 20,
        "feedback": "That is the old margin."
      },
      {
        "value": 25,
        "feedback": "You forgot the variable cost."
      }
    ]
  },
  {
    "id": "T3-10",
    "topic": 3,
    "district": "Paseos del Mirador",
    "difficulty": "hard",
    "bossPool": true,
    "scenario": "Price €25, margin €15, fixed costs €4,000. Places are sold whole.",
    "question": "What is the minimum WHOLE number of places to break even?",
    "explanation": "4,000 / 15 = 266.67 → round UP to 267 places. At 266 the result is −€10; at 267 it is +€5. That exceeds the 240 forecast.",
    "formula": "q₀ = F / m, rounded up",
    "hint": "You cannot sell 0.67 of a place.",
    "source": "Topic 3, slide 23",
    "type": "numeric",
    "answer": 267,
    "unit": "places",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 266.67,
        "feedback": "Places are sold whole: round up."
      },
      {
        "value": 266,
        "feedback": "At 266 you still lose €10."
      },
      {
        "value": 200,
        "feedback": "That was the €30 price."
      }
    ]
  },
  {
    "id": "T3-11",
    "topic": 3,
    "district": "Paseos del Mirador",
    "difficulty": "hard",
    "bossPool": true,
    "scenario": "Proposal: price €25, 240 places forecast, fixed costs €4,000, variable cost €10.",
    "question": "What is the forecast monthly RESULT under the proposal?",
    "explanation": "240 × 15 − 4,000 = −€400. The base case earns +€400, so the discount worsens the result by €800.",
    "formula": "R = q × m − F",
    "hint": "Use the €15 margin.",
    "source": "Topic 3, slide 24",
    "type": "numeric",
    "answer": -400,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 400,
        "feedback": "That is the base case with the €30 price."
      },
      {
        "value": 800,
        "feedback": "Use the new margin (€15)."
      }
    ]
  },
  {
    "id": "T3-12",
    "topic": 3,
    "district": "Paseos del Mirador",
    "difficulty": "hard",
    "bossPool": true,
    "scenario": "Seasonality (4 months each): high 280 places, shoulder 220, low 120 per month. Price €30, variable €10, fixed €4,000/month.",
    "question": "What is the ANNUAL result?",
    "explanation": "High: 280×20−4,000=1,600 ×4 = 6,400. Shoulder: 400 ×4 = 1,600. Low: 120×20−4,000 = −1,600 ×4 = −6,400. Total = €1,600.",
    "formula": "Annual = Σ monthly results",
    "hint": "Calculate each season's month, then multiply by 4.",
    "source": "Topic 3, slide 26",
    "type": "numeric",
    "answer": 1600,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 8000,
        "feedback": "You ignored the low-season loss."
      },
      {
        "value": 0,
        "feedback": "Add up the three seasons carefully."
      }
    ]
  },
  {
    "id": "T3-13",
    "topic": 3,
    "district": "Paseos del Mirador",
    "difficulty": "hard",
    "bossPool": true,
    "scenario": "Adverse scenario: low season falls to 80 places per month. High and shoulder seasons unchanged.",
    "question": "What is the ANNUAL result?",
    "explanation": "Low: 80×20−4,000 = −2,400 ×4 = −9,600. Year: 6,400 + 1,600 − 9,600 = −€1,600.",
    "formula": "Annual = Σ monthly results",
    "hint": "Only the low-season months change.",
    "source": "Topic 3, slide 28",
    "type": "numeric",
    "answer": -1600,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 1600,
        "feedback": "That is the base scenario."
      },
      {
        "value": -9600,
        "feedback": "Include high and shoulder seasons too."
      }
    ]
  },
  {
    "id": "T3-14",
    "topic": 3,
    "district": "Paseos del Mirador",
    "difficulty": "medium",
    "bossPool": false,
    "scenario": "High season has capacity 300 and forecast 280 places per month, for 4 months. Margin €20.",
    "question": "What is the extra contribution IF all spare places were sold?",
    "explanation": "(300 − 280) × 4 = 80 places × €20 = €1,600. That would take the adverse year from −€1,600 to €0. Only if actually sold.",
    "formula": "Extra = spare places × margin",
    "hint": "Spare places × months × margin.",
    "source": "Topic 3, slide 30",
    "type": "numeric",
    "answer": 1600,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 400,
        "feedback": "That is one month only."
      },
      {
        "value": 80,
        "feedback": "Multiply by the €20 margin."
      }
    ]
  },
  {
    "id": "T3-15",
    "topic": 3,
    "district": "Paseos del Mirador",
    "difficulty": "hard",
    "bossPool": true,
    "scenario": "Patios y sabores, shoulder season. Direct sales: price €32, variable €12, 320 places. Fixed €6,000/month.",
    "question": "What is the monthly RESULT of DIRECT sales?",
    "explanation": "Margin 32−12 = €20. 320 × 20 − 6,000 = €400.",
    "formula": "R = q × m − F",
    "hint": "Margin first, then volume.",
    "source": "Topic 3, slide 33",
    "type": "numeric",
    "answer": 400,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 6400,
        "feedback": "Deduct fixed costs of €6,000."
      },
      {
        "value": 4240,
        "feedback": "Use margin (€20) not price."
      }
    ]
  },
  {
    "id": "T3-16",
    "topic": 3,
    "district": "Paseos del Mirador",
    "difficulty": "hard",
    "bossPool": true,
    "scenario": "Campaign: price €28, variable cost €14 (including commission), 400 places forecast, fixed €6,000/month.",
    "question": "What is the monthly RESULT of the CAMPAIGN?",
    "explanation": "Margin 28−14 = €14. 400 × 14 − 6,000 = −€400. Selling more is NOT worth it on this forecast.",
    "formula": "R = q × m − F",
    "hint": "The commission is inside the variable cost.",
    "source": "Topic 3, slides 33-35",
    "type": "numeric",
    "answer": -400,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 5200,
        "feedback": "You used the price instead of the margin."
      },
      {
        "value": 400,
        "feedback": "Variable cost rises to €14 with the commission."
      }
    ]
  },
  {
    "id": "T3-17",
    "topic": 3,
    "district": "Paseos del Mirador",
    "difficulty": "medium",
    "bossPool": false,
    "scenario": "True or false?",
    "question": "If the margin per place is zero or negative, selling more places can still bring the activity to break-even.",
    "explanation": "With a zero margin each sale contributes nothing to fixed costs; with a negative margin each sale adds a loss. Price or costs must change.",
    "formula": "",
    "hint": "What does each sale contribute?",
    "source": "Topic 3, slide 19",
    "type": "truefalse",
    "answer": false
  },
  {
    "id": "T4-01",
    "topic": 4,
    "district": "Hotel Ribera Clara",
    "difficulty": "easy",
    "bossPool": false,
    "scenario": "Ribera Clara, February: receipts €32,754; payments €51,545.",
    "question": "What is the NET CASH FLOW for February?",
    "explanation": "32,754 − 51,545 = −€18,791.",
    "formula": "Net cash flow = Receipts − Payments",
    "hint": "Receipts minus payments.",
    "source": "Topic 4, slides on cash budget",
    "type": "numeric",
    "answer": -18791,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 18791,
        "feedback": "Check the sign: payments exceed receipts."
      },
      {
        "value": 84299,
        "feedback": "Do not add them."
      }
    ]
  },
  {
    "id": "T4-02",
    "topic": 4,
    "district": "Hotel Ribera Clara",
    "difficulty": "medium",
    "bossPool": false,
    "scenario": "February opening balance €36,540; net cash flow −€18,791.",
    "question": "What is the February CLOSING balance?",
    "explanation": "36,540 − 18,791 = €17,749. It becomes March's opening balance.",
    "formula": "Closing = Opening + Net cash flow",
    "hint": "Closing balance of one month opens the next.",
    "source": "Topic 4, cash budget",
    "type": "numeric",
    "answer": 17749,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": -18791,
        "feedback": "Include the opening balance."
      },
      {
        "value": 55331,
        "feedback": "The net flow is negative."
      }
    ]
  },
  {
    "id": "T4-03",
    "topic": 4,
    "district": "Hotel Ribera Clara",
    "difficulty": "medium",
    "bossPool": true,
    "scenario": "March: opening €17,749; receipts €41,663; payments €61,741.",
    "question": "What is the March CLOSING balance?",
    "explanation": "17,749 + 41,663 − 61,741 = −€2,329. March is profitable on paper (€9,735 operating profit) yet cash goes negative.",
    "formula": "Closing = Opening + Receipts − Payments",
    "hint": "Receipts minus payments, then add opening.",
    "source": "Topic 4, cash budget",
    "type": "numeric",
    "answer": -2329,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": -20078,
        "feedback": "Remember the opening balance."
      },
      {
        "value": 9735,
        "feedback": "That is operating profit, not cash."
      }
    ]
  },
  {
    "id": "T4-04",
    "topic": 4,
    "district": "Hotel Ribera Clara",
    "difficulty": "medium",
    "bossPool": false,
    "scenario": "A guest group paid the OTA €24,541. The OTA deducted €4,049 commission.",
    "question": "How much does the hotel receive (net settlement)?",
    "explanation": "24,541 − 4,049 = €20,492, available on 20 April. The commission is already deducted: do not pay it again.",
    "formula": "Net settlement = Gross − Commission",
    "hint": "The deduction is already in the net figure.",
    "source": "Topic 4, receipts schedule",
    "type": "numeric",
    "answer": 20492,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 24541,
        "feedback": "That is the gross amount."
      },
      {
        "value": 28590,
        "feedback": "The commission is deducted, not added."
      }
    ]
  },
  {
    "id": "T4-05",
    "topic": 4,
    "district": "Hotel Ribera Clara",
    "difficulty": "medium",
    "bossPool": false,
    "scenario": "March direct bookings total €20,680: 30% deposit on confirmation, 70% balance on departure.",
    "question": "What is the BALANCE received on departure?",
    "explanation": "20,680 × 70% = €14,476. The deposits (30% = €6,204) arrive earlier, in January-March.",
    "formula": "Balance = Total × 70%",
    "hint": "30% is already collected as deposits.",
    "source": "Topic 4, slide March stays",
    "type": "numeric",
    "answer": 14476.0,
    "unit": "€",
    "tolerance": 0.5,
    "commonMistakes": [
      {
        "value": 6204.0,
        "feedback": "That is the deposit share."
      },
      {
        "value": 20680,
        "feedback": "That is the full amount."
      }
    ]
  },
  {
    "id": "T4-06",
    "topic": 4,
    "district": "Hotel Ribera Clara",
    "difficulty": "medium",
    "bossPool": false,
    "scenario": "March receipts: direct deposits €4,194; departure balances €14,476; net OTA €14,549; agency €5,698; breakfasts €2,746.",
    "question": "What are TOTAL March receipts?",
    "explanation": "4,194 + 14,476 + 14,549 + 5,698 + 2,746 = €41,663.",
    "formula": "Total receipts = Σ by receipt month",
    "hint": "Add every column entry for March.",
    "source": "Topic 4, slide March receipts column",
    "type": "numeric",
    "answer": 41663,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 50986,
        "feedback": "That is March net REVENUE, not receipts."
      },
      {
        "value": 38917,
        "feedback": "Do not forget breakfasts."
      }
    ]
  },
  {
    "id": "T4-07",
    "topic": 4,
    "district": "Hotel Ribera Clara",
    "difficulty": "easy",
    "bossPool": false,
    "scenario": "March staff: €17,120 March wages paid in March + €5,890 earlier staff liabilities paid in March.",
    "question": "What are March STAFF PAYMENTS?",
    "explanation": "17,120 + 5,890 = €23,010. The €6,620 of March liabilities is paid in April.",
    "formula": "Payments = what is actually paid in the month",
    "hint": "Include earlier liabilities falling due in March.",
    "source": "Topic 4, payment schedule",
    "type": "numeric",
    "answer": 23010,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 17120,
        "feedback": "You left out earlier staff liabilities."
      },
      {
        "value": 23740,
        "feedback": "The €6,620 is paid in April."
      }
    ]
  },
  {
    "id": "T4-08",
    "topic": 4,
    "district": "Hotel Ribera Clara",
    "difficulty": "easy",
    "bossPool": false,
    "scenario": "Breakfast investment: €15,743 in February and €19,831 on 25 March.",
    "question": "What is the TOTAL investment?",
    "explanation": "15,743 + 19,831 = €35,574.",
    "formula": "Total = sum of payments",
    "hint": "Add both milestones.",
    "source": "Topic 4, payment schedule",
    "type": "numeric",
    "answer": 35574,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 19831,
        "feedback": "Include the February order too."
      }
    ]
  },
  {
    "id": "T4-09",
    "topic": 4,
    "district": "Hotel Ribera Clara",
    "difficulty": "medium",
    "bossPool": false,
    "scenario": "Minimum desired cash balance: €15,000. April ends with €12,949.",
    "question": "What is the SHORTFALL against the minimum?",
    "explanation": "Shortfall = Minimum − Balance = 15,000 − 12,949 = €2,051. There is no deficit against zero.",
    "formula": "Shortfall = Minimum − Balance (if positive)",
    "hint": "Compare to the minimum, not to zero.",
    "source": "Topic 4, minimum balance",
    "type": "numeric",
    "answer": 2051,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 0,
        "feedback": "There is no deficit against zero, but it IS below the minimum."
      },
      {
        "value": 12949,
        "feedback": "That is the balance, not the shortfall."
      }
    ]
  },
  {
    "id": "T4-10",
    "topic": 4,
    "district": "Hotel Ribera Clara",
    "difficulty": "hard",
    "bossPool": true,
    "scenario": "March closing balance −€2,329; minimum €15,000.",
    "question": "What is the funding need AGAINST THE MINIMUM at the end of March?",
    "explanation": "Need = 15,000 − (−2,329) = €17,329. Deficit against zero would be only €2,329.",
    "formula": "Need = Minimum − Balance",
    "hint": "Subtracting a negative adds.",
    "source": "Topic 4, slide Deficit and funding need",
    "type": "numeric",
    "answer": 17329,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 2329,
        "feedback": "That is the deficit against zero."
      },
      {
        "value": 12671,
        "feedback": "Subtracting a negative balance adds."
      }
    ]
  },
  {
    "id": "T4-11",
    "topic": 4,
    "district": "Hotel Ribera Clara",
    "difficulty": "hard",
    "bossPool": true,
    "scenario": "Month-end balances: Feb €17,749; Mar −€2,329; Apr €12,949; May €43,874; Jun €65,780; Jul €57,986. Minimum €15,000.",
    "question": "What is the MAXIMUM monthly funding need against the minimum?",
    "explanation": "Needs: Mar 17,329, Apr 2,051, others 0. The maximum is €17,329. Successive shortfalls are NOT added together.",
    "formula": "Maximum need = largest shortfall",
    "hint": "Do not add March and April.",
    "source": "Topic 4, slide Maximum need",
    "type": "numeric",
    "answer": 17329,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 19380,
        "feedback": "Shortfalls in different months are not added."
      },
      {
        "value": 2329,
        "feedback": "Measure against the €15,000 minimum."
      }
    ]
  },
  {
    "id": "T4-12",
    "topic": 4,
    "district": "Hotel Ribera Clara",
    "difficulty": "hard",
    "bossPool": true,
    "scenario": "March by date. Opening €17,749. 5 Mar pay 9,590; 8 Mar receive 8,000; 15 Mar receive 5,698; 20 Mar receive 14,549; 24 Mar pay 15,200; 25 Mar pay 19,831; 28 Mar pay 17,120. (The €13,416 receipt arrives on the 31st.)",
    "question": "What is the balance on 28 March?",
    "explanation": "Running balance: ... after 25 Mar = 1,375; after 28 Mar = 1,375 − 17,120 = −€15,745. Against the €15,000 minimum the need on 28 March is €30,745, far above the month-end €17,329.",
    "formula": "Running balance by due date",
    "hint": "Follow the dates in order.",
    "source": "Topic 4, slide March between due dates",
    "type": "numeric",
    "answer": -15745,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": -2329,
        "feedback": "That is the MONTH-END balance, after the receipt on the 31st."
      },
      {
        "value": -2329,
        "feedback": "The 31 March receipt is not available on the 28th."
      }
    ]
  },
  {
    "id": "T4-13",
    "topic": 4,
    "district": "Hotel Ribera Clara",
    "difficulty": "medium",
    "bossPool": false,
    "scenario": "A group invoice dated 13 February has 30-day payment terms.",
    "question": "When is the cash expected?",
    "explanation": "Thirty days run from the invoice date: 13 Feb + 30 days = 15 March (non-leap year).",
    "formula": "Due date = Invoice date + terms",
    "hint": "Count 30 days from the invoice date.",
    "source": "Topic 4, slide Thirty days from which date?",
    "type": "mcq",
    "options": [
      "13 March",
      "15 March",
      "14 March",
      "1 March"
    ],
    "answerIndex": 1,
    "answerText": "15 March"
  },
  {
    "id": "T4-14",
    "topic": 4,
    "district": "Hotel Ribera Clara",
    "difficulty": "medium",
    "bossPool": false,
    "scenario": "True or false?",
    "question": "July ends with €57,986, so March's payment problems are solved.",
    "explanation": "A strong closing balance later does not pay bills due in March. The weakest point (March) must be covered on its own due dates.",
    "formula": "",
    "hint": "When do the payments fall due?",
    "source": "Topic 4, slide Cash at the end of July",
    "type": "truefalse",
    "answer": false
  },
  {
    "id": "T4-15",
    "topic": 4,
    "district": "Hotel Ribera Clara",
    "difficulty": "easy",
    "bossPool": false,
    "scenario": "True or false?",
    "question": "The OTA's commission must be paid again by the hotel on top of the net settlement.",
    "explanation": "The commission is already deducted from the settlement. Paying it again would double count.",
    "formula": "",
    "hint": "Is it already deducted?",
    "source": "Topic 4, slide The net settlement arrives on 20 April",
    "type": "truefalse",
    "answer": false
  },
  {
    "id": "T5-01",
    "topic": 5,
    "district": "Patios en Escena",
    "difficulty": "easy",
    "bossPool": false,
    "scenario": "Patios en escena: with the project year 1 cash flow is €19,000; without it, the space earns €3,000/year.",
    "question": "What is the INCREMENTAL cash flow in year 1?",
    "explanation": "Incremental CF = with − without = 19,000 − 3,000 = €16,000. The €3,000 is an opportunity cost.",
    "formula": "Incremental CF = CF with − CF without",
    "hint": "Subtract what you give up.",
    "source": "Topic 5, slide Incremental cash flows",
    "type": "numeric",
    "answer": 16000,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 19000,
        "feedback": "Deduct the forgone €3,000."
      },
      {
        "value": 22000,
        "feedback": "The alternative reduces the cash flow."
      }
    ]
  },
  {
    "id": "T5-02",
    "topic": 5,
    "district": "Patios en Escena",
    "difficulty": "easy",
    "bossPool": false,
    "scenario": "Initial outlay: staging €24,000; audiovisual €18,000; content €12,000; refundable deposit €2,000; operating resources €4,000.",
    "question": "What is I₀ (initial outlay)?",
    "explanation": "24,000 + 18,000 + 12,000 + 2,000 + 4,000 = €60,000. Initial cash flow = −€60,000.",
    "formula": "I₀ = Σ uses of funds",
    "hint": "Include the deposit and operating resources.",
    "source": "Topic 5, slide Initial investment",
    "type": "numeric",
    "answer": 60000,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 54000,
        "feedback": "Include the deposit and operating resources."
      },
      {
        "value": 56000,
        "feedback": "Include the operating resources."
      }
    ]
  },
  {
    "id": "T5-03",
    "topic": 5,
    "district": "Patios en Escena",
    "difficulty": "medium",
    "bossPool": false,
    "scenario": "Closure at end of year 4: sale of equipment +3,500; dismantling −3,500; deposit returned +2,000; operating resources recovered +4,000.",
    "question": "What is the TERMINAL cash flow?",
    "explanation": "3,500 − 3,500 + 2,000 + 4,000 = €6,000. Year 4 total = 21,000 + 6,000 = €27,000.",
    "formula": "Terminal CF = Σ closure flows",
    "hint": "Equipment sale and dismantling cancel out.",
    "source": "Topic 5, slide Terminal cash flow",
    "type": "numeric",
    "answer": 6000,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 10000,
        "feedback": "Dismantling is an outflow of €3,500."
      },
      {
        "value": 2000,
        "feedback": "Include the recovered operating resources."
      }
    ]
  },
  {
    "id": "T5-04",
    "topic": 5,
    "district": "Patios en Escena",
    "difficulty": "medium",
    "bossPool": false,
    "scenario": "The €2,000 preliminary study was already paid and cannot be refunded whether or not the project goes ahead.",
    "question": "How should it be treated in the cash flows?",
    "explanation": "A sunk cost cannot be recovered under any decision, so it is not relevant to the appraisal.",
    "formula": "Only incremental flows matter",
    "hint": "Would the money be spent either way?",
    "source": "Topic 5, slide Cash flow selection: solution",
    "type": "mcq",
    "options": [
      "Include it as an inflow at closure",
      "Include it as an outflow at time 0",
      "Include it as an outflow in year 1",
      "Exclude it: it is a sunk cost"
    ],
    "answerIndex": 3,
    "answerText": "Exclude it: it is a sunk cost"
  },
  {
    "id": "T5-05",
    "topic": 5,
    "district": "Patios en Escena",
    "difficulty": "medium",
    "bossPool": false,
    "scenario": "The business is offered a €30,000 loan to pay for part of the investment.",
    "question": "Should the loan be included in the investment cash-flow series?",
    "explanation": "The series shows cash generated by the activity; financing is analysed separately.",
    "formula": "Appraise before financing",
    "hint": "Is it cash generated by the activity?",
    "source": "Topic 5, slide Cash flow selection: solution",
    "type": "mcq",
    "options": [
      "Yes, as an inflow at time 0",
      "No: it is financing. The investment is appraised before financing",
      "Yes, as an inflow in year 1",
      "Yes, but only the interest"
    ],
    "answerIndex": 1,
    "answerText": "No: it is financing. The investment is appraised before financing"
  },
  {
    "id": "T5-06",
    "topic": 5,
    "district": "Patios en Escena",
    "difficulty": "medium",
    "bossPool": false,
    "scenario": "Required return 8% a year. You will receive €1,000 in one year.",
    "question": "What is its PRESENT VALUE?",
    "explanation": "PV = 1,000 / 1.08 = €925.93.",
    "formula": "PV = CF / (1+k)^t",
    "hint": "Divide by 1.08, do not multiply.",
    "source": "Topic 5, slide Time value of money",
    "type": "numeric",
    "answer": 925.93,
    "unit": "€",
    "tolerance": 0.02,
    "commonMistakes": [
      {
        "value": 1080,
        "feedback": "That is the future value of €1,000 today."
      },
      {
        "value": 920,
        "feedback": "Calculate exactly: 1,000/1.08."
      }
    ]
  },
  {
    "id": "T5-07",
    "topic": 5,
    "district": "Patios en Escena",
    "difficulty": "medium",
    "bossPool": false,
    "scenario": "Required return 8%. Year 4 cash flow €27,000.",
    "question": "What is the PRESENT VALUE of the year 4 cash flow?",
    "explanation": "27,000 / 1.08⁴ = €19,845.81.",
    "formula": "PV = CF / (1+k)^t",
    "hint": "t = 4.",
    "source": "Topic 5, slide NPV: case solution",
    "type": "numeric",
    "answer": 19845.81,
    "unit": "€",
    "tolerance": 0.02,
    "commonMistakes": [
      {
        "value": 25000.0,
        "feedback": "Discount four years, not one."
      },
      {
        "value": 21433.47,
        "feedback": "Year 4 means t = 4."
      }
    ]
  },
  {
    "id": "T5-08",
    "topic": 5,
    "district": "Patios en Escena",
    "difficulty": "hard",
    "bossPool": true,
    "scenario": "Cash flows: −60,000; 16,000; 19,000; 22,000; 27,000. Required return 8% a year.",
    "question": "What is the NPV?",
    "explanation": "NPV = −60,000 + 14,814.81 + 16,289.44 + 17,464.31 + 19,845.81 = €8,414.37. NPV > 0: exceeds the 8% requirement.",
    "formula": "NPV = −I₀ + Σ CFt/(1+k)^t",
    "hint": "Discount every future flow, then subtract I₀.",
    "source": "Topic 5, slide NPV: case solution",
    "type": "numeric",
    "answer": 8414.37,
    "unit": "€",
    "tolerance": 0.05,
    "commonMistakes": [
      {
        "value": 24000,
        "feedback": "That is the nominal surplus (84,000 − 60,000). Discount first."
      },
      {
        "value": 68414.37,
        "feedback": "Remember to deduct the €60,000."
      }
    ]
  },
  {
    "id": "T5-09",
    "topic": 5,
    "district": "Patios en Escena",
    "difficulty": "medium",
    "bossPool": true,
    "scenario": "Year-end cash flows: −60,000; 16,000; 19,000; 22,000; 27,000. Assume year 4 operating cash flow of €21,000 is generated evenly; the €6,000 closure flow arrives at the end.",
    "question": "What is the PAYBACK (years, 2 decimals)?",
    "explanation": "Cumulative after year 3 = −€3,000. Fraction of year 4 = 3,000/21,000 = 0.1429. Payback ≈ 3.14 years.",
    "formula": "Payback = full years + unrecovered / next year's CF",
    "hint": "Find the year the cumulative turns positive.",
    "source": "Topic 5, slides Payback",
    "type": "numeric",
    "answer": 3.14,
    "unit": "years",
    "tolerance": 0.02,
    "commonMistakes": [
      {
        "value": 4,
        "feedback": "Payback occurs during year 4, not at its end."
      },
      {
        "value": 3.11,
        "feedback": "Use the year 4 OPERATING flow (21,000), not 27,000."
      }
    ]
  },
  {
    "id": "T5-10",
    "topic": 5,
    "district": "Patios en Escena",
    "difficulty": "hard",
    "bossPool": true,
    "scenario": "Same Patios en escena cash flows.",
    "question": "What is the IRR (% a year, 2 decimals)?",
    "explanation": "IRR is the rate that makes NPV = 0: about 13.62%. It exceeds the 8% required return, so accept.",
    "formula": "IRR: NPV(IRR) = 0",
    "hint": "Between 12% (NPV +2,250) and 16% (NPV −3,080).",
    "source": "Topic 5, slide IRR",
    "type": "numeric",
    "answer": 13.62,
    "unit": "%",
    "tolerance": 0.1,
    "commonMistakes": [
      {
        "value": 8,
        "feedback": "8% is the required return k, not the IRR."
      },
      {
        "value": 16,
        "feedback": "At 16% NPV is already negative."
      }
    ]
  },
  {
    "id": "T5-11",
    "topic": 5,
    "district": "Patios en Escena",
    "difficulty": "hard",
    "bossPool": true,
    "scenario": "Two mutually exclusive versions, same life and risk, 8%: Full NPV €8,414.37 / IRR 13.62% / payback 3.14. Compact NPV €6,548.86 / IRR 17.04% / payback 2.86.",
    "question": "Which should be chosen and why?",
    "explanation": "For comparable mutually exclusive alternatives, choose the highest NPV. Scale matters: a higher rate on a smaller investment can create less value in euros.",
    "formula": "Choose by NPV",
    "hint": "IRR ignores scale.",
    "source": "Topic 5, slides Comparing alternatives",
    "type": "mcq",
    "options": [
      "Neither: IRR and NPV disagree, so no decision is possible",
      "Full: it creates €1,865.51 more present value (highest NPV)",
      "Compact: higher IRR and faster payback win",
      "Compact: it needs less investment"
    ],
    "answerIndex": 1,
    "answerText": "Full: it creates €1,865.51 more present value (highest NPV)"
  },
  {
    "id": "T5-12",
    "topic": 5,
    "district": "Patios en Escena",
    "difficulty": "hard",
    "bossPool": false,
    "scenario": "Initial investment rises 10%; future cash flows unchanged (PV €68,414.37).",
    "question": "What is the new NPV?",
    "explanation": "I₀ = 60,000 × 1.10 = 66,000. NPV = 68,414.37 − 66,000 = €2,414.37: less value, still acceptable.",
    "formula": "NPV = PV of inflows − I₀",
    "hint": "Recalculate I₀ first.",
    "source": "Topic 5, slide NPV sensitivity: application",
    "type": "numeric",
    "answer": 2414.37,
    "unit": "€",
    "tolerance": 0.05,
    "commonMistakes": [
      {
        "value": 62414.37,
        "feedback": "You only deducted the €6,000 increase. Deduct the full new outlay of €66,000."
      },
      {
        "value": 8414.37,
        "feedback": "That is the base NPV."
      }
    ]
  },
  {
    "id": "T5-13",
    "topic": 5,
    "district": "Patios en Escena",
    "difficulty": "hard",
    "bossPool": true,
    "scenario": "Operating cash flow falls by €3,000 each year: new flows 13,000; 16,000; 19,000; 24,000 (8%).",
    "question": "What is the NPV?",
    "explanation": "NPV = −€1,522.01. The decision flips from accept to reject.",
    "formula": "NPV = −I₀ + Σ CFt/(1+k)^t",
    "hint": "Recalculate all four present values.",
    "source": "Topic 5, slide NPV sensitivity: results",
    "type": "numeric",
    "answer": -1522.01,
    "unit": "€",
    "tolerance": 0.05,
    "commonMistakes": [
      {
        "value": 8414.37,
        "feedback": "That is the base case."
      },
      {
        "value": -3585.63,
        "feedback": "Reductions must be discounted: PV of 4 × 3,000 is 9,936.38, not 12,000."
      }
    ]
  },
  {
    "id": "T5-14",
    "topic": 5,
    "district": "Patios en Escena",
    "difficulty": "hard",
    "bossPool": false,
    "scenario": "Future cash flows are worth €68,414.37 today at 8%.",
    "question": "What is the MAXIMUM initial outlay that still earns 8%?",
    "explanation": "NPV = 0 when I₀ = PV of inflows = €68,414.37. Headroom over €60,000 is €8,414.37 (14.02%).",
    "formula": "Max I₀ = PV of inflows",
    "hint": "NPV = 0.",
    "source": "Topic 5, slide Initial investment threshold",
    "type": "numeric",
    "answer": 68414.37,
    "unit": "€",
    "tolerance": 0.05,
    "commonMistakes": [
      {
        "value": 60000,
        "feedback": "That is the current outlay."
      },
      {
        "value": 84000,
        "feedback": "Use present values, not nominal."
      }
    ]
  },
  {
    "id": "T5-15",
    "topic": 5,
    "district": "Patios en Escena",
    "difficulty": "hard",
    "bossPool": true,
    "scenario": "Adverse scenario cash flows: −60,000; 12,000; 15,000; 17,000; 22,000 (8%). Nominal recovery is €66,000, above €60,000.",
    "question": "What is the NPV?",
    "explanation": "NPV = −€6,363.00 even though €66,000 > €60,000: timing and the 8% required return reduce the value of later flows.",
    "formula": "NPV = −I₀ + Σ CFt/(1+k)^t",
    "hint": "Nominal amounts hide the time value of money.",
    "source": "Topic 5, slide Nominal recovery and NPV",
    "type": "numeric",
    "answer": -6363.0,
    "unit": "€",
    "tolerance": 0.05,
    "commonMistakes": [
      {
        "value": 6000,
        "feedback": "Nominal surplus ignores timing."
      },
      {
        "value": 6000,
        "feedback": "Discount the flows first."
      }
    ]
  },
  {
    "id": "T5-16",
    "topic": 5,
    "district": "Patios en Escena",
    "difficulty": "hard",
    "bossPool": true,
    "scenario": "Transfer case: −20,000; 8,000; 9,000; 10,000. Required return 10%.",
    "question": "What is the NPV?",
    "explanation": "8,000/1.1 + 9,000/1.1² + 10,000/1.1³ = 7,272.73 + 7,438.02 + 7,513.15 = 22,223.89. NPV = €2,223.89. Payback 2.30 yrs; IRR 15.98%.",
    "formula": "NPV = −I₀ + Σ CFt/(1+k)^t",
    "hint": "Three years only.",
    "source": "Topic 5, slide Transfer case: solution",
    "type": "numeric",
    "answer": 2223.89,
    "unit": "€",
    "tolerance": 0.05,
    "commonMistakes": [
      {
        "value": 7000,
        "feedback": "Nominal surplus (27,000 − 20,000)."
      },
      {
        "value": 22223.89,
        "feedback": "Deduct the €20,000 outlay."
      }
    ]
  },
  {
    "id": "T5-17",
    "topic": 5,
    "district": "Patios en Escena",
    "difficulty": "hard",
    "bossPool": true,
    "scenario": "True or false?",
    "question": "For mutually exclusive projects, always choose the one with the higher IRR.",
    "explanation": "IRR ignores scale and timing. The compact version has a higher IRR (17.04%) but the full version creates more value (higher NPV).",
    "formula": "",
    "hint": "Remember compact vs full.",
    "source": "Topic 5, slide Choosing between alternatives",
    "type": "truefalse",
    "answer": false
  },
  {
    "id": "T5-18",
    "topic": 5,
    "district": "Patios en Escena",
    "difficulty": "medium",
    "bossPool": false,
    "scenario": "True or false?",
    "question": "An NPV of €8,414.37 means €8,414.37 of cash is available today.",
    "explanation": "NPV is the value created above the required return, expressed in today's euros. It is neither annual accounting profit nor today's cash balance.",
    "formula": "",
    "hint": "NPV is a value measure.",
    "source": "Topic 5, slide NPV: acceptance criterion",
    "type": "truefalse",
    "answer": false
  },
  {
    "id": "T6-01",
    "topic": 6,
    "district": "Sierra Walks",
    "difficulty": "easy",
    "bossPool": false,
    "scenario": "Outstanding balance €20,000; quarterly interest rate 1.25%.",
    "question": "What is the interest due for the quarter?",
    "explanation": "20,000 × 0.0125 = €250.",
    "formula": "Interest = Balance × Rate",
    "hint": "Multiply balance by the quarterly rate.",
    "source": "Topic 6, slide Calculating quarterly interest",
    "type": "numeric",
    "answer": 250.0,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 2500,
        "feedback": "1.25% is 0.0125, not 0.125."
      },
      {
        "value": 25,
        "feedback": "Check the decimal point."
      }
    ]
  },
  {
    "id": "T6-02",
    "topic": 6,
    "district": "Sierra Walks",
    "difficulty": "easy",
    "bossPool": false,
    "scenario": "At the due date the business repays €2,000 of principal and €250 of interest.",
    "question": "What is the total CASH OUTFLOW?",
    "explanation": "2,000 + 250 = €2,250. Debt service includes principal AND interest.",
    "formula": "Debt service = Principal + Interest",
    "hint": "Both leave the bank account.",
    "source": "Topic 6, slide What happens when the instalment falls due?",
    "type": "numeric",
    "answer": 2250,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 250,
        "feedback": "That is only the interest."
      },
      {
        "value": 2000,
        "feedback": "Add the interest too."
      }
    ]
  },
  {
    "id": "T6-03",
    "topic": 6,
    "district": "Sierra Walks",
    "difficulty": "easy",
    "bossPool": false,
    "scenario": "Opening balance €20,000; principal repaid €2,000.",
    "question": "What principal REMAINS after the instalment?",
    "explanation": "20,000 − 2,000 = €18,000. Interest does not reduce the principal.",
    "formula": "New balance = Old balance − Principal repaid",
    "hint": "Interest does not reduce the debt.",
    "source": "Topic 6, slide What happens when the instalment falls due?",
    "type": "numeric",
    "answer": 18000,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 17750,
        "feedback": "Interest does not reduce the principal."
      },
      {
        "value": 2250,
        "feedback": "That is the cash outflow."
      }
    ]
  },
  {
    "id": "T6-04",
    "topic": 6,
    "district": "Sierra Walks",
    "difficulty": "easy",
    "bossPool": false,
    "scenario": "Equipment €40,000: Option A equity €10,000 + loan €30,000; Option B equity €15,000 + loan €25,000.",
    "question": "How much MORE upfront equity does B require?",
    "explanation": "15,000 − 10,000 = €5,000 more from the owners in March.",
    "formula": "Difference = Equity B − Equity A",
    "hint": "Compare the equity lines.",
    "source": "Topic 6, slide Two ways to raise €40,000",
    "type": "numeric",
    "answer": 5000,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 10000,
        "feedback": "That counts the loan difference too."
      },
      {
        "value": 300,
        "feedback": "That is the cost difference."
      }
    ]
  },
  {
    "id": "T6-05",
    "topic": 6,
    "district": "Sierra Walks",
    "difficulty": "medium",
    "bossPool": false,
    "scenario": "Interest and fees over the loan term: A €4,200; B €4,500.",
    "question": "How much CHEAPER is A?",
    "explanation": "4,500 − 4,200 = €300. But cost is not the only criterion: September cash matters too.",
    "formula": "Difference = Cost B − Cost A",
    "hint": "Subtract.",
    "source": "Topic 6, slide Which offer costs less?",
    "type": "numeric",
    "answer": 300,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 4200,
        "feedback": "That is A's cost."
      },
      {
        "value": 8700,
        "feedback": "Subtract, do not add."
      }
    ]
  },
  {
    "id": "T6-06",
    "topic": 6,
    "district": "Sierra Walks",
    "difficulty": "medium",
    "bossPool": false,
    "scenario": "September: forecast cash before payment €7,000. Option A payment €5,800.",
    "question": "How much cash REMAINS under Option A?",
    "explanation": "7,000 − 5,800 = €1,200. Option B (payment €3,500) leaves €3,500.",
    "formula": "Cash remaining = Cash before − Payment",
    "hint": "Subtract the payment.",
    "source": "Topic 6, slide What happens in September?",
    "type": "numeric",
    "answer": 1200,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 3500,
        "feedback": "That is Option B."
      },
      {
        "value": 12800,
        "feedback": "Payments reduce cash."
      }
    ]
  },
  {
    "id": "T6-07",
    "topic": 6,
    "district": "Sierra Walks",
    "difficulty": "medium",
    "bossPool": false,
    "scenario": "September cash remaining: Option A €1,200. Operating cash buffer set for the case: €2,000.",
    "question": "How far above (+) or below (−) the buffer is Option A?",
    "explanation": "1,200 − 2,000 = −€800. Option B: 3,500 − 2,000 = +€1,500.",
    "formula": "Gap = Cash remaining − Buffer",
    "hint": "Compare to the €2,000 buffer.",
    "source": "Topic 6, slide Which option preserves the cash buffer?",
    "type": "numeric",
    "answer": -800,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 800,
        "feedback": "Check the sign: A is BELOW the buffer."
      },
      {
        "value": 1500,
        "feedback": "That is Option B."
      }
    ]
  },
  {
    "id": "T6-08",
    "topic": 6,
    "district": "Sierra Walks",
    "difficulty": "medium",
    "bossPool": true,
    "scenario": "Option B September instalment €3,500; required buffer €2,000.",
    "question": "What minimum cash is needed BEFORE the payment to keep the buffer?",
    "explanation": "3,500 + 2,000 = €5,500. Act before the payment if forecast cash drops below €5,500.",
    "formula": "Threshold = Instalment + Buffer",
    "hint": "Payment plus buffer.",
    "source": "Topic 6, slide How much cash is needed before the payment?",
    "type": "numeric",
    "answer": 5500,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 3500,
        "feedback": "You also need the buffer."
      },
      {
        "value": 2000,
        "feedback": "Add the instalment."
      }
    ]
  },
  {
    "id": "T6-09",
    "topic": 6,
    "district": "Sierra Walks",
    "difficulty": "hard",
    "bossPool": true,
    "scenario": "Adverse scenario: forecast cash before payment €5,200; instalment €3,500; buffer €2,000.",
    "question": "By how much does the business MISS the buffer?",
    "explanation": "5,200 − 3,500 = 1,700 remains. 2,000 − 1,700 = €300 short. It can pay, but not keep the buffer.",
    "formula": "Shortfall = Buffer − Cash remaining",
    "hint": "Pay first, then compare with the buffer.",
    "source": "Topic 6, slide What if bookings fall?",
    "type": "numeric",
    "answer": 300,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 1700,
        "feedback": "That is the cash remaining, not the shortfall."
      },
      {
        "value": 0,
        "feedback": "It can pay, but the buffer is not preserved."
      }
    ]
  },
  {
    "id": "T6-10",
    "topic": 6,
    "district": "Sierra Walks",
    "difficulty": "hard",
    "bossPool": false,
    "scenario": "The business needs €300 more before the September instalment. It could defer a €200 payment until after the instalment.",
    "question": "After deferring €200, how much is STILL SHORT?",
    "explanation": "300 − 200 = €100 still short. Injecting €300 before the instalment covers it; €300 in October arrives too late.",
    "formula": "Remaining shortfall = Need − Measure",
    "hint": "Does it cover the whole €300?",
    "source": "Topic 6, slide How much is needed, and by when?",
    "type": "numeric",
    "answer": 100,
    "unit": "€",
    "tolerance": 0.01,
    "commonMistakes": [
      {
        "value": 300,
        "feedback": "The deferral helps by €200."
      },
      {
        "value": 0,
        "feedback": "€200 is not enough."
      }
    ]
  },
  {
    "id": "T6-11",
    "topic": 6,
    "district": "Sierra Walks",
    "difficulty": "hard",
    "bossPool": true,
    "scenario": "WACC: 40% equity at 10% and 60% debt at 5% (no tax adjustment).",
    "question": "What is the WACC?",
    "explanation": "0.40 × 10% + 0.60 × 5% = 7%. With 50/50 it rises to 7.5%: more of the expensive (10%) source raises the average.",
    "formula": "WACC = Σ weight × cost",
    "hint": "Weight each source by its share.",
    "source": "Topic 6, slide What changes when the funding mix changes?",
    "type": "numeric",
    "answer": 7.0,
    "unit": "%",
    "tolerance": 0.02,
    "commonMistakes": [
      {
        "value": 7.5,
        "feedback": "That is the 50/50 mix."
      },
      {
        "value": 15.0,
        "feedback": "You added the two rates. Weight each by its share."
      }
    ]
  },
  {
    "id": "T6-12",
    "topic": 6,
    "district": "Sierra Walks",
    "difficulty": "easy",
    "bossPool": false,
    "scenario": "Equipment will be used for several years. A €10,000 shortfall lasts April-June and is recovered from July receipts.",
    "question": "Which principle matches funding to need?",
    "explanation": "Long-lived equipment needs long-term funding; a temporary shortfall needs funds only until July receipts arrive.",
    "formula": "Match term to need",
    "hint": "Long need vs short need.",
    "source": "Topic 6, slide How should the funding term be set?",
    "type": "mcq",
    "options": [
      "Always use the cheapest source",
      "Fund everything with equity",
      "Use one short loan for both needs",
      "Financial balance: match the funding term to the duration of the need"
    ],
    "answerIndex": 3,
    "answerText": "Financial balance: match the funding term to the duration of the need"
  },
  {
    "id": "T6-13",
    "topic": 6,
    "district": "Sierra Walks",
    "difficulty": "medium",
    "bossPool": true,
    "scenario": "A €10,000 credit line has a limit that covers the shortfall, but it matures in June. Receipts arrive in July.",
    "question": "What is the problem?",
    "explanation": "The limit is enough, but maturity must allow repayment from July receipts.",
    "formula": "Check limit, cost AND maturity",
    "hint": "When does the line mature?",
    "source": "Topic 6, slide A €10,000 credit line for the shortfall",
    "type": "mcq",
    "options": [
      "It matures before July's receipts, so repayment falls due before the cash arrives",
      "The line is too expensive",
      "Nothing: credit lines never need repaying",
      "The limit is too small"
    ],
    "answerIndex": 0,
    "answerText": "It matures before July's receipts, so repayment falls due before the cash arrives"
  },
  {
    "id": "T6-14",
    "topic": 6,
    "district": "Sierra Walks",
    "difficulty": "medium",
    "bossPool": false,
    "scenario": "True or false?",
    "question": "An €8,000 grant that arrives in October reduces the cash needed in March.",
    "explanation": "The full €40,000 must be available in March. The grant arrives only in October.",
    "formula": "",
    "hint": "When is the cash paid vs received?",
    "source": "Topic 6, slide Applying for, securing and receiving a grant",
    "type": "truefalse",
    "answer": false
  },
  {
    "id": "T6-15",
    "topic": 6,
    "district": "Sierra Walks",
    "difficulty": "easy",
    "bossPool": false,
    "scenario": "True or false?",
    "question": "Debt service includes principal repayments as well as interest.",
    "explanation": "Debt service = principal + interest due. Explicit financing cost = interest + fees only.",
    "formula": "",
    "hint": "Which calculation includes principal?",
    "source": "Topic 6, slide What does the loan cost and what is due?",
    "type": "truefalse",
    "answer": true
  }
];