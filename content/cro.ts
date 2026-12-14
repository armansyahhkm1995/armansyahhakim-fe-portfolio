export interface CroTeardownSlide {
  id: string;
  eyebrow: string;
  title: string;
  image: string;
  alt: string;
  rationale: string;
}

export interface CroProject {
  slug: string;
  index: string;
  client: string;
  sector: string;
  title: string;
  summary: string;
  outcome: string;
  thumbnail: string;
  liveBeforeUrl: string;
  redesignRepoUrl: string;
  dateLabel: string;
  role: string;
  teardowns: CroTeardownSlide[];
  keyFixes: {
    area: string;
    beforeIssue: string;
    afterSolution: string;
    rationale: string;
  }[];
}

export const croProjects: CroProject[] = [
  {
    slug: "sadara-teknologi",
    index: "01",
    client: "PT Sadara Teknologi Indonesia",
    sector: "B2B Industrial Tech & ESG Consulting",
    title: "Fixing Dead-End B2B Funnels & Unstructured Proof Without Losing Brand Identity",
    summary:
      "A full CRO, UX, SEO, and GEO teardown of a South Jakarta industrial engineering and consulting firm—replacing mailto: friction, broken service cards, empty solution stubs, and a failing Google Maps embed with a unified dynamic consultation flow.",
    outcome:
      "↳ Eliminated 3 empty stub pages, broken # CTAs, and API map errors while introducing dynamic ?service= brief pre-fill.",
    thumbnail: "/images/cro/sadara-teardown-01-hero.png",
    liveBeforeUrl: "https://sadarateknologi.com/",
    redesignRepoUrl: "https://github.com/armansyahhkm1995/sadara",
    dateLabel: "Dec 2026",
    role: "Lead Product Designer",
    teardowns: [
      {
        id: "hero-nav",
        eyebrow: "01 · Above-the-Fold & Navigation",
        title: "Hero Value Proposition, CTA Friction & Navigation Hierarchy",
        image: "/images/cro/sadara-teardown-01-hero.png",
        alt: "Before and after CRO teardown of PT Sadara Teknologi Indonesia hero and navigation",
        rationale:
          "Replaced company-centered hero copy and a desktop-only mailto: button with problem-led framing for mining, oil & gas, and PROPER buyers, routing directly to a unified Request Consultation flow while preserving Sadara's transparent-over-hero navbar identity.",
      },
      {
        id: "services-proof",
        eyebrow: "02 · Service Architecture & Field Proof",
        title: "Broken Service Cards, Dead CTAs & Unstructured Project Proof",
        image: "/images/cro/sadara-teardown-02-services-proof.png",
        alt: "Before and after CRO teardown of Sadara service cards and Rongkong case study",
        rationale:
          "Fixed 4 broken grey service cards, removed dead href='#' CTAs, and transformed a 1-line Rongkong geothermal caption into a structured 4-part Field Case Study (Challenge → Methodology → Deliverables → Value) with a 9-photo Next/Prev lightbox, 4-step process, and procurement FAQ.",
      },
      {
        id: "contact-capture",
        eyebrow: "03 · Lead Capture & Contact Friction",
        title: "Form Qualification, Broken Maps API & Multi-Channel Conversion",
        image: "/images/cro/sadara-teardown-03-contact.png",
        alt: "Before and after CRO teardown of Sadara contact form and South Quarter map",
        rationale:
          "Replaced an unqualified 4-field form and a PERMISSION_DENIED Google Map pointing to the wrong country with dynamic ?service= pre-fill, tailored project brief templates, inline focus-on-error validation, WhatsApp/Gmail routing, and a working South Quarter Jakarta map.",
      },
    ],
    keyFixes: [
      {
        area: "Hero & Primary CTA",
        beforeIssue: "mailto: button failed on webmail/mobile; copy led with generic corporate slogans.",
        afterSolution: "Problem-led headline + unified 'Request Consultation' routing to dynamic form.",
        rationale: "Reduces first-click abandonment and frames expensive B2B pain points in 5 seconds.",
      },
      {
        area: "Service Cards & Stub Pages",
        beforeIssue: "4/8 cards rendered as flat grey boxes; 3 footer solution pages were empty with invisible white logos.",
        afterSolution: "Consistent image-top cards with direct ?service= query routing into pre-filled consultation briefs.",
        rationale: "Prevents procurement buyers from hitting dead ends during vendor due diligence.",
      },
      {
        area: "Credibility Without Testimonials",
        beforeIssue: "No client logos or testimonials; Rongkong geothermal study had only a 1-line caption.",
        afterSolution: "Structured 4-part Field Case Study + 9-photo lightbox + 4-step 'How We Work' & B2B FAQ.",
        rationale: "Demonstrates real field methodology and lowers perceived risk without inventing fake social proof.",
      },
      {
        area: "Contact & Map Reliability",
        beforeIssue: "Google Map threw PERMISSION_DENIED and pointed to West Monroe, USA; plain-text email/phone.",
        afterSolution: "Working South Quarter OpenStreetMap embed, clickable WhatsApp/Gmail links, and 1-day response SLA.",
        rationale: "Restores local enterprise trust and gives corporate buyers frictionless return channels.",
      },
    ],
  },
];

export function getCroProjectBySlug(slug: string): CroProject | undefined {
  return croProjects.find((project) => project.slug === slug);
}
