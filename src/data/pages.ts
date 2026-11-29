import type { PageId } from '../types';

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
    title: 'Entertainment Ecosystem Stewardship',
    subtitle: 'From writers’ room and soundstage to final mix and silver screen — protecting vision, schedule, and cash at every handoff in between.',
  },
  {
    id: 'diagnosis',
    num: '02',
    label: 'Set & Deal Realities',
    shortLabel: 'Stories',
    title: 'How Projects Lose Value — & How Teams Prevent It',
    subtitle: 'Follow the reel where handoffs slip and budgets bleed — and lock soft guardrails that give bold makers the headroom they need.',
  },
  {
    id: 'atlas',
    num: '03',
    label: 'Industry Map',
    shortLabel: 'Industry',
    title: 'Across 25 Entertainment Worlds & 45 Roles',
    subtitle: 'Trace twenty-five entertainment worlds from concept to premiere — mapping how forty-five specialized crafts connect across every frontier.',
  },
  {
    id: 'tools',
    num: '04',
    label: 'Producer Desk',
    shortLabel: 'Desk',
    title: 'Case Studies, Budget Protection & Deal Sheets',
    subtitle: 'Walk through live turnarounds, weigh value kept beside real gain — and lock clean handoff sheets before an ounce of craft goes down the drain.',
  },
  {
    id: 'protocol',
    num: '05',
    label: 'How We Work',
    shortLabel: 'Process',
    title: 'From First Conversation to Clean Wrap',
    subtitle: 'Stand in the wings behind every seat from first table read to final frame — aligning soft agreements and Plans A–F without a single spark of blame.',
  },
  {
    id: 'charter',
    num: '06',
    label: 'Trust & Pilots',
    shortLabel: 'Trust',
    title: 'Trust Standards, Fair Funding & Pilot Roadmap',
    subtitle: 'Keep sets confidential, claim only what live crews test and see — and prove in ninety days how smooth one aligned release can be.',
  },
];
