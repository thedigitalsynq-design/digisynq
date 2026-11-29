import type { StakeholderRow } from '../types';

export interface ResolvedDependency {
  label: string;
  targetRow: StakeholderRow | null;
}

export const DEPENDENCY_TOKEN_TO_CATEGORY: Record<string, string> = {
  'accessibility teams': 'Localization',
  accountants: 'Accountant',
  advertisers: 'Marketing',
  agents: 'Talent agent',
  'all departments': 'Department head or crew lead',
  applicants: 'Producer',
  archives: 'Archive',
  artists: 'Performer',
  audiences: 'Audience researcher',
  bookers: 'Exhibitor',
  'business managers': 'Accountant',
  'collecting societies': 'Business affairs',
  commissioners: 'Commissioning editor',
  composers: 'Composer',
  construction: 'Production designer',
  consumers: 'Ticketing',
  creators: 'Original concept or IP originator',
  crew: 'Freelance specialist or craft technician',
  crews: 'Freelance specialist or craft technician',
  'department heads': 'Department head or crew lead',
  departments: 'Department head or crew lead',
  director: 'Director',
  directors: 'Director',
  distribution: 'Distributor',
  distributors: 'Distributor',
  editors: 'Editor',
  'education and community groups': 'Educator',
  employers: 'Producer',
  exhibitors: 'Exhibitor',
  facilities: 'Studio',
  'fan groups': 'Audience researcher',
  finance: 'Financier',
  'finance teams': 'Accountant',
  financiers: 'Financier',
  funders: 'Public funder',
  'industry bodies': 'Union',
  labels: 'Distributor',
  legal: 'Entertainment lawyer or contract counsel',
  'legal/compliance': 'Entertainment lawyer or contract counsel',
  'local authorities': 'Location manager',
  'local marketers': 'Marketing',
  'local partners': 'Distributor',
  localization: 'Localization',
  'location/venue': 'Location manager',
  managers: 'Talent manager or career representative',
  manufacturers: 'Merchandise',
  marketers: 'Marketing',
  media: 'Journalist',
  neighbors: 'Location manager',
  participants: 'Performer',
  payroll: 'Accountant',
  performers: 'Performer',
  'platform teams': 'Platform',
  platforms: 'Platform',
  policymakers: 'Regulator',
  producer: 'Producer',
  producers: 'Producer',
  'production management': 'Line producer',
  'production managers': 'Line producer',
  promoters: 'Exhibitor',
  props: 'Production designer',
  publicists: 'Marketing',
  publishers: 'Distributor',
  regulators: 'Regulator',
  researchers: 'Researcher',
  retailers: 'Merchandise',
  'rights counsel': 'Entertainment lawyer or contract counsel',
  'rights holders': 'Business affairs',
  'rights societies': 'Business affairs',
  'rights teams': 'Business affairs',
  schools: 'Educator',
  societies: 'Business affairs',
  sound: 'Sound',
  studios: 'Studio',
  'subject communities': 'Researcher',
  suppliers: 'Equipment',
  talent: 'Performer',
  'tax authorities': 'Regulator',
  'technical teams': 'Freelance specialist or craft technician',
  ticketing: 'Ticketing',
  'training bodies': 'Educator',
  transport: 'Equipment',
  unions: 'Union',
  vendors: 'Equipment',
  'venue/technical': 'Location manager',
  venues: 'Exhibitor',
  vfx: 'Editor',
  workers: 'Freelance specialist or craft technician',
  writers: 'Writer',
};

