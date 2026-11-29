import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const csvPath = path.join(root, 'Entertainment_Ecosystem_Stakeholder_Bottleneck_Gap_Matrix_v1.csv');
const outDir = path.join(root, 'src', 'data');
const outPath = path.join(outDir, 'stakeholderMatrix.json');

function parseCSV(text) {
  const clean = text.replace(/^\uFEFF/, '');
  const rows = [];
  let row = [];
  let val = '';
  let inQuotes = false;

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    const next = clean[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        val += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        val += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        row.push(val);
        val = '';
      } else if (ch === '\n' || (ch === '\r' && next === '\n')) {
        if (ch === '\r') i++;
        row.push(val);
        rows.push(row);
        row = [];
        val = '';
      } else {
        val += ch;
      }
    }
  }

  if (val.length > 0 || row.length > 0) {
    row.push(val);
    rows.push(row);
  }

  return rows;
}

const raw = fs.readFileSync(csvPath, 'utf8');
const parsed = parseCSV(raw);
const headers = parsed[0].map((h) => h.trim());
const candidates = parsed.slice(1).filter((r) => r.length > 0 && !(r.length === 1 && r[0] === ''));
const records = candidates.filter((r) => r.length === headers.length && r[0]);
const skipped = candidates.length - records.length;
if (skipped > 0) {
  console.warn(`Warning: skipped ${skipped} row(s) with mismatched column count or empty ID.`);
}

const rows = records.map((cols) => {
  const obj = {};
  headers.forEach((h, idx) => {
    obj[h] = cols[idx] ?? '';
  });
  return obj;
});

const sectors = [...new Set(rows.map((r) => r.Sector))];
const stages = [...new Set(rows.map((r) => r.Value_chain_stage))];
const categories = [...new Set(rows.map((r) => r.Stakeholder_category))];

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(
  outPath,
  JSON.stringify({
    meta: {
      totalRows: rows.length,
      sectorCount: sectors.length,
      categoryCount: categories.length,
      stageCount: stages.length,
      sectors,
      stages,
      categories,
    },
    rows,
  }),
  'utf8'
);

console.log(
  `Generated ${outPath}: ${rows.length} rows (${sectors.length} sectors × ${categories.length} role categories, ${stages.length} stages).`
);
