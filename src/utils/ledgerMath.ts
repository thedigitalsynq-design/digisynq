import type { LeakageEntry, LedgerCurrency } from '../types.ts';

export interface CurrencyConfig {
  code: LedgerCurrency;
  symbol: string;
  locale: string;
  label: string;
  nonConversionNotice: string;
}

export const CURRENCY_CONFIG: Record<LedgerCurrency, CurrencyConfig> = {
  USD: {
    code: 'USD',
    symbol: '$',
    locale: 'en-US',
    label: 'USD ($)',
    nonConversionNotice:
      'Denomination label only (USD). Switching between USD and INR changes currency symbols without applying an FX exchange rate.',
  },
  INR: {
    code: 'INR',
    symbol: '₹',
    locale: 'en-IN',
    label: 'INR (₹)',
    nonConversionNotice:
      'Denomination label only (INR). Switching between USD and INR changes currency symbols without applying an FX exchange rate.',
  },
};

export interface LedgerRowComputed {
  id: string;
  baselineLoss: number;
  observedLoss: number;
  interventionCost: number;
  attributionPct: number;
  grossReduction: number;
  netAfterFees: number;
  attributableReduction: number;
  isOverrun: boolean;
  hasFeeExceedingGross: boolean;
}

export interface LedgerSummary {
  currency: LedgerCurrency;
  totalBaseline: number;
  totalObserved: number;
  grossReduction: number;
  totalFees: number;
  netAfterFees: number;
  totalAttributable: number;
  hasAnyOverrun: boolean;
  hasFeesExceedingSavings: boolean;
  rows: LedgerRowComputed[];
}

export function formatLedgerMoney(value: number, currency: LedgerCurrency = 'USD'): string {
  const cfg = CURRENCY_CONFIG[currency];
  const rounded = Math.round(value);
  const absFormatted = new Intl.NumberFormat(cfg.locale, {
    style: 'currency',
    currency: cfg.code,
    maximumFractionDigits: 0,
  }).format(Math.abs(rounded));
  return rounded < 0 ? `-${absFormatted}` : absFormatted;
}

export function sanitizeMoneyValue(raw: number): number {
  if (!Number.isFinite(raw)) return 0;
  return Math.max(0, Math.round(raw));
}

export function sanitizeAttributionPct(raw: number): number {
  if (!Number.isFinite(raw)) return 0;
  return Math.min(100, Math.max(0, Math.round(raw)));
}

export function computeRowLedger(entry: LeakageEntry): LedgerRowComputed {
  const baselineLoss = sanitizeMoneyValue(entry.baselineLoss);
  const observedLoss = sanitizeMoneyValue(entry.observedLoss);
  const interventionCost = sanitizeMoneyValue(entry.interventionCost);
  const attributionPct = sanitizeAttributionPct(entry.attributionPct);

  const grossReduction = baselineLoss - observedLoss;
  const netAfterFees = grossReduction - interventionCost;
  const attributableReduction = Math.round(netAfterFees * (attributionPct / 100));

  return {
    id: entry.id,
    baselineLoss,
    observedLoss,
    interventionCost,
    attributionPct,
    grossReduction,
    netAfterFees,
    attributableReduction,
    isOverrun: observedLoss > baselineLoss,
    hasFeeExceedingGross: interventionCost > grossReduction,
  };
}

export function calculateLedgerSummary(
  entries: LeakageEntry[],
  currency: LedgerCurrency = 'USD'
): LedgerSummary {
  const rows = entries.map(computeRowLedger);

  const totals = rows.reduce(
    (acc, r) => {
      acc.totalBaseline += r.baselineLoss;
      acc.totalObserved += r.observedLoss;
      acc.grossReduction += r.grossReduction;
      acc.totalFees += r.interventionCost;
      acc.netAfterFees += r.netAfterFees;
      acc.totalAttributable += r.attributableReduction;
      if (r.isOverrun) acc.hasAnyOverrun = true;
      return acc;
    },
    {
      totalBaseline: 0,
      totalObserved: 0,
      grossReduction: 0,
      totalFees: 0,
      netAfterFees: 0,
      totalAttributable: 0,
      hasAnyOverrun: false,
    }
  );

  return {
    currency,
    ...totals,
    hasFeesExceedingSavings: totals.totalFees > totals.grossReduction,
    rows,
  };
}

export function computeSliderMax(baselineLoss: number, observedLoss = 0): number {
  return Math.max(100000, sanitizeMoneyValue(baselineLoss), sanitizeMoneyValue(observedLoss));
}

