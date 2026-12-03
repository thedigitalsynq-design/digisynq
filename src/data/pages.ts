import type { PageId } from '../types.ts';

export interface PageMeta {
  id: PageId;
  num: string;
  label: string;
  shortLabel: string;
  title: string;
  subtitle: string;
}

export const PAGES: PageMeta[] = [
  {
    id: 'overview',
    num: '01',
    label: 'Release Decision',
    shortLabel: 'Overview',
    title: 'See the same handoff from another seat.',
    subtitle:
      'Entertainment Handoff Stewardship: when a feature cut changes on Thursday night, trace who owns the next decision, what counts as accepted delivery, and what happens to pay, credit, or audience captions before Friday doors open.',
  },
  {
    id: 'diagnosis',
    num: '02',
    label: 'Why It Stalled',
    shortLabel: 'Diagnose',
    title: 'Work out why it stalled.',
    subtitle:
      'Separate visible symptoms from testable operational causes across film releases, daily-wage shifts, music promos, multi-language dubs, live tour settlements, and accessible shows—without guessing or blame.',
  },
  {
    id: 'atlas',
    num: '03',
    label: 'People & Roles',
    shortLabel: 'Roles',
    title: 'Find the people on both sides.',
    subtitle:
      'Enter by problem, 13 ecosystem constituencies, Indian language context, release scale, or the 25-sector × 45-role baseline taxonomy. Trace conditional dependencies and propose missing local roles honestly.',
  },
  {
    id: 'tools',
    num: '04',
    label: 'Working Desk',
    shortLabel: 'Desk',
    title: 'Prepare the document you need.',
    subtitle:
      'Draft editable deal sheets, localizer scope queries, private worker payment notes, venue settlement sheets, or plain-language access reports with before-share redaction and Indian INR (₹) modeling.',
  },
  {
    id: 'protocol',
    num: '05',
    label: 'Process & Limits',
    shortLabel: 'Process',
    title: 'See who decides and who can challenge.',
    subtitle:
      'Follow one clear 6-stage stewardship sequence, temporary Working Circles, unverified-by-default safeguard checks, contextual specialist shortlisting, and two-way correction rights.',
  },
  {
    id: 'charter',
    num: '06',
    label: 'Proof & Pilots',
    shortLabel: 'Charter',
    title: 'Judge the proof and scope a pilot.',
    subtitle:
      'Inspect all 13 stakeholder constituencies against honest coverage gaps, review Indian statutory context, enforce aggregate and editorial boundaries, and scope a time-limited 90-day pilot.',
  },
];
