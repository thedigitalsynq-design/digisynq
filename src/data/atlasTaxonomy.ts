import type { ApplicabilityState, StakeholderRow } from '../types.ts';

export type StageFunctionType = 'production' | 'cross_cutting';

export interface StageClassification {
  stage: string;
  functionType: StageFunctionType;
  label: string;
  explanation: string;
}

const CROSS_CUTTING_STAGES = new Set<string>([
  'Talent',
  'Infrastructure',
  'Finance',
  'Rights and finance',
  'Rights and governance',
  'Risk and safety',
  'Data and rights',
  'Information and discovery',
  'Skills and workforce',
  'Governance',
  'Workforce and standards',
]);

export function classifyStageFunction(stage: string): StageClassification {
  if (CROSS_CUTTING_STAGES.has(stage)) {
    return {
      stage,
      functionType: 'cross_cutting',
      label: 'Cross-cutting function',
      explanation:
        'Spans multiple project phases (workforce standards, finance, rights, safety, or shared metadata) rather than a single linear handoff step.',
    };
  }
  return {
    stage,
    functionType: 'production',
    label: 'Production & release stage',
    explanation:
      'Represents a sequential phase where creative materials, approvals, or commercial masters move forward toward release.',
  };
}

export interface CategoryClarification {
  category: string;
  isShorthandCategory: boolean;
  explicitTitle: string;
  categoryBadge: string;
  plainAccountability: string;
}

const CATEGORY_OVERRIDES: Record<
  string,
  { explicitTitle: string; plainAccountability: string }
> = {
  Data: {
    explicitTitle: 'Metadata, Identifier & Cue-Sheet Administrator',
    plainAccountability:
      'Maintains ISRC/ISAN codes, cast/crew credit spelling, cue-sheet identifiers, and deliverable telemetry across platforms and rights bodies.',
  },
  Equipment: {
    explicitTitle: 'Camera, Lighting, Sound & Staging Rental Vendor',
    plainAccountability:
      'Supplies production packages, rigging, and technical hardware under hold windows, damage waivers, and return-check clocks.',
  },
  Format: {
    explicitTitle: 'Format, Catalog & Literary IP Scout',
    plainAccountability:
      'Tracks option availability, underlying publishing rights, and adaptation clearances before development rooms commission drafts.',
  },
  Platform: {
    explicitTitle: 'Streaming, Broadcast or Hosting Operator',
    plainAccountability:
      'Sets technical delivery specs, caption/localization deadlines, window exclusivity, and audience reporting feeds.',
  },
  Studio: {
    explicitTitle: 'Soundstage, Studio Facility & Rehearsal Operator',
    plainAccountability:
      'Schedules stage holds, strike windows, acoustic isolation, and power/safety sign-offs across overlapping crews.',
  },
  Sound: {
    explicitTitle: 'Production Mixer, Supervising Sound Editor & Re-Recording Mixer',
    plainAccountability:
      'Turns location stems and dialogue tracks into theatrical/streaming mixes alongside locked sync cue logs.',
  },
  Localization: {
    explicitTitle: 'Dubbing, Subtitling, Audio-Description & Access Lead',
    plainAccountability:
      'Produces timed dialogue scripts, translated tracks, captions, and accessibility deliverables before territory release dates.',
  },
  Marketing: {
    explicitTitle: 'Campaign Marketing, Publicity & Audience Lead',
    plainAccountability:
      'Translates picture lock and creative positioning into trailers, press kits, and embassy/festival calendars without breaking embargoes.',
  },
  Ticketing: {
    explicitTitle: 'Box-Office, Ticketing & Settlement Systems Provider',
    plainAccountability:
      'Reconciles gross ticket counts, surcharges, tax withholding, and show-night payout statements across promoters and producers.',
  },
  Merchandise: {
    explicitTitle: 'Merchandise & Consumer Licensing Partner',
    plainAccountability:
      'Approves artwork proofs, talent likeness clearances, manufacturing lead times, and touring booth royalty splits.',
  },
  Archive: {
    explicitTitle: 'Archive, Restoration & Preservation Specialist',
    plainAccountability:
      'Vaults clean master stems, project files, paperwork chains, and camera-negative provenance after initial release.',
  },
  Regulator: {
    explicitTitle: 'Film Commission, Permit Authority & Statutory Regulator',
    plainAccountability:
      'Oversees public filming permits, age ratings, tax-incentive audit compliance, and public safety ordinances.',
  },
  Union: {
    explicitTitle: 'Guild, Union & Workforce Standards Representative',
    plainAccountability:
      'Monitors minimum scale rates, turnaround rest hours, fringe remittances, and crew jurisdiction agreements.',
  },
};