export const INDIAN_INR_ILLUSTRATIVE_ENTRIES: LeakageEntry[] = [
  {
    id: 'inr-post-caption',
    category: 'Caption & Version Rework',
    description:
      'Late Cut v4.2 swap ahead of Friday Kaveri Talkies opening causing overnight caption/QC re-conform waste (Illustrative)',
    baselineLoss: 65000,
    observedLoss: 15000,
    interventionCost: 6000,
    attributionPct: 55,
    indicator: 'Cut v4.2 vs v3.8 mismatch incidents & paid rush hours',
    nonFinancialOutcome: 'Subtitler protected by paid rush PO + right to decline unpaid overnight shift',
  },
  {
    id: 'inr-crew-payout',
    category: 'Junior Artist & Unit Delay',
    description:
      'Unlogged crowd-unit attendance vouchers & disputed conveyance delaying post-wrap payout (Illustrative)',
    baselineLoss: 45000,
    observedLoss: 10000,
    interventionCost: 6000,
    attributionPct: 60,
    indicator: 'Days from wrap to undisputed base shift wire + missing slip count',
    nonFinancialOutcome: 'Junior artists paid base shift on schedule via private discrepancy check',
  },
  {
    id: 'inr-venue-settlement',
    category: 'Venue Settlement & Refunds',
    description:
      'Double-counted comps, missing pre-show booth check, and refund fallout across opening weekend halls (Illustrative)',
    baselineLoss: 40000,
    observedLoss: 10000,
    interventionCost: 6000,
    attributionPct: 50,
    indicator: 'Reconciled counter CSV variance & accessible ticket refunds',
    nonFinancialOutcome: 'Deaf patron #KT-409 alerted cleanly in text & undisputed balance paid promptly',
  },
];

export const LEDGER_ACCOUNTABILITY_QUESTIONS = [
  {
    q: '1. What was the baseline before intervention?',
    answer:
      'Recorded explicitly per row in the "Before alignment" column prior to opening a Working Circle.',
  },
  {
    q: '2. Who verified it?',
    answer:
      'Requires dual verification by Production Accounts/Controller plus the cost-bearing craft or venue lead—never DIGISYNQ alone.',
  },
  {
    q: '3. Was rework cost moved to someone else (unpaid overtime, free revisions, delayed payment)?',
    answer:
      'Any savings achieved by shifting unpaid rework onto subtitlers, ADs, writers, or junior artists MUST be logged as a red failure, never a project saving.',
  },
  {
    q: '4. Were multiple items double-counted?',
    answer:
      'Admissions refunds, courier drives, and overtime POs are tracked on non-overlapping line items and separated from gross admissions.',
  },
  {
    q: '5. Who pays DIGISYNQ’s fee?',
    answer:
      'Shown transparently as "Stewardship fee" and subtracted directly from gross reduction to calculate Net After Fees.',
  },
  {
    q: '6. Did the improvement hold once the circle ended?',
    answer:
      'Must be re-audited on the next release cycle without DIGISYNQ present; currently 0 pilots have reached this published check.',
  },
] as const;

export function formatLedgerExportText(
  entries: LeakageEntry[],
  summary: LedgerSummary,
  evidenceStatus = 'Illustrative scenario / Modeled sensitivity calculation (not measured causation)'
): string {
  const { currency } = summary;
  const cfg = CURRENCY_CONFIG[currency];
  const rowById = new Map(summary.rows.map((r) => [r.id, r]));

  const rowBlocks = entries
    .map((entry, idx) => {
      const calc = rowById.get(entry.id) ?? computeRowLedger(entry);
      return [
        `${idx + 1}. ${entry.category}: ${entry.description}`,
        `   Before alignment: ${formatLedgerMoney(calc.baselineLoss, currency)} | After alignment: ${formatLedgerMoney(calc.observedLoss, currency)} | Gross reduction: ${formatLedgerMoney(calc.grossReduction, currency)}`,
        `   Stewardship fee: ${formatLedgerMoney(calc.interventionCost, currency)} | Net after fee: ${formatLedgerMoney(calc.netAfterFees, currency)} | Row attribution (${calc.attributionPct}%): ${formatLedgerMoney(calc.attributableReduction, currency)}`,
        `   Crew & creative condition: ${entry.nonFinancialOutcome}`,
      ].join('\n');
    })
    .join('\n\n');

  const accountabilityLines = LEDGER_ACCOUNTABILITY_QUESTIONS.map(
    (item) => `- ${item.q} ${item.answer}`
  ).join('\n');

  return [
    'DIGISYNQ — PRODUCTION VALUE LEDGER SUMMARY',
    `Evidence Status: ${evidenceStatus}`,
    `Currency Denomination: ${cfg.code} (${cfg.nonConversionNotice})`,
    'Calculation Formula: Gross = Before - After (signed); Net after fees = Gross - Fee; Attributable = sum((Before - After - Fee) * Row Share %)',
    'Attribution Note: Modeled row share illustrates judgment-based planning sensitivity, not verified causal proof.',
    '',
    'SUMMARY FIGURES',
    `- Before alignment: ${formatLedgerMoney(summary.totalBaseline, currency)}`,
    `- After alignment: ${formatLedgerMoney(summary.totalObserved, currency)}`,
    `- Gross modeled reduction: ${formatLedgerMoney(summary.grossReduction, currency)}`,
    `- Stewardship fees: ${formatLedgerMoney(summary.totalFees, currency)}`,
    `- Net modeled project reduction after fees (for budget holders & financiers): ${formatLedgerMoney(summary.netAfterFees, currency)}`,
    `- Modeled amount attributable under row-level shares (for coordination review): ${formatLedgerMoney(summary.totalAttributable, currency)}`,
    '',
    'SIX SAVINGS ACCOUNTABILITY CHECKS',
    accountabilityLines,
    '',
    'LINE ITEMS',
    rowBlocks || 'No budget lines currently entered.',
    '',
  ].join('\n');
}
