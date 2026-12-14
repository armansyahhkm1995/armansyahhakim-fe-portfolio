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
  redesignLiveUrl: string;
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
    sector: "",
    title: "Fixing Dead-End B2B Funnels & Unstructured Proof Without Losing Brand Identity",
    summary:
      "A full CRO, UX, SEO, and GEO teardown of a South Jakarta industrial engineering and consulting firm—replacing mailto: friction, broken service cards, empty solution stubs, and a failing Google Maps embed with a unified dynamic consultation flow.",
    outcome:
      "↳ Eliminated 3 empty stub pages, broken # CTAs, and API map errors while introducing dynamic ?service= brief pre-fill.",
    thumbnail: "/images/cro/sadara-hero-thumb.png",
    liveBeforeUrl: "https://sadarateknologi.com/",
    redesignLiveUrl: "https://sadara-five.vercel.app/",
    role: "Lead Product Designer",
    teardowns: [
      {
        id: "hero-nav",
        eyebrow: "01 · Above-the-Fold & Navigation",
        title: "Hero Value Proposition, CTA Friction & Navigation Hierarchy",
        image: "/images/cro/sadara-teardown-01-hero.png",
        alt: "Stacked Before vs After CRO teardown of PT Sadara Teknologi Indonesia hero and navigation",
        rationale:
          "Replaced company-centered hero copy and a desktop-only mailto: button with problem-led framing for mining, oil & gas, and PROPER buyers, routing directly to a unified Request Consultation flow while preserving Sadara's transparent-over-hero navbar identity.",
      },
      {
        id: "services-architecture",
        eyebrow: "02 · Service Architecture & CTAs",
        title: "Broken Service Cards & Dead-End Solution Routing",
        image: "/images/cro/sadara-teardown-02-services.png",
        alt: "Stacked Before vs After CRO teardown of Sadara service cards and dynamic consultation routing",
        rationale:
          "Fixed 4 broken grey service cards, removed dead href='#' CTAs, and replaced 3 empty footer solution stubs with consistent image-top cards and direct ?service= query routing into pre-filled consultation briefs.",
      },
      {
        id: "field-proof",
        eyebrow: "03 · Field Proof & Buyer Trust",
        title: "Unstructured Project Caption vs. 4-Part Field Case Study",
        image: "/images/cro/sadara-teardown-03-proof.png",
        alt: "Stacked Before vs After CRO teardown of Sadara Rongkong geothermal proof and gallery",
        rationale:
          "Transformed a 1-line Rongkong geothermal caption into a structured 4-part Field Case Study (Challenge → Methodology → Deliverables → Value) with a 9-photo Next/Prev lightbox, 4-step 'How We Work' clarity, and procurement FAQ.",
      },
      {
        id: "contact-capture",
        eyebrow: "04 · Lead Capture & Contact Friction",
        title: "Form Qualification, Broken Maps API & Multi-Channel Conversion",
        image: "/images/cro/sadara-teardown-04-contact.png",
        alt: "Stacked Before vs After CRO teardown of Sadara contact form and South Quarter map",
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