export function clarifyRoleCategory(row: StakeholderRow): CategoryClarification {
  const override = CATEGORY_OVERRIDES[row.Stakeholder_category];
  if (override) {
    return {
      category: row.Stakeholder_category,
      isShorthandCategory: true,
      explicitTitle: override.explicitTitle,
      categoryBadge: `Category shorthand: ${row.Stakeholder_category}`,
      plainAccountability: override.plainAccountability,
    };
  }
  const roleDesc = row.Stakeholder_role_type.includes('—')
    ? row.Stakeholder_role_type.split('—').slice(1).join('—').trim()
    : row.Stakeholder_category;

  const isCircular = /^Performs the .+ function in .+\.?$/i.test(row.Primary_accountability.trim());

  return {
    category: row.Stakeholder_category,
    isShorthandCategory: false,
    explicitTitle: `${row.Stakeholder_category} (${roleDesc})`,
    categoryBadge: `Role archetype: ${row.Stakeholder_category}`,
    plainAccountability: isCircular
      ? `Owns ${roleDesc.toLowerCase()} handoffs in ${row.Sector}, coordinating ${row.Key_dependencies.toLowerCase()} during ${row.Value_chain_stage.toLowerCase()}.`
      : row.Primary_accountability,
  };
}

export interface SectorApplicabilityResult {
  state: ApplicabilityState;
  label: string;
  rationale: string;
}

export function assessSectorRoleApplicability(row: StakeholderRow): SectorApplicabilityResult {
  const sec = row.Sector.toLowerCase();
  const cat = row.Stakeholder_category;
  const stage = row.Value_chain_stage;

  // Podcasting specific conditions (e.g. Location manager ENT-08-21)
  if (sec === 'podcasting') {
    if (cat === 'Location manager') {
      return {
        state: 'conditional',
        label: 'Conditional (format-dependent)',
        rationale:
          'Applies to field-reported, investigative on-site, or live venue-taped podcasts needing site permits and acoustics checks. Desk or single-studio interview podcasts typically operate without external location permitting.',
      };
    }
    if (cat === 'Exhibitor' || stage === 'Exhibition') {
      return {
        state: 'conditional',
        label: 'Conditional (live shows)',
        rationale:
          'Applies when shows mount live theatre tours or festival tapings; feed-only audio episodes publish directly to hosting platforms.',
      };
    }
    if (cat === 'Production designer') {
      return {
        state: 'conditional',
        label: 'Conditional (video podcasts)',
        rationale:
          'Relevant for camera-first video podcasts building recurring set backdrops; audio-only series rarely appoint set designers.',
      };
    }
  }

  // Live performing arts vs VFX/post
  if (
    (sec.includes('comedy') || sec.includes('dance') || sec.includes('theatre')) &&
    (cat === 'Editor' || stage === 'Post-production')
  ) {
    return {
      state: 'conditional',
      label: 'Conditional (recorded specials)',
      rationale:
        'Applies when capturing live runs for taped specials, archival reels, or promotional cuts; nightly unrecorded performances do not enter picture post-production.',
    };
  }

  // Publishing / Comics physical media vs Location/Stunt/Equipment
  if (sec.includes('books') || sec.includes('comics')) {
    if (cat === 'Location manager' || cat === 'Production designer') {
      return {
        state: 'inapplicable',
        label: 'Not typically applicable',
        rationale:
          'Print and digital illustration pipelines rarely hire location managers or physical production designers unless adapting into live launch events or filmed trailers.',
      };
    }
    if (cat === 'Equipment' && stage === 'Infrastructure') {
      return {
        state: 'conditional',
        label: 'Conditional (studio/print press)',
        rationale:
          'Maps onto print manufacturing vendors or audiobook recording booths rather than on-location camera/grip rental trucks.',
      };
    }
  }

  // Video games / Esports vs Location manager / Exhibitor
  if (sec === 'video games' && cat === 'Location manager') {
    return {
      state: 'conditional',
      label: 'Conditional (mo-cap / showcase)',
      rationale:
        'Applies to optical motion-capture stages, audio foley shoots, or live convention showcase builds rather than remote software sprints.',
    };
  }

  // Standard core workflow roles vs unvalidated stages
  if (
    stage === 'Creation' ||
    stage === 'Production' ||
    stage === 'Finance' ||
    stage === 'Distribution' ||
    stage === 'Audience and marketing' ||
    stage === 'Rights and finance'
  ) {
    return {
      state: 'applicable',
      label: 'Applicable across format',
      rationale: `${row.Stakeholder_category} functions routinely occur within ${row.Sector} ${stage.toLowerCase()} workflows (baseline hypothesis awaiting regional crew interviews).`,
    };
  }

  return {
    state: 'unknown',
    label: 'Unknown — needs sector check',
    rationale: `Baseline taxonomy places ${row.Stakeholder_category} under ${stage} in ${row.Sector}; local crew confirmation is needed to establish how often this role operates independently.`,
  };
}

