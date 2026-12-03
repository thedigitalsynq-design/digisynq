import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  calculateLedgerSummary,
  formatLedgerExportText,
  formatLedgerMoney,
  INDIAN_INR_ILLUSTRATIVE_ENTRIES,
  LEDGER_ACCOUNTABILITY_QUESTIONS,
} from '../src/utils/ledgerMath.ts';
import {
  DEFAULT_ACCESS_FIELDS,
  DEFAULT_LOCALIZER_FIELDS,
  DEFAULT_PROMO_RIGHTS_FIELDS,
  DEFAULT_SETTLEMENT_FIELDS,
  DEFAULT_WORKER_PAY_FIELDS,
  formatAccessMismatchText,
  formatLocalizerQueryText,
  formatPromoRightsText,
  formatSettlementReconText,
  formatWorkerPayText,
} from '../src/utils/workingDocuments.ts';
import { THIRTEEN_CONSTITUENCIES } from '../src/data/constituencies.ts';
import { INDIAN_LANGUAGES, INDIAN_STATUTORY_REFERENCES } from '../src/data/indiaContext.ts';
import { INDIAN_CASE_LIBRARY, INDIAN_SIX_STAGE_METHOD } from '../src/data/indianReleaseData.ts';
import { parseAppHash } from '../src/utils/routing.ts';

describe('Indian INR ledger math & accountability audit', () => {
  it('computes ₹1,50,000 illustrative Indian scenario with en-IN grouping and 6 accountability checks', () => {
    const summary = calculateLedgerSummary(INDIAN_INR_ILLUSTRATIVE_ENTRIES, 'INR');
    assert.equal(summary.totalBaseline, 150000);
    assert.equal(summary.totalObserved, 35000);
    assert.equal(summary.grossReduction, 115000);
    assert.equal(summary.totalFees, 18000);
    assert.equal(summary.netAfterFees, 97000);
    assert.equal(summary.totalAttributable, 53600);

    assert.equal(formatLedgerMoney(summary.totalBaseline, 'INR'), '₹1,50,000');

    const exported = formatLedgerExportText(INDIAN_INR_ILLUSTRATIVE_ENTRIES, summary);
    assert.match(exported, /₹1,50,000/);
    assert.match(exported, /SIX SAVINGS ACCOUNTABILITY CHECKS/);
    assert.equal(LEDGER_ACCOUNTABILITY_QUESTIONS.length, 6);
  });
});

describe('Working Desk perspective documents & before-share redaction', () => {
  it('masks identity, employer, and money fields when redaction toggles are active', () => {
    const cleanWorkerNote = formatWorkerPayText(DEFAULT_WORKER_PAY_FIELDS, {
      hideReporter: true,
      hideEmployer: true,
      hideFees: true,
    });
    assert.equal(cleanWorkerNote.includes('Ramesh Gowda'), false);
    assert.equal(cleanWorkerNote.includes('Unit B Crowd Shoot'), false);
    assert.equal(cleanWorkerNote.includes('₹7,500'), false);
    assert.match(cleanWorkerNote, /\[REDACTED BEFORE SHARING/);

    const unredactedAccess = formatAccessMismatchText(DEFAULT_ACCESS_FIELDS, {
      hideReporter: false,
      hideEmployer: false,
      hideFees: false,
    });
    assert.match(unredactedAccess, /#KT-409/);
    assert.match(unredactedAccess, /Kaveri Talkies Screen 1/);

    const redactedAccess = formatAccessMismatchText(DEFAULT_ACCESS_FIELDS, {
      hideReporter: true,
      hideEmployer: true,
      hideFees: false,
    });
    assert.equal(redactedAccess.includes('#KT-409'), false);
    assert.equal(redactedAccess.includes('Kaveri Talkies Screen 1'), false);

    assert.match(
      formatLocalizerQueryText(DEFAULT_LOCALIZER_FIELDS, { hideReporter: false, hideEmployer: false, hideFees: false }),
      /Cut v4\.2/
    );
    assert.match(
      formatSettlementReconText(DEFAULT_SETTLEMENT_FIELDS, { hideReporter: false, hideEmployer: false, hideFees: false }),
      /₹4,80,000/
    );
    assert.match(
      formatPromoRightsText(DEFAULT_PROMO_RIGHTS_FIELDS, { hideReporter: false, hideEmployer: false, hideFees: false }),
      /Copyright Act Sections 18 & 19/
    );
  });
});

describe('Ecosystem coverage & English-only content compliance', () => {
  it('covers all 13 constituencies A-M, 6 stage method, all 6 problem categories, and extended routes', () => {
    assert.equal(THIRTEEN_CONSTITUENCIES.length, 13);
    assert.equal(INDIAN_SIX_STAGE_METHOD.length, 6);
    assert.ok(INDIAN_LANGUAGES.some((l) => l.id === 'other'));
    assert.ok(INDIAN_LANGUAGES.some((l) => l.id === 'multi'));
    assert.ok(INDIAN_LANGUAGES.some((l) => l.id === 'unknown'));
    assert.equal(INDIAN_STATUTORY_REFERENCES.length, 3);

    const categories = new Set(INDIAN_CASE_LIBRARY.map((c) => c.problemCategory));
    assert.equal(categories.size, 6);

    const parsedTools = parseAppHash('#tools?tab=handoff&doc=access&lang=kn');
    assert.equal(parsedTools.page, 'tools');
    assert.equal(parsedTools.toolsTab, 'handoff');
    assert.equal(parsedTools.docKind, 'access');
    assert.equal(parsedTools.langContext, 'kn');

    const parsedAtlas = parseAppHash('#atlas?view=starter&group=F');
    assert.equal(parsedAtlas.page, 'atlas');
    assert.equal(parsedAtlas.constituencyCode, 'F');
  });

  it('contains zero non-ASCII Indic script characters across src/ and index.html', () => {
    const indicRegex = /[\u0900-\u0DFF]/;
    const srcRoot = path.resolve(process.cwd(), 'src');
    const files: string[] = [path.resolve(process.cwd(), 'index.html')];
    function walk(dir: string) {
      for (const entry of fs.readdirSync(dir)) {
        const full = path.join(dir, entry);
        if (fs.statSync(full).isDirectory()) walk(full);
        else if (/\.(ts|tsx|css|html)$/.test(entry)) files.push(full);
      }
    }
    walk(srcRoot);
    for (const file of files) {
      const content = fs.readFileSync(file, 'utf8');
      assert.equal(
        indicRegex.test(content),
        false,
        `Unexpected Indic script character in ${file}`
      );
    }
  });
});
