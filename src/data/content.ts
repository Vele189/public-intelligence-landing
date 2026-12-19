// Every figure on the page lives here, with where it comes from.
// Rule: do not add a number without a `source`.

export const site = {
  name: "Public Intelligence",
  tagline: "Every number traces back to its source.",
  description:
    "Ask a question about South Africa and get evidence you can check. Public Intelligence connects scattered public data into one open, verified information layer, starting in Cape Town.",
  github: "https://github.com/ContinuityStudio/Public-Intelligence",
  methods: "https://github.com/ContinuityStudio/Public-Intelligence/tree/main/docs",
  plan: "https://github.com/ContinuityStudio/Public-Intelligence/blob/main/docs/architecture/00-system-architecture.md",
  roadmap: "https://github.com/ContinuityStudio/Public-Intelligence/issues/39",
};

export const sources = {
  profile: {
    label: "City of Cape Town service requests, profiled 6 Dec 2026",
    href: "https://github.com/ContinuityStudio/Public-Intelligence/blob/main/docs/research/cct-service-requests-profile.md",
  },
  question: {
    label: "domains/infrastructure/question.yaml",
    href: "https://github.com/ContinuityStudio/Public-Intelligence/blob/main/domains/infrastructure/question.yaml",
  },
  readme: {
    label: "Public Intelligence README",
    href: "https://github.com/ContinuityStudio/Public-Intelligence#readme",
  },
  agMfma2324: { label: "Auditor-General, MFMA Report 2023–24" },
  agMfma2425: { label: "Auditor-General, MFMA Report 2024–25" },
};

// Page 3: the problem, in the public record's own words.
export const problemStats = [
  {
    value: "30%",
    label: "Good record-keeping",
    text: "Only 74 of 247 municipalities were rated good for record-keeping.",
    source: sources.agMfma2324.label,
  },
  {
    value: "44%",
    label: "Effective IT governance",
    text: "Only 113 of 257 municipalities had effective IT governance processes.",
    source: sources.agMfma2425.label,
  },
];

// Page 5: the product. An illustration of a result page, not real findings.
export const demo = {
  query: "Is water in Khayelitsha getting worse?",
  resolved: [
    { k: "Place", v: "Khayelitsha → wards → City of Cape Town" },
    { k: "Topic", v: "Water and sanitation" },
    { k: "Time", v: "Last 12 months" },
  ],
  lenses: ["Citizen", "Journalist", "Councillor", "Researcher"],
  claims: [
    { status: "Reported", text: "Water fault reports per 1,000 residents, by ward, month by month", note: "Measures reported faults, not outages" },
    { status: "Estimated", text: "Each ward against its own expected range", note: "Method page linked" },
    { status: "Known", text: "2026 ward boundaries and who is responsible for water services", note: "City of Cape Town open data" },
    { status: "Missing", text: "Planned maintenance notices", note: "Not connected yet. Shown as a gap" },
  ],
  candidate: { text: "A municipal notice page found during this search", note: "Found, not yet verified. In review" },
};

export const pillars = [
  { icon: "search", title: "Discover", text: "Enable natural-language exploration of places, public services and institutions. Translate public questions into defined subjects, geographical areas and timeframes." },
  { icon: "graph", title: "Connect", text: "Integrate fragmented public information across datasets, institutions, administrative records, reports and their underlying sources." },
  { icon: "eye", title: "Understand", text: "Provide contextualised analysis through geographical data, statistical trends and evidence-based summaries, preserving the provenance, limitations and uncertainty of each finding." },
];

// Page 9: trust.
export const epistemic = [
  { status: "Known", text: "Directly established through official records or direct measurement." },
  { status: "Estimated", text: "Derived through statistical modelling or calculation, with the methodology documented." },
  { status: "Reported", text: "Documented through complaints, media accounts or community submissions. Reporting does not necessarily establish factual accuracy." },
  { status: "Missing", text: "No sufficiently reliable evidence is currently available. Identified gaps remain visible rather than being filled through inference." },
];

export const verifyLoop = [
  { title: "Identified", text: "A search identifies a potentially relevant information source." },
  { title: "Disclosed", text: "Unverified material is clearly distinguished from established findings and excluded from verified results." },
  { title: "Reviewed", text: "Sources are assessed for authenticity, publisher credibility, licensing, methodology and privacy considerations." },
  { title: "Verified", text: "Approved information is incorporated into the evidence layer and made available for subsequent enquiries." },
];

export const gates = [
  { title: "Data", text: "Source integrity, completeness and provenance." },
  { title: "Method", text: "Transparent methodologies and reproducible calculations." },
  { title: "Value", text: "Public relevance and meaningful informational contribution." },
  { title: "Safety", text: "Privacy protection, responsible disclosure and harm prevention." },
  { title: "Sustainability", text: "Long-term accessibility, maintainability and responsible data stewardship." },
];

export const principles = [
  { title: "Comparability", text: "Administrative areas are assessed against their own expected ranges rather than ranked indiscriminately." },
  { title: "Privacy", text: "No identifiable individual reports or residential addresses. Small population counts are suppressed where necessary." },
  { title: "Transparency", text: "Open documentation under Apache 2.0, with methodologies and source notes publicly accessible." },
];

