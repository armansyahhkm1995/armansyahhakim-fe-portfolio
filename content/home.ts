export type PortfolioProject = {
  slug: string;
  index: string;
  title: string;
  description: string;
  partner: string;
  discipline: string;
  domainTag: string;
  outcomeMetric: string;
  image: string;
};

export type BuyerSituation = {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  relatedProjects: string[];
};

export const buyerSituations: BuyerSituation[] = [
  {
    index: "01",
    title: "Complex Data & Telemetry",
    subtitle: "Decision-Support Environments",
    description:
      "Transforming high-density telemetry, sensor feeds, and scientific datasets into intuitive operational interfaces without cognitive overload.",
    relatedProjects: ["EMS"],
  },
  {
    index: "02",
    title: "High-Constraint Workflows",
    subtitle: "Regulated & Public Sector Systems",
    description:
      "Navigating stringent regulatory boundaries, privacy protocols, and multi-stakeholder operational dependencies with empathy and clarity.",
    relatedProjects: ["AMASE"],
  },
  {
    index: "03",
    title: "Authoring Tools & Systems",
    subtitle: "Design Architecture & Enablement",
    description:
      "Simplifying specialized technical pipelines (e.g., Unity 3D workflows) into accessible authoring platforms and scaling multi-product design systems.",
    relatedProjects: ["VTS", "Falah One"],
  },
];

export const featuredProjects: PortfolioProject[] = [
  {
    slug: "ems",
    index: "01",
    title: "EMS",
    description:
      "A mission-critical energy management system built to monitor, control, and optimize distributed high-voltage energy grids in real-time.",
    partner: "Energy Management System",
    discipline: "Product Design",
    domainTag: "Industrial IoT • Power Grid Operations",
    outcomeMetric: "Mitigated operator fatigue during high-stakes grid telemetry fluctuations.",
    image: "/images/ems/Rancangan skema EMS.webp",
  },
  {
    slug: "vts",
    index: "02",
    title: "VTS Workbench & Training",
    description:
      "An interactive 3D training authoring platform that turns steep Unity engineering pipelines into an approachable scenario builder for maintenance instructors.",
    partner: "Virtual Training System",
    discipline: "Product Design",
    domainTag: "Simulation • 3D Authoring Suite",
    outcomeMetric: "Democratized 3D training module creation without requiring coding skills.",
    image: "/images/vts/Hero.webp",
  },
  {
    slug: "falahOne",
    index: "03",
    title: "Falah One",
    description:
      "An enterprise internal design system establishing cross-team design language, accessible token architecture, and reusable component libraries.",
    partner: "Falah Inovasi Teknologi",
    discipline: "Design Architecture",
    domainTag: "Design Systems • Governance",
    outcomeMetric: "Unified cross-squad front-end, Unity 3D, and brand content delivery.",
    image: "/images/falahOne/falah_hero.webp",
  },
  {
    slug: "brandOpinion",
    index: "04",
    title: "Brand Opinion",
    description:
      "An NDA-sanitized OSINT social media listening platform featuring 3-tier RBAC, boolean query testing, and human-in-the-loop sentiment correction.",
    partner: "OSINT Listening Prototype",
    discipline: "Product Design",
    domainTag: "OSINT • Data Privacy (UU PDP)",
    outcomeMetric: "Live 3-role interactive prototype built around RBAC and boolean query validation.",
    image: "/images/brandOpinion/brand_opinion_hero.webp",
  },
  {
    slug: "amase",
    index: "05",
    title: "AMASE",
    description:
      "Redesigning a case management and aftercare social support platform to coordinate offender rehabilitation progress across inter-agency caseworkers.",
    partner: "Social Support System",
    discipline: "Product Design",
    domainTag: "Public Sector • Case Management",
    outcomeMetric: "Structured sensitive case monitoring under strict regulatory constraints.",
    image:
      "/images/amase/Assoc Prof Muhammad Faishal Ibrahim chatting with inmates from the Integrated Criminogenic Programme.webp",
  },
  {
    slug: "corteva",
    index: "06",
    title: "Corteva",
    description:
      "Designing a spatial field-based learning experience in Karawang where farmers and stakeholders verify hybrid rice performance directly on active paddies.",
    partner: "Corteva Agriscience",
    discipline: "Experience Design",
    domainTag: "Experiential Systems • Field Engagement",
    outcomeMetric: "Replaced passive slide seminars with live paddy verification across 4 community programs.",
    image:
      "/images/corteva/SectionHero - Corteva and farmer photo session.webp",
  },
  {
    slug: "palung",
    index: "07",
    title: "Palung",
    description:
      "A proposal concept for an ROV pilot training simulator, with a trainee cockpit, live instructor faults, and session replay.",
    partner: "ROV Training Concept",
    discipline: "Product Design",
    domainTag: "Simulation • Subsea Training",
    outcomeMetric: "Clickable prototype for practising high-risk subsea work without risking a real vehicle.",
    image: "/images/palung/palung_hero.webp",
  },
];
