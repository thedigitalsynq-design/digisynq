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
    subtitle: 'From first pitch and writers’ room to final mix, live stage, and audience release — protecting creative and financial value where teams meet.',
  },
  {
    id: 'diagnosis',
    num: '02',
    label: 'Set & Deal Realities',
    shortLabel: 'Stories',
    title: 'How Projects Lose Value — & How Teams Prevent It',
    subtitle: 'Real-world production stories, content lifecycles, audience dynamics, and the practical guardrails that protect creative freedom.',
  },
  {
    id: 'atlas',
    num: '03',
    label: 'Industry Map',
    shortLabel: 'Industry',
    title: 'Across 25 Entertainment Worlds & 45 Roles',
    subtitle: 'Explore how creators, producers, crew, rights teams, venues, and platforms depend on one another across every stage of making and releasing work.',
  },
  {
    id: 'tools',
    num: '04',
    label: 'Producer Desk',
    shortLabel: 'Desk',
    title: 'Case Studies, Budget Protection & Deal Sheets',
    subtitle: 'Walk through live production turnarounds, compare before-and-after project budgets, and draft plain-language handoff agreements.',
  },
  {
    id: 'protocol',
    num: '05',
    label: 'How We Work',
    shortLabel: 'Process',
    title: 'From First Conversation to Clean Wrap',
    subtitle: 'A clear, temporary collaboration cycle that seats the right decision-makers, builds lasting crew and producer habits, and steps away cleanly.',
  },
  {
    id: 'charter',
    num: '06',
    label: 'Trust & Pilots',
    shortLabel: 'Trust',
    title: 'Trust Standards, Fair Funding & Pilot Roadmap',
    subtitle: 'How we keep stories confidential, grade field evidence honestly, avoid conflicts of interest, and launch a 90-day industry pilot.',
  },
];
