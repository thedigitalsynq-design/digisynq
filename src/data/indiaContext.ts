export const INDIAN_LANGUAGES = [
  { id: 'kn', label: 'Kannada', regionNote: 'Karnataka, border circuits, festival & diaspora releases' },
  { id: 'te', label: 'Telugu', regionNote: 'Andhra Pradesh, Telangana & dubbed national releases' },
  { id: 'ta', label: 'Tamil', regionNote: 'Tamil Nadu, Puducherry & overseas exhibition' },
  { id: 'ml', label: 'Malayalam', regionNote: 'Kerala, GCC circuits & digital streaming' },
  { id: 'hi', label: 'Hindi', regionNote: 'Mumbai production hubs, Hindi circuits & national OTT' },
  { id: 'mr', label: 'Marathi', regionNote: 'Maharashtra theatre, independent film & digital' },
  { id: 'bn', label: 'Bengali', regionNote: 'West Bengal, eastern markets & music/literary publishing' },
  { id: 'pa', label: 'Punjabi', regionNote: 'Punjab, Chandigarh & touring circuits' },
  { id: 'gu', label: 'Gujarati', regionNote: 'Gujarat film & urban stage touring' },
  { id: 'or', label: 'Odia', regionNote: 'Odisha film, stage & regional music' },
  { id: 'as', label: 'Assamese', regionNote: 'Assam independent cinema & mobile theatre touring' },
  { id: 'bho', label: 'Bhojpuri', regionNote: 'Bihar, eastern UP & regional music/video' },
  { id: 'ne-ind', label: 'Northeast India & smaller language communities', regionNote: 'Festival, community auditorium & independent digital release' },
  { id: 'multi', label: 'Multiple languages (Multilingual / Dubbed / Subtitled)', regionNote: 'Parallel voice, caption & cut version tracking' },
  { id: 'other', label: 'Another language', regionNote: 'Open language context — list is never exhaustive' },
  { id: 'unknown', label: 'Not yet known', regionNote: 'Early development before release languages lock' },
] as const;

export const INDIAN_REGIONS = [
  'Bengaluru / Karnataka',
  'Hyderabad / Telangana & Andhra Pradesh',
  'Chennai / Tamil Nadu & Puducherry',
  'Kochi / Thiruvananthapuram / Kerala',
  'Mumbai / Pune / Maharashtra',
  'Kolkata / Eastern India & Odisha',
  'North India (Delhi-NCR, Punjab, UP, Bihar, Rajasthan)',
  'West India (Ahmedabad / Gujarat / Goa)',
  'Northeast India (Guwahati, Imphal, Shillong, Kohima, Aizawl)',
  'Multi-state / Traveling production or tour',
  'Diaspora / International festival circuit',
  'Not tied to one region',
] as const;

export const PRODUCTION_SCALES = [
  'Micro / Indie unit (under ₹50,00,000 illustrative range)',
  'Mid-scale regional theatrical / album / tour (₹50,00,000 – ₹10,00,00,000)',
  'Large studio / multi-language release',
  'Publicly funded / grant / festival showcase',
  'Single live show or independent tour leg',
  'Scope / budget band confidential or not yet finalized',
] as const;

export const RELEASE_CHANNELS = [
  'Single-screen & regional multiplex exhibition',
  'Film society / festival / community hall',
  'Streaming / OTT (SVOD / AVOD / TVOD)',
  'YouTube / creator digital channel',
  'Television broadcast',
  'Audio streaming / Radio / Concert venue',
  'Multi-window hybrid launch',
] as const;

export interface VerifiedIndianReference {
  id: string;
  topic: string;
  sourceTitle: string;
  authority: string;
  dateChecked: string;
  scopeSummary: string;
  caution: string;
}

export const INDIAN_STATUTORY_REFERENCES: VerifiedIndianReference[] = [
  {
    id: 'mib-access-2024',
    topic: 'Theatrical Captioning & Audio Description',
    sourceTitle:
      'Guidelines for Accessibility Standards in the Public Exhibition of Feature Films in Cinema Theatres for Persons with Hearing and Visual Impairment',
    authority: 'Ministry of Information & Broadcasting (MIB), Govt. of India & CBFC (under RPWD Act, 2016)',
    dateChecked: 'Issued March 15, 2024; E-Cinepramaan accessibility module operationalized September 15, 2024 (checked Nov 2026)',
    scopeSummary:
      'Applies to CBFC-certified feature films (>=72 min) exhibited commercially in cinema theatres, covering Closed/Open Captioning (CC/OC) and Audio Description (AD).',
    caution:
      'Governs feature certification and public cinema accessibility readiness—does NOT set standard freelancer subtitling fees or mandatory overtime turnaround rates (those remain contractual).',
  },
  {
    id: 'copyright-2012',
    topic: 'Author & Composer Royalties / Assignment Rules',
    sourceTitle: 'Copyright Act, 1957 (Sections 18 & 19 as amended by Copyright (Amendment) Act, 2012)',
    authority: 'Government of India / Copyright Office & registered Copyright Societies',
    dateChecked: 'Enacted 2012; checked against statutory provisions Nov 2026',
    scopeSummary:
      'Protects authors of literary and musical works (lyricists and composers) with an unassignable equal-share right to royalties outside communication along with a cinematograph film in a cinema hall, assignable only to heirs or registered copyright societies, and requires explicit medium and royalty terms (Section 19).',
    caution:
      'Statutory principles apply to covered works—DIGISYNQ promotional reel and dubbing templates do not constitute legal advice; qualified IP counsel must review signed deeds.',
  },
  {
    id: 'cbfc-2023',
    topic: 'Film Certification Versions & Anti-Camcording Rules',
    sourceTitle: 'Cinematograph (Amendment) Act, 2023 & Cinematograph (Certification) Rules, 2024',
    authority: 'Central Board of Film Certification (CBFC), India',
    dateChecked: 'Enacted August 2023 / Rules 2024; checked Nov 2026',
    scopeSummary:
      'Subdivides advisory UA endorsements into age markers (UA 7+, UA 13+, UA 16+), removes 10-year certificate expiry, and penalizes unauthorized camcording or exhibition of uncertified infringing prints.',
    caution:
      'Late cut edits touching certified prints require version custody tracking ahead of exhibition; DIGISYNQ manifests track workflow metadata only and are not official CBFC filings.',
  },
];