export function summarizeSectorApplicability(
  sectorRows: StakeholderRow[]
): Record<ApplicabilityState, number> {
  const counts: Record<ApplicabilityState, number> = {
    applicable: 0,
    conditional: 0,
    unknown: 0,
    inapplicable: 0,
  };
  for (const r of sectorRows) {
    counts[assessSectorRoleApplicability(r).state] += 1;
  }
  return counts;
}

export interface StructuredDependencyEdge {
  id: string;
  token: string;
  sender: string;
  receiver: string;
  deliverable: string;
  timing: string;
  applicabilityCondition: string;
  status: 'Working hypothesis';
  targetRow: StakeholderRow | null;
}

export function buildStructuredDependencies(
  row: StakeholderRow,
  sectorPeers: StakeholderRow[],
  resolveCategory: (tok: string) => string | undefined
): StructuredDependencyEdge[] {
  const tokens = row.Key_dependencies
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);

  const stageTiming =
    row.Value_chain_stage === 'Creation' || row.Value_chain_stage === 'Development'
      ? 'Prep & option lock before drafting/greenlight'
      : row.Value_chain_stage === 'Production'
      ? 'Weekly call-sheet / turnover window during active shoot or recording'
      : row.Value_chain_stage === 'Post-production' || row.Value_chain_stage === 'Localization and access'
      ? 'Within 48h of block wrap / picture lock'
      : 'Prior to release / show-night settlement cutoff';

  const app = assessSectorRoleApplicability(row);

  return tokens.map((token, idx) => {
    const mappedCat = resolveCategory(token);
    const targetRow = mappedCat
      ? sectorPeers.find((r) => r.Stakeholder_category === mappedCat) ?? null
      : null;

    return {
      id: `${row.Stakeholder_ID}-dep-${idx}`,
      token,
      sender: row.Stakeholder_category,
      receiver: targetRow ? targetRow.Stakeholder_category : token,
      deliverable: row.Coordination_opportunity.replace(/\.$/, ''),
      timing: stageTiming,
      applicabilityCondition:
        app.state === 'conditional'
          ? app.rationale
          : `Candidate dependency whenever ${row.Stakeholder_category.toLowerCase()} coordinates ${token.toLowerCase()} in ${row.Sector}.`,
      status: 'Working hypothesis',
      targetRow,
    };
  });
}

export function getStageCellAccessibleName(
  sector: string,
  stage: string,
  roleCount: number,
  sampleRowsInCell: StakeholderRow[]
): string {
  const states = sampleRowsInCell.map((r) => assessSectorRoleApplicability(r).state);
  const dominant = states.includes('applicable')
    ? 'applicable'
    : states.includes('conditional')
    ? 'conditional'
    : states.includes('unknown')
    ? 'unknown'
    : 'inapplicable';
  const countWord = roleCount === 1 ? '1 role archetype' : `${roleCount} role archetypes`;
  return `${sector}, ${stage}, ${countWord}, ${dominant} applicability in shared taxonomy`;
}