export const SECTOR_CONNECTIONS: Record<string, { related: string[]; bridgeNote: string }> = {
  'Feature film': {
    related: ['Independent and short film', 'VFX and post-production', 'Streaming and video on demand', 'Festivals and awards', 'Recorded music'],
    bridgeNote: 'Shares unions, sound/VFX facilities, music sync licensing, festival premieres, and theatrical-to-streaming release windows.',
  },
  'Independent and short film': {
    related: ['Feature film', 'Festivals and awards', 'Animation', 'Streaming and video on demand'],
    bridgeNote: 'Shares rising writers/directors, festival buyers, public grants, and finishing facilities.',
  },
  'Scripted television': {
    related: ['Streaming and video on demand', 'Feature film', 'VFX and post-production', 'Books and publishing'],
    bridgeNote: 'Shares showrunners, writers rooms, book-to-series IP options, post pipelines, and global platform commissions.',
  },
  'Unscripted and factual television': {
    related: ['Streaming and video on demand', 'Podcasting', 'Radio and audio broadcasting', 'Festivals and awards'],
    bridgeNote: 'Shares documentary researchers, true-story formats, podcast-to-docuseries adaptations, and compliance clearances.',
  },
  'Streaming and video on demand': {
    related: ['Feature film', 'Scripted television', 'Animation', 'VFX and post-production', 'Recorded music'],
    bridgeNote: 'Bundles series, films, animation, comedy specials, and soundtrack metadata on shared global release calendars.',
  },
  'Recorded music': {
    related: ['Live music and touring', 'Feature film', 'Streaming and video on demand', 'Advertising and branded entertainment'],
    bridgeNote: 'Feeds film/TV sync cues, touring catalogs, brand partnerships, and shared PRO/master royalty ledgers.',
  },
  'Live music and touring': {
    related: ['Recorded music', 'Festivals and awards', 'Theatre and musical theatre', 'Sports entertainment and sports media'],
    bridgeNote: 'Shares ticketing infrastructure, touring crews, venue booking calendars, sound/lighting vendors, and merchandise partners.',
  },
  Podcasting: {
    related: ['Radio and audio broadcasting', 'Books and publishing', 'Unscripted and factual television', 'Comedy and stand-up'],
    bridgeNote: 'Shares audio craft talent, investigative research IP moving into TV/books, live show tours, and host-read brand deals.',
  },
  'Radio and audio broadcasting': {
    related: ['Podcasting', 'Recorded music', 'Sports entertainment and sports media', 'Comedy and stand-up'],
    bridgeNote: 'Shares music performance rights, broadcast talent, live event promotion, and syndication audiences.',
  },
  'Theatre and musical theatre': {
    related: ['Live music and touring', 'Dance and circus', 'Festivals and awards', 'Books and publishing'],
    bridgeNote: 'Shares cast/composer licensing, touring houses, ticketing systems, and page-to-stage story adaptations.',
  },
  'Comedy and stand-up': {
    related: ['Live music and touring', 'Podcasting', 'Streaming and video on demand', 'Festivals and awards'],
    bridgeNote: 'Connects club touring rooms, festival showcases, creator podcasts, and taped streaming specials.',
  },
  'Dance and circus': {
    related: ['Theatre and musical theatre', 'Live music and touring', 'Festivals and awards', 'Theme parks and location-based entertainment'],
    bridgeNote: 'Shares international touring logistics, specialized rigging/safety insurers, venues, and live cultural programming.',
  },
  'Festivals and awards': {
    related: ['Independent and short film', 'Feature film', 'Live music and touring', 'Comedy and stand-up'],
    bridgeNote: 'Acts as the central marketplace uniting premieres, press, buyers, cultural funders, and live audiences.',
  },
  'Video games': {
    related: ['Esports', 'Animation', 'VR, AR and immersive entertainment', 'Recorded music'],
    bridgeNote: 'Shares motion capture, real-time animation engines, interactive composers, voice actors, and competitive leagues.',
  },
  Esports: {
    related: ['Video games', 'Sports entertainment and sports media', 'Streaming and video on demand', 'Creator economy and influencer media'],
    bridgeNote: 'Connects game publishers, arena broadcasters, team sponsors, and live streamer watch-parties.',
  },
  Animation: {
    related: ['Feature film', 'Video games', 'Comics, manga and graphic novels', 'Streaming and video on demand'],
    bridgeNote: 'Shares visual artists, voice performers, long multi-studio localization pipelines, and cross-media IP licensing.',
  },
  'VFX and post-production': {
    related: ['Feature film', 'Scripted television', 'Animation', 'Advertising and branded entertainment'],
    bridgeNote: 'Serves camera-to-screen finishing across theatrical, series, animation, and high-end brand films simultaneously.',
  },
  'Creator economy and influencer media': {
    related: ['Advertising and branded entertainment', 'Podcasting', 'Comedy and stand-up', 'Esports'],
    bridgeNote: 'Bridges grassroots fan communities, agile brand sponsorships, audio shows, and live crossover tours.',
  },
  'Books and publishing': {
    related: ['Scripted television', 'Comics, manga and graphic novels', 'Podcasting', 'Theatre and musical theatre'],
    bridgeNote: 'Supplies foundational story IP for optioning into series, features, audio dramas, and stage musicals.',
  },
  'Comics, manga and graphic novels': {
    related: ['Books and publishing', 'Animation', 'Video games', 'Festivals and awards'],
    bridgeNote: 'Adapts visual universes across animation, games, merchandise, and global convention circuits.',
  },
  'Advertising and branded entertainment': {
    related: ['Creator economy and influencer media', 'VFX and post-production', 'Recorded music', 'Sports entertainment and sports media'],
    bridgeNote: 'Co-finances commercial shoots, sync placements, live event activations, and creator-led brand storytelling.',
  },
  'Sports entertainment and sports media': {
    related: ['Live music and touring', 'Esports', 'Streaming and video on demand', 'Advertising and branded entertainment'],
    bridgeNote: 'Shares arena operations, live broadcast crews, ticketing partners, and global sponsorship rights.',
  },
  'Theme parks and location-based entertainment': {
    related: ['VR, AR and immersive entertainment', 'Dance and circus', 'Feature film', 'Video games'],
    bridgeNote: 'Translates film, game, and theatrical IP into tactile spatial attractions, live stunt casts, and safety operations.',
  },
  'VR, AR and immersive entertainment': {
    related: ['Video games', 'Theme parks and location-based entertainment', 'Festivals and awards', 'Theatre and musical theatre'],
    bridgeNote: 'Blends interactive engine craft, spatial sound, live performers, and curated gallery/festival installations.',
  },
  'Home video and physical media': {
    related: ['Feature film', 'Independent and short film', 'Recorded music', 'Books and publishing'],
    bridgeNote: 'Preserves collector restorations, director commentaries, soundtrack booklets, and specialty retail editions.',
  },
};

