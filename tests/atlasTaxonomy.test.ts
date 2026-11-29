import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  assessSectorRoleApplicability,
  buildStructuredDependencies,
  clarifyRoleCategory,
  classifyStageFunction,
  getStageCellAccessibleName,
} from '../src/data/atlasTaxonomy.ts';
import { DEPENDENCY_TOKEN_TO_CATEGORY } from '../src/data/matrixConnections.ts';
import type { MatrixDataset } from '../src/types.ts';

const dataset = JSON.parse(
  fs.readFileSync(new URL('../src/data/stakeholderMatrix.json', import.meta.url), 'utf8')
) as MatrixDataset;

describe('atlasTaxonomy & matrix data honesty', () => {
  it('contains all 25 sectors, 45 categories (1,125 rows), and ENT-08-21 Podcasting Location manager', () => {
    assert.equal(dataset.meta.sectorCount, 25);
    assert.equal(dataset.meta.categoryCount, 45);
    assert.equal(dataset.rows.length, 1125);

    const ent = dataset.rows.find((r) => r.Stakeholder_ID === 'ENT-08-21');
    assert.ok(ent);
    assert.equal(ent.Sector, 'Podcasting');
    assert.equal(ent.Stakeholder_category, 'Location manager');
    assert.equal(ent.Value_chain_stage, 'Production');
  });

  it('distinguishes production stages from cross-cutting functions and flags conditional podcast applicability', () => {
    assert.equal(classifyStageFunction('Production').functionType, 'production');
    assert.equal(classifyStageFunction('Governance').functionType, 'cross_cutting');
    assert.equal(classifyStageFunction('Workforce and standards').functionType, 'cross_cutting');

    const ent = dataset.rows.find((r) => r.Stakeholder_ID === 'ENT-08-21')!;
    const app = assessSectorRoleApplicability(ent);
    assert.equal(app.state, 'conditional');
    assert.match(app.rationale, /studio/i);

    const label = getStageCellAccessibleName('Podcasting', 'Production', 4, [ent]);
    assert.match(label, /Podcasting, Production, 4 role archetypes, conditional/i);
  });

  it('clarifies shorthand categories and formats structured dependencies with conditions', () => {
    const dataRow = dataset.rows.find((r) => r.Stakeholder_category === 'Data')!;
    const clarified = clarifyRoleCategory(dataRow);
    assert.equal(clarified.isShorthandCategory, true);
    assert.match(clarified.explicitTitle, /Metadata/);
    assert.equal(/Performs the .* function/i.test(clarified.plainAccountability), false);

    const ent = dataset.rows.find((r) => r.Stakeholder_ID === 'ENT-08-21')!;
    const peers = dataset.rows.filter((r) => r.Sector === 'Podcasting');
    const deps = buildStructuredDependencies(
      ent,
      peers,
      (tok) => DEPENDENCY_TOKEN_TO_CATEGORY[tok.toLowerCase()]
    );
    assert.ok(deps.length > 0);
    assert.equal(deps[0].status, 'Working hypothesis');
    assert.ok(deps[0].timing.length > 0);
    assert.ok(deps[0].applicabilityCondition.length > 0);
  });
});
