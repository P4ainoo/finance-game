# CASH KINGDOM Córdoba — Verified Curriculum & Game Mechanics Plan

Upgrade **CASH KINGDOM Córdoba** so every district trial, formula reference, boss battle, and mini-game runs strictly on the 93 verified Universidad de Córdoba course questions, with the €1,000 starting economy, 3-life round mechanics, €0 rescue-loan recovery, sequential campaign progression plus free-practice mode, and exact course case mini-games.

## User Review & Critical Decisions

> [!IMPORTANT]
> All four product and curriculum questions have been confirmed. Implementation will preserve the verified question data and numbers exactly as supplied without inventing or altering any figures.

- **Confirmed Decision 1 — Exact 93-Question Bank**: Use only the 93 verified questions (13–18 per topic, covering MCQ, numeric input, and true/false) exactly as provided in the pasted question bank, stored in a dedicated, easy-to-edit JavaScript question module. Topic 1 (`T1-01` through `T1-13`) is already included, so no additional PDF upload is needed, and no ordering questions will be generated (drag-and-drop remains exclusive to the Cash Budget Builder mini-game).
- **Confirmed Decision 2 — Sequential Campaign + Free-Practice Mode**: Players start fresh at Level 1 with €1,000 in District 1 (La Judería) unlocked and unlock Districts 2–6 strictly in order as they pass each trial (50%+ accuracy). An explicit **Free-Practice Mode** toggle on the map lets players jump into any district or The Auditor at any time for unranked practice without bypassing campaign unlocks.
- **Confirmed Decision 3 — 3 Lives + €0 Rescue Loan**: Each district attempt grants 3 lives (hearts). Wrong answers cost €150 and 1 life; losing all 3 lives ends the district attempt immediately with an option to retry while preserving remaining cash (if above €0). Whenever cash reaches €0, Bankruptcy Game Over triggers with the option to restart via a €500 rescue loan.
- **Confirmed Decision 4 — Course-First Mini-Games**: All four arcade mini-games launch their first round with exact case numbers from the uploaded slides (*Paseos del Mirador*, *Hotel Ribera Clara*, *Patios en Escena*), then offer randomized follow-up rounds using the exact course formulas.

> [!NOTE]
> The pasted question bank includes two minor duplicate-value entries in targeted distractor feedback lists (`T4-12` and `T5-15`). The numeric evaluator will preserve the first matching feedback cleanly while leaving every question scenario, numeric answer, tolerance, and slide citation untouched.

---

## 1. Overview & Core Concept

- **What It Does**: Transforms the Córdoba financial-management game from a static preview into a full curriculum-aligned simulation built around six Tourism Financial Management topics:
  1. *La Judería* — Financial logic of tourism activities (revenue vs. receipts, profit vs. cash, depreciation, occupancy, seasonality)
  2. *Hotel Mirador* — Economic & financial analysis (balance sheet equation, margins, working capital, current ratio, indebtedness, solvency, ROA, ROE)
  3. *Paseos del Mirador* — Costs, margins, prices & break-even (including whole-place round-up and seasonality)
  4. *Hotel Ribera Clara* — Cash budgets & seasonal planning (Feb–Jul schedules, due-date peaks, shortfall vs. €15,000 minimum)
  5. *Patios en Escena* — Investment appraisal (incremental & terminal cash flows, sunk costs, NPV at 8% and 10%, fractional payback, IRR, scale comparison)
  6. *Sierra Walks* — Financing, risk & financial sustainability (debt service, liquidity buffers, September thresholds, WACC, term matching)
- **Target Audience**: Universidad de Córdoba tourism and hospitality students practicing financial intuition, formula fluency, and cash-flow decision-making across mobile and desktop screens.
- **Key Value**: Pairs immediate tactile game feedback (cash swings, streak multipliers, overdue animations, patio unlocks) with targeted diagnostic coaching whenever a student enters a classic accounting misconception (e.g., confusing profit with cash, forgetting to round break-even up, or using nominal inflows instead of discounted present value).

---

## 2. User Experience & Visual Design

### Key User Flows