export function stripSectorContext(text: string): string {
  const marker = ' Sector context: ';
  const idx = text.indexOf(marker);
  return idx >= 0 ? text.slice(0, idx) : text;
}

export function resolveDependenciesForRow(
  row: StakeholderRow,
  sectorRows: StakeholderRow[]
): ResolvedDependency[] {
  const byCategory = new Map<string, StakeholderRow>();
  for (const r of sectorRows) {
    byCategory.set(r.Stakeholder_category, r);
  }

  return row.Key_dependencies.split(',')
    .map((raw) => raw.trim())
    .filter(Boolean)
    .map((label) => {
      const cat = DEPENDENCY_TOKEN_TO_CATEGORY[label.toLowerCase()];
      const targetRow = cat && cat !== row.Stakeholder_category ? byCategory.get(cat) ?? null : null;
      return { label, targetRow };
    });
}

export function findIncomingDependenciesForRow(
  row: StakeholderRow,
  sectorRows: StakeholderRow[]
): StakeholderRow[] {
  return sectorRows.filter((candidate) => {
    if (candidate.Stakeholder_ID === row.Stakeholder_ID) return false;
    return candidate.Key_dependencies.split(',')
      .map((t) => DEPENDENCY_TOKEN_TO_CATEGORY[t.trim().toLowerCase()])
      .some((resolvedCat) => resolvedCat === row.Stakeholder_category);
  });
}
