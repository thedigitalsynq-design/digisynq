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
    label: 'The Idea',
    shortLabel: 'Overview',
    title: 'Neutral Handoff Coordination for Entertainment',
    subtitle:
      'Find where deliverables, approvals, payments, and credits stall between independent teams—and agree on a clearer written handoff without giving up creative or budget authority.',
  },
  {
    id: 'diagnosis',
    num: '02',
    label: 'Set & Deal Realities',
    shortLabel: 'Stories',
    title: 'Diagnosing Breakdowns Across Productions',
    subtitle:
      'Separate visible bottlenecks from upstream causes across crew, post houses, rights teams, and producers using testable hypotheses and no-burden checks.',
  },
  {
    id: 'atlas',
    num: '03',
    label: 'Industry Map',
    shortLabel: 'Industry',
    title: '25 Entertainment Sectors & 45 Role Archetypes',
    subtitle:
      'Start with your sector and workflow problem, inspect shared taxonomy hypotheses honestly, and export any role context into a working handoff deal sheet.',
  },
  {
    id: 'tools',
    num: '04',
    label: 'Producer Desk',
    shortLabel: 'Desk',
    title: 'Pilot Brief, Field Notes, Budget Ledger & Deal Sheets',
    subtitle:
      'Prepare a stalled-handoff pilot brief, record browser-local field notes, test sensitivity models in USD or INR, and draft editable handoff agreements.',
  },
  {
    id: 'protocol',
    num: '05',
    label: 'How We Work',
    shortLabel: 'Process',
    title: 'Operating Protocol & Contingency Rules',
    subtitle:
      'See who decides, approves, pays, and declines across an eight-step temporary Working Circle, safeguard gates, partner matching, and A–F fallbacks.',
  },
  {
    id: 'charter',
    num: '06',
    label: 'Trust & Pilots',
    shortLabel: 'Trust',
    title: 'Evidence Standards, Terms & 90-Day Pilot',
    subtitle:
      'Compare the five evidence tiers against currently published proof, inspect conflict and privacy rules, and scope a time-limited handoff pilot.',
  },
];