1. **Zero-State Onboarding & Map Entry**: New players begin at €1,000, Level 1 CFO (0 XP), 3 hearts, and District 1 (*La Judería*) unlocked. They see the winding Andalusian cobblestone trail, live financial ticker, cash health card, and an interactive node inspector drawer on the right (or bottom on mobile) with a clear Campaign / Free-Practice switch.
2. **10-Question District Trial**: Entering a district draws 10 questions from that topic's 13–18 question pool, mixing MCQ, numeric input, and true/false cards.
   - *Numeric Input*: Dedicated signed numeric keypad/input (`-` supported for negative cash balances/losses), explicit unit badge (`€`, `%`, `places`, `years`, `ratio`), Enter-to-confirm, and tolerance matching.
   - *Hints (-€50 or 1 Banker Hint)*: On MCQ, eliminates 2 wrong options and reveals the course hint; on numeric/true-false, reveals the course hint and formula expression.
   - *Correct Answer*: Plays celebratory chime, awards `+€100 + €50 × streakLevel` (max streak level 3 = `+€250`) and XP, displays the "¡Exacto!" card with the exact formula, worked explanation, and slide reference.
   - *Wrong Answer*: Plays penalty chime, triggers a **"Payment Falls Due"** overdue stamp & shake animation, deducts `-€150` (unless blocked by an equipped Auditor Shield) and 1 heart, displays targeted `commonMistakes` diagnostic feedback if the entered value matches a known trap, plus the step-by-step formula breakdown.
   - *Round End / Failure / Bankruptcy*: Completing all 10 questions awards 1–3 stars (`50%+ → 1★`, `70%+ → 2★`, `90%+ → 3★`), unlocks the next district & matching Patio (in Campaign Mode at 1★+), and awards badges/XP. Running out of 3 hearts ends the round early so the player can retry; hitting €0 cash opens the **Insolvency Game Over** modal with a **Take €500 Rescue Loan** recovery button.
3. **Final Boss ("The Auditor")**: Unlocks once all 6 campaign districts are cleared (or immediately in Free-Practice Mode). Runs a 15-question rapid-fire audit drawn randomly from the 28 `bossPool` questions across Topics 1–6, with a 20-second SVG ring countdown per question, 3 hearts, and full support for numeric, MCQ, and true/false inputs.
4. **Formula Cheat Sheet, Badges, Patios & Leaderboard**:
   - *Formula Cheat Sheet*: Displays all 27 course formulas organized by Topic (1–6) with one-tap copy and topic filter chips.
   - *My Patios & Profile Badges*: Completing each district unlocks its Andalusian Patio courtyard for blooming upgrades; earning milestones unlocks dynamic CFO badges (e.g., *First Trial*, *Perfect 3★*, *Loan-Free Survivor*, *Auditor Vanquished*).
   - *Leaderboard*: Rebalances mock student rivals around the €1,000 starting economy so the player climbs meaningfully from entry rank to Top CFO.
5. **Arcade Mini-Games (Course Case First → Randomized)**:
   - *Profit or Cash? Arena*: Round 1 presents exact Topic 1/2/4 events (e.g., €100 March deposit for August stay, €5,000 loan, €6,000 audio equipment purchase); "Play Randomized Round" cycles fresh tourism permutations.
   - *Break-even Slider*: Round 1 loads *Paseos del Mirador* (€30 price, €10 variable cost, €4,000 fixed cost, 300 capacity, 200 break-even) plus preset toggles (*Discount €25 → 267 rounded-up places*, *Patios y Sabores €32/€12/€6,000*); "New Randomized Case" generates randomized unit economics using `ceil(F / m)`.
   - *Cash Budget Builder*: Round 1 loads *Hotel Ribera Clara* (Feb–Jul schedule starting from €36,540 opening cash with €15,000 minimum line and real net settlements/staff/breakfast investment chips); subsequent rounds generate randomized seasonal cash-timing puzzles.
   - *NPV Boss Rush*: Round 1 loads *Patios en Escena* (I₀ €60,000 at 8%, 4-year cash flows 16k/19k/22k/27k → +€8,414.37 NPV) with a *Transfer Case* preset (I₀ €20,000 at 10%, 3 years → +€2,223.89 NPV), then unlocks randomized discount-rate appraisals.

### Visual Identity & Theme