// Page 11: where we start.
export const stats = [
  {
    value: "118",
    label: "Wards",
    text: "The City of Cape Town's 2026 ward boundaries. Every result is reported per ward.",
    source: "City of Cape Town open data, fetched 6 Dec 2026",
  },
  {
    value: "4.6M",
    label: "Service requests",
    text: "Public records logged with the City since January 2023.",
    source: sources.profile.label,
  },
  {
    value: "17,633",
    label: "Water-related requests",
    text: "Logged in October 2026 alone. All public, none of it easy to read.",
    source: sources.profile.label,
  },
];

export type TopicStatus = "Anchor" | "Next" | "Scoping";
export const seedTopics: { name: string; why: string; status: TopicStatus }[] = [
  { name: "Water and sanitation", why: "Examine geographical differences in water reliability, reported disruptions and municipal response patterns.", status: "Anchor" },
  { name: "Municipal service requests", why: "Investigate the nature, distribution and resolution of service requests across communities.", status: "Next" },
  { name: "Municipal expenditure", why: "Examine the allocation of public funds, expenditure patterns and their relationship to service delivery.", status: "Scoping" },
  { name: "Electricity and energy", why: "Assess the distribution of outages, infrastructure faults and electricity service reliability across administrative areas.", status: "Scoping" },
];

// Page 13: what already runs.
export const steps = [
  { icon: "download", title: "Collect", text: "Retrieve public datasets from municipal portals and mapping services through scheduled data collection processes." },
  { icon: "fingerprint", title: "Identify", text: "Assign each source file a unique SHA-256 fingerprint to establish its identity and integrity. Maintain record-level lineage to the original source material." },
  { icon: "layers", title: "Harmonise", text: "Standardise administrative codes, geographical identifiers and temporal references across datasets. Document every transformation to ensure consistency and reproducibility." },
  { icon: "range", title: "Validate", text: "Monitor structural changes, execute automated data-quality checks and enforce five release criteria before changes enter the evidence layer." },
];

export const built = [
  { k: "Reproducible data pipeline", t: "Raw, staged and harmonised datasets maintained through a documented processing workflow." },
  { k: "Source traceability", t: "Every record retains a reference to its originating source and original file." },
  { k: "Change detection", t: "Automated alerts identify changes to upstream datasets before they compromise downstream analysis." },
  { k: "Automated validation", t: "Tests execute against real municipal data without requiring external network access." },
  { k: "Public development", t: "Technical documentation, development plans and project progress remain publicly accessible." },
];

// Page 15: who it serves. Audience lenses change presentation, never facts.
export const lenses = [
  { photo: "citizen", title: "Residents and communities", text: "Accessible explanations of public issues, local service conditions and available evidence, including identified information gaps and uncertainties." },
  { photo: "journalist", title: "Journalists and media", text: "Traceable sources, documented contradictions, contextualised statistics and transparent methodologies to support evidence-based reporting." },
  { photo: "councillor", title: "Ward councillors and public representatives", text: "Geographical comparisons of service delivery, infrastructure conditions and municipal expenditure, supporting informed oversight and public accountability." },
  { photo: "field-researcher", title: "Researchers and academics", text: "Access to underlying datasets, methodological documentation, source lineage and uncertainty classifications to support independent analysis and reproducibility." },
] as const;

export const contributors = [
  { photo: "library-session", title: "Youth Data Fellows", text: "Develop practical data literacy and research capabilities through supervised engagement with real public-interest questions and datasets." },
  { photo: "server", title: "Contributors and collaborators", text: "Participate in the development of the evidence base through source submissions, data reviews, issue reporting and methodological improvements." },
] as const;

// Page 17: roadmap.
export const phases = [
  { tag: "Done", title: "Foundation", sub: "Core infrastructure established", text: "A structured public-data pipeline with source traceability, documented transformations, automated validation and established release standards." },
  { tag: "Now", title: "Cape Town", sub: "Initial geographical coverage", text: "Establish an interconnected evidence base across water, municipal services and related public-interest areas. Develop and validate the initial research framework." },
  { tag: "Next", title: "Cross-sector integration", sub: "Expanded thematic coverage", text: "Extend the evidence infrastructure across additional public sectors, connecting datasets, institutions and geographical relationships through documented methodologies and human-reviewed analysis." },
  { tag: "Later", title: "National expansion", sub: "Broader geographical coverage", text: "Extend the established framework to additional municipalities and provinces, maintaining consistent data standards, source traceability and evidence classifications." },
];

export const laterTopics = [
  "Housing and affordability",
  "Healthcare access",
  "Food security",
  "Environmental conditions",
  "Education",
  "Employment and opportunity",
  "Skills and economic participation",
  "Spatial inequality",
];

// Page 19: what funding builds.
export const fund = [
  { n: "01", title: "Public evidence infrastructure", text: "Develop and maintain the data connectors, geographical reference systems and knowledge infrastructure required to establish the initial Cape Town evidence base." },
  { n: "02", title: "Public intelligence and research access", text: "Develop accessible research interfaces that translate public questions into structured enquiries, supported by traceable sources, contextual analysis and transparent evidence classifications." },
  { n: "03", title: "Community-based verification", text: "Establish a structured review process through which community members and independent reviewers can identify discrepancies, assess sources and contribute to the verification of public information." },
  { n: "04", title: "Youth data fellowship programme", text: "Provide paid, mentored opportunities for young people to participate in public-interest research, data analysis and the development of accessible public knowledge." },
];
