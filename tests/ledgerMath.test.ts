import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateLedgerSummary,
  computeRowLedger,
  computeSliderMax,
  formatLedgerExportText,
  formatLedgerMoney,
} from '../src/utils/ledgerMath.ts';
import type { LeakageEntry } from '../src/types.ts';

const AUDITED_DEFAULT_ROWS: LeakageEntry[] = [
  {
    id: 'leak-1',
    category: 'Reshoots, conform rework & redelivery',
    description: 'Post-production conform & VFX turnover redelivery',
    baselineLoss: 42000,
    observedLoss: 11500,
    interventionCost: 6500,
    attributionPct: 80,
    indicator: 'Rework hours',
    nonFinancialOutcome: 'Protected weekend rest',
  },
  {
    id: 'leak-2',
    category: 'Late freelance invoices',
    description: 'Freelance vendor & session musician invoice delays',
    baselineLoss: 18500,
    observedLoss: 3200,
    interventionCost: 2500,
    attributionPct: 85,
    indicator: 'Payout lag',
    nonFinancialOutcome: 'Cash predictability',
  },
  {
    id: 'leak-3',
    category: 'Missing split & cue sheets',
    description: 'Unattributed music cue sheets & archival metadata gaps',
    baselineLoss: 26000,
    observedLoss: 5000,
    interventionCost: 3000,
    attributionPct: 75,
    indicator: 'Split completeness',
    nonFinancialOutcome: 'Credit accuracy',
  },
];

describe('ledgerMath', () => {
  it('reconciles all audited default figures identically', () => {
    const summary = calculateLedgerSummary(AUDITED_DEFAULT_ROWS, 'USD');

    assert.equal(summary.totalBaseline, 86500);
    assert.equal(summary.totalObserved, 19700);
    assert.equal(summary.grossReduction, 66800);
    assert.equal(summary.totalFees, 12000);
    assert.equal(summary.netAfterFees, 54800);
    assert.equal(summary.totalAttributable, 43580);

    // Row 1 exact reconciliation: (42,000 - 11,500 - 6,500) * 80% = 19,200
    assert.equal(summary.rows[0].grossReduction, 30500);
    assert.equal(summary.rows[0].netAfterFees, 24000);
    assert.equal(summary.rows[0].attributableReduction, 19200);
    assert.equal(summary.rows[1].attributableReduction, 10880);
    assert.equal(summary.rows[2].attributableReduction, 13500);
  });

  it('handles cost overrun accurately without clamping negative gross to zero ($50,000 observed vs $42,000 baseline)', () => {
    const edited = AUDITED_DEFAULT_ROWS.map((row, idx) =>
      idx === 0 ? { ...row, observedLoss: 50000 } : row
    );
    const summary = calculateLedgerSummary(edited, 'USD');

    assert.equal(summary.totalBaseline, 86500);
    assert.equal(summary.totalObserved, 58200);
    // Signed gross reduction equals Before - After = 86,500 - 58,200 = 28,300
    assert.equal(summary.grossReduction, 28300);
    assert.equal(summary.rows[0].grossReduction, -8000);
    assert.equal(summary.rows[0].netAfterFees, -14500);
    assert.equal(summary.rows[0].attributableReduction, -11600);
    assert.equal(summary.rows[0].isOverrun, true);
    assert.equal(summary.netAfterFees, 16300);
    assert.equal(summary.totalAttributable, 12780);
    assert.equal(computeSliderMax(42000, 50000), 100000);
  });

  it('supports zero rows, fees exceeding savings, 0% and 100% attribution', () => {
    const empty = calculateLedgerSummary([], 'USD');
    assert.equal(empty.totalBaseline, 0);
    assert.equal(empty.netAfterFees, 0);

    const feesExceed = computeRowLedger({
      id: 'fee-heavy',
      category: 'Test',
      description: 'Fee higher than savings',
      baselineLoss: 10000,
      observedLoss: 8000,
      interventionCost: 5000,
      attributionPct: 100,
      indicator: 'Days',
      nonFinancialOutcome: 'None',
    });
    assert.equal(feesExceed.grossReduction, 2000);
    assert.equal(feesExceed.netAfterFees, -3000);
    assert.equal(feesExceed.attributableReduction, -3000);
    assert.equal(feesExceed.hasFeeExceedingGross, true);

    const zeroShare = computeRowLedger({
      id: 'zero-pct',
      category: 'Test',
      description: '0% attribution',
      baselineLoss: 10000,
      observedLoss: 2000,
      interventionCost: 1000,
      attributionPct: 0,
      indicator: 'Days',
      nonFinancialOutcome: 'None',
    });
    assert.equal(zeroShare.netAfterFees, 7000);
    assert.equal(zeroShare.attributableReduction, 0);
  });

  it('formats INR and USD cleanly without applying an exchange rate conversion and writes full export metadata', () => {
    assert.equal(formatLedgerMoney(54800, 'USD'), '$54,800');
    assert.equal(formatLedgerMoney(-11600, 'USD'), '-$11,600');
    assert.equal(formatLedgerMoney(54800, 'INR'), '₹54,800');
    assert.equal(formatLedgerMoney(-11600, 'INR'), '-₹11,600');

    const summary = calculateLedgerSummary(AUDITED_DEFAULT_ROWS, 'INR');
    const txt = formatLedgerExportText(AUDITED_DEFAULT_ROWS, summary);
    assert.match(txt, /DIGISYNQ/);
    assert.match(txt, /Currency Denomination: INR/);
    assert.match(txt, /without applying an FX exchange rate/);
    assert.match(txt, /Net modeled project reduction after fees.*₹54,800/);
    assert.match(txt, /Modeled amount attributable under row-level shares.*₹43,580/);
    assert.match(txt, /Evidence Status: Illustrative scenario/);
  });
});