- **Aesthetic Direction**: Tactile Andalusian merchant-ledger aesthetic blending warm sunlit courtyard tiles, perforated ledger cards, chunky calculator-key answer tiles, and high-clarity educational data visualizations—preserving the existing Stitch design language while applying 2D game HUD discipline (`4_games_2d_casual`) and quantitative simulation clarity (`6_education_simulations`).
- **Color Palette & Tokens**: 60-30-10 allocation using existing semantic theme tokens (`--color-surface` `#fcf8ff` canvas, `--color-surface-container-lowest` `#ffffff` cards, `--color-inverse-surface` `#2b2a5c` deep navy arenas/headers, `--color-primary-container` `#1f5fbf` cobalt action keys, `--color-secondary-container` `#fcbf3b` gold Florins/streaks, `--color-tertiary-container` `#00723b` patio emerald profit states, and `--color-error` `#ba1a1a` overdue/shortfall alerts—always dual-coded with icons and explicit text labels).
- **Typography & Tabular Discipline**: `Nunito Sans` display & body hierarchy (`700`–`900` weights for headers/controls, `600` for scenarios, `text-wrap: balance` on headlines), paired with strict `tabular-nums` on every euro balance, ratio, percentage, countdown ring, and slider readout.
- **Interactive Feedback & Motion**: Compositor-only transitions (`transform`, `opacity`, ≤ 200ms button tactile press), Web Audio API synthesized coin/chime/error sound effects (with mute toggle), animated "Payment Falls Due" overdue stamp, SVG break-even and cash-budget curve charts with explicit unit labels, and resilient image fallback icons across every media slot.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1 — Client-Side State & Local Persistence vs. Backend Database**:
  - *Chosen Approach*: Keep all progression, cash balance, loan history, stars, unlocked patios, badges, and high scores in React Context synced to `localStorage`.
  - *Why*: Matches the explicit single-page requirement, guarantees zero-latency gameplay, works offline/hermetically, and allows easy save resets or rescue-loan restarts.
  - *Alternatives Considered*: Adding a backend persistence layer, which is unnecessary for single-player curriculum practice and contradicts the requested `localStorage` architecture.

- **Decision 2 — Standalone Editable Question Bank Module vs. Embedded TypeScript Objects**:
  - *Chosen Approach*: Store the exact `config`, `formulas`, and 93 `questions` objects in a dedicated standalone JavaScript module (`allowJs` is enabled in the build config) with companion TypeScript definitions and an adapter layer that maps each question into the ledger challenge screen and Boss Fight.
  - *Why*: Satisfies the request for an easily editable `questions.js` file without duplicating or altering any question numbers, while preserving full static type-checking across all React screens.
  - *Alternatives Considered*: Converting all 93 items into nested UI-only objects, which would make manual curriculum edits harder and risk drifting from the verified source data.

- **Decision 3 — Campaign Progression vs. Free-Practice Isolation**:
  - *Chosen Approach*: Default to strict sequential Campaign Mode (`La Judería` → `Hotel Mirador` → `Paseos del Mirador` → `Hotel Ribera Clara` → `Patios en Escena` → `Sierra Walks` → `The Auditor`), while providing a visible **Free-Practice Mode** switch that opens any district or boss without granting campaign unlock stars or distorting treasury progression unless unlocked—Wait: better yet, Free-Practice Mode lets players practice any locked district's 10-question quiz (earning XP/practice feedback without unlocking locked campaign gates prematurely, or clearly tagged as Practice).
  - *Why*: Keeps the satisfaction of sequential mastery and patio unlocking intact while ensuring instructors or students reviewing for a specific exam topic (e.g., Unit 4 or Topic 5) can jump straight to it.

- **Decision 4 — 3-Life Round Failure vs. €0 Bankruptcy Recovery**:
  - *Chosen Approach*: Track round lives (`3` per district attempt) independently from the persistent treasury balance (`coins` starting at €1,000). Wrong answers deduct 1 life and €150. Reaching 0 lives halts the current 10-question run (`Round Failed — Retry District`), whereas reaching €0 treasury triggers `Bankruptcy Game Over` with the €500 Rescue Loan option (tracked in a `loansTaken` counter).
  - *Why*: Prevents infinite trial-and-error within a single 10-question run while making cash scarcity meaningful across the campaign.

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

### Architecture & Component Diagram

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                    LocalStorage Persistence Layer                        │
│   (Treasury €1,000, XP/Level, Streak, Completed Districts, Patios,      │
│    Loans Taken, Earned Badges, Owned Shop Items, Mini-Game High Scores) │
└───────────────────────────────────┬─────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                      Global Game State Provider                         │
│   • Economy Engine (+€100/+€50×streak, -€150 wrong, -€50 hint, €0 loan) │
│   • Progression Engine (Sequential unlocks, 3★ rules, Patio rewards)    │
│   • Free-Practice Toggle, Web Audio Synth, Formula Modal Trigger        │
└──────┬────────────────────────────┬─────────────────────────────┬───────┘
       │                            │                             │
       ▼                            ▼                             ▼
