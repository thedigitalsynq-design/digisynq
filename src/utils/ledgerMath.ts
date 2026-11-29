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
    'LINE ITEMS',
    rowBlocks || 'No budget lines currently entered.',
    '',
  ].join('\n');
}