┌──────────────────┐   ┌───────────────────────────┐   ┌──────────────────┐
│ Verified Data    │   │ Core Assessment Screens   │   │ Course-Aligned   │
│                  │   │                           │   │ Mini-Games       │
│ • Editable 93-Q  │   │ • Campaign Map & Inspector│   │                  │
│   Bank (T1–T6)   │──▶│ • District Trial (10 Qs:  │   │ • MG1: Profit vs │
│ • 27 Course      │   │   MCQ / Numeric / T-F)    │   │   Cash Swiper    │
│   Formulas       │   │ • Auditor Boss (15 Random │   │ • MG2: Break-even│
│ • Patio & Cast   │   │   bossPool Qs, 20s Timer) │   │ • MG3: Cash Budg.│
│   Metadata       │   │ • Insolvency Loan Modal   │   │ • MG4: NPV Rush  │
└──────────────────┘   └───────────────────────────┘   └──────────────────┘
                                    │
                                    ▼
                       ┌───────────────────────────┐
                       │ Meta & Reference Views    │
                       │                           │
                       │ • 27-Formula Cheat Sheet  │
                       │ • My Patios Collection    │
                       │ • Badges, Shop & Ranks    │
                       └───────────────────────────┘
```

### Data Model & State

- **Curriculum Data Store**:
  - `config.rules`: Holds exact scoring constants (`startingCash: 1000`, `correct: 100`, `streakBonusPerLevel: 50`, `maxStreakLevel: 3`, `wrong: -150`, `hint: -50`, `questionsPerLevel: 10`, `lives: 3`, `bossQuestions: 15`, `bossSecondsPerQuestion: 20`, `insolvencyAt: 0`, `restartWithLoan: 500`, `stars: { 3: 0.9, 2: 0.7, 1: 0.5 }`).
  - `formulas`: 27 course formulas tagged with `topic` (1–6), `name`, and `formula`.
  - `questions`: 93 verified items (`id`, `topic`, `district`, `difficulty`, `bossPool`, `scenario`, `question`, `explanation`, `formula`, `hint`, `source`, `type` = `'numeric' | 'mcq' | 'truefalse'`, plus type-specific `answer`, `unit`, `tolerance`, `commonMistakes`, `options`, `answerIndex`, `answerText`).
- **Player Progress State**:
  - Starts cleanly at `coins: 1000`, `xp: 0`, `level: 1`, `hearts: 3`, `streakDays: 1`, `answerStreak: 0`, `loansTaken: 0`, `freePracticeMode: false`, `completedNodes: {}`, `unlockedPatios: {}`, `earnedBadges: []`, `bossDefeated: false`.
  - Level calculation scales smoothly from Level 1 (`100 XP` per level initially) so players progress naturally across districts and mini-games.

### Interactive Component & State Mapping

- **Campaign Map & District Drawer**: Reads `completedNodes` and `freePracticeMode`. District 1 starts unlocked; District *N* unlocks when District *N-1* has ≥ 1 star (`50%+`). Displays live progress, difficulty/topic mix preview, and Free-Practice indicator when practicing ahead.
- **District Trial Screen**: Draws 10 questions (shuffled per run across difficulties/types within the topic).
  - *Numeric Evaluator*: Parses user strings (`-15,745`, `-15745`, `7.50`), validates against `Math.abs(parsed - answer) <= tolerance`, checks `commonMistakes` (using first match if duplicate values exist) to surface tailored misconception feedback, and deducts `-€150` + 1 round heart on error.
  - *Hint Handler*: Calls `consumeHintItem()` (uses free Shop Banker Hint if owned, otherwise deducts €50). Reveals `hint` text (plus eliminates 2 distractors on MCQ; highlights formula structure on Numeric/True-False).
  - *Insolvency & Life Watchers*: If `coins <= 0`, transitions immediately to the **Bankruptcy Game Over** overlay (`Take €500 Rescue Loan` or `Full Reset to €1,000`). If round lives reach `0` while `coins > 0`, transitions to **Round Failed** overlay with `Retry District (3 Lives)` or `Return to Map`.
- **Auditor Boss Arena**: Randomly samples 15 unique questions where `bossPool === true`. Runs a 20-second per-question timer; timeout counts as a wrong answer (`-€150`, `-1` heart). Tracks Boss HP (`1500` total, `-100` per hit) and switches smoothly between MCQ buttons, True/False cards, and a compact dark-arena Numeric keypad/input.
- **Formula Cheat Sheet Modal & Tab**: Renders all 27 verified formulas filterable by Topic 1–6 (or All 27), plus one-click copy to clipboard and live challenge context highlight.
- **Mini-Games 1–4**: Each maintains an explicit `roundMode: 'course' | 'random'` state—Round 1 always runs the exact verified Universidad de Córdoba case (`Paseos del Mirador`, `Hotel Ribera Clara`, `Patios en Escena`, `Topic 1–4 Profit/Cash`), and a `"Try Randomized Round"` CTA lets players generate endless varied scenarios using the exact same formulas.
