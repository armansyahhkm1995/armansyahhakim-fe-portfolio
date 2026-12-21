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
  outcomes?: string[];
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
    title: "Lead-Ready B2B Redesign for an Industrial Technology & ESG Consulting Firm",
    summary:
      "A full CRO, UX, SEO, and GEO teardown of a South Jakarta industrial engineering and consulting firm—replacing mailto: friction, broken service cards, empty solution stubs, and a failing Google Maps embed with a unified dynamic consultation flow.",
    outcome:
      "↳ Eliminated 3 empty stub pages, broken # CTAs, and API map errors while introducing dynamic ?service= brief pre-fill.",
    outcomes: [
      "Eliminated 3 empty stub pages and broken href='#' CTAs across service cards.",
      "Replaced desktop-only mailto: button with a unified dynamic ?service= consultation brief.",
      "Upgraded a 1-line Rongkong geothermal caption into a structured 4-part Field Case Study with 9-photo lightbox.",
      "Fixed a failing Google Maps API embed (wrong country) with an accurate South Quarter Jakarta map and 1-day response SLA.",
    ],
    thumbnail: "/images/cro/sadara-hero-thumb.webp",
    liveBeforeUrl: "https://sadarateknologi.com/",
    redesignLiveUrl: "https://sadara-five.vercel.app/",
    role: "Lead Product Designer",
    teardowns: [
      {
        id: "hero-nav",
        eyebrow: "01 · Above-the-Fold & Navigation",
        title: "Hero Value Proposition, CTA Friction & Navigation Hierarchy",
        image: "/images/cro/sadara-teardown-01-hero.webp",
        alt: "Stacked Before vs After CRO teardown of PT Sadara Teknologi Indonesia hero and navigation",
        rationale:
          "Replaced company-centered hero copy and a desktop-only mailto: button with problem-led framing for mining, oil & gas, and PROPER buyers, routing directly to a unified Request Consultation flow while preserving Sadara's transparent-over-hero navbar identity.",
      },
      {
        id: "services-architecture",
        eyebrow: "02 · Service Architecture & CTAs",
        title: "Broken Service Cards & Dead-End Solution Routing",
        image: "/images/cro/sadara-teardown-02-services.webp",
        alt: "Stacked Before vs After CRO teardown of Sadara service cards and dynamic consultation routing",
        rationale:
          "Fixed 4 broken grey service cards, removed dead href='#' CTAs, and replaced 3 empty footer solution stubs with consistent image-top cards and direct ?service= query routing into pre-filled consultation briefs.",
      },
      {
        id: "field-proof",
        eyebrow: "03 · Field Proof & Buyer Trust",
        title: "Unstructured Project Caption vs. 4-Part Field Case Study",
        image: "/images/cro/sadara-teardown-03-proof.webp",
        alt: "Stacked Before vs After CRO teardown of Sadara Rongkong geothermal proof and gallery",
        rationale:
          "Transformed a 1-line Rongkong geothermal caption into a structured 4-part Field Case Study (Challenge → Methodology → Deliverables → Value) with a 9-photo Next/Prev lightbox, 4-step 'How We Work' clarity, and procurement FAQ.",
      },
      {
        id: "contact-capture",
        eyebrow: "04 · Lead Capture & Contact Friction",
        title: "Form Qualification, Broken Maps API & Multi-Channel Conversion",
        image: "/images/cro/sadara-teardown-04-contact.webp",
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
  {
    slug: "catur-elang-perkasa",
    index: "02",
    client: "PT Catur Elang Perkasa",
    sector: "EPC, Construction & O&M",
    title: "Conversion & Trust Redesign for a National EPC, Construction & O&M Contractor",
    summary:
      "An end-to-end CRO, UX, mobile, SEO, and GEO teardown of a 30-year Indonesian EPC contractor serving Pertamina, ExxonMobil, and Chevron—preserving original brand guidelines, hero photography, and sitemap while fixing high-friction lead gates, duplicate navbar scripts, uniform service links, and a typo-ridden static org chart.",
    outcome:
      "↳ Replaced 5-field WhatsApp/Compro gates with a Dual-Speed funnel, fixed mobile dual-jQuery navbar conflicts, rebuilt a typo-free Team Structure, and added dedicated project, career, and Medium-style blog pages.",
    outcomes: [
      "Replaced 5-field WhatsApp & Company Profile gates with a Dual-Speed funnel (1-tap WhatsApp FAB + unified Contact Us with ?topic=company-profile pre-fill).",
      "Fixed duplicate id='navbar-collapse' & dual-jQuery conflicts so mobile navigation works smoothly from scrollY=0.",
      "Rebuilt Team Structure with Board of Directors cards & a typo-free responsive HTML/CSS org chart updated to October 2026.",
      "Replaced uniform /experiences links with dedicated /projects/[slug] case studies, internal /careers/[id] job application pages, and Medium-style curated blog articles.",
      "Fixed missing homepage <h1>, '+0' DOM counters, 56/64 empty alt attributes, and sitemap duplicates for SEO/AEO/GEO readiness.",
    ],
    thumbnail: "/images/cro/cep-hero-thumb.webp",
    liveBeforeUrl: "https://caturelang.com/",
    redesignLiveUrl: "https://caturelang.vercel.app/",
    role: "Lead Product Designer",
    teardowns: [
      {
        id: "hero-nav",
        eyebrow: "01 · Above-the-Fold, Mobile Nav & SEO",
        title: "Auto-Carousel, Missing H1 & Duplicate Mobile Navbar Bugs",
        image: "/images/cro/cep-teardown-01-hero.webp",
        alt: "Stacked Before vs After CRO teardown of PT Catur Elang Perkasa hero section, social proof, and mobile navigation",
        rationale:
          "Replaced an auto-rotating hero carousel with zero <h1> tag and delayed mobile hamburger menu (caused by duplicate id='navbar-collapse' and dual jQuery imports) with a clear static H1 value proposition, immediate client/ISO social proof, real DOM stats (no '+0'), a single sticky navbar with ID|EN pill toggle, and 100% image alt text.",
      },
      {
        id: "services-architecture",
        eyebrow: "02 · Service Architecture & Information Scent",
        title: "Broken Uniform Project Links Across Service Pages",
        image: "/images/cro/cep-teardown-02-services.webp",
        alt: "Stacked Before vs After CRO teardown of Catur Elang EPC service page and dedicated project case studies",
        rationale:
          "Previously, every project card on /services/epc/ linked to the same generic /experiences URL, breaking buyer expectation and information scent. Unified all four services (EPC, Construction, O&M, Investment) under one reusable ServiceDetailLayout where every project card routes into its own dedicated /projects/[slug] case study (Challenge → Solution → Deliverables → Outcomes).",
      },
      {
        id: "team-structure-trust",
        eyebrow: "03 · Enterprise Trust & E-E-A-T",
        title: "Static Org Chart Image With Typos vs. Responsive Leadership Structure",
        image: "/images/cro/cep-teardown-03-team.webp",
        alt: "Stacked Before vs After CRO teardown of PT Catur Elang Perkasa Team Structure showing original static image with typos vs responsive HTML org chart",
        rationale:
          "Elevated Team Structure to a P0 trust issue: the live page relied on a static landscape image with visible typos ('Advisoory', 'Finannce', 'BOARD OF DIRECTOR'), generic silhouettes instead of Board of Directors profiles, unreadable text on 375px mobile, and an outdated April 2026 stamp despite an October 2026 restructuring. Replaced it with BOD Leadership Cards and a typo-free, privacy-safe HTML/CSS org chart readable by mobile users and search engines.",
      },
      {
        id: "contact-dual-speed",
        eyebrow: "04 · Lead Capture & Dual-Speed Contact Funnel",
        title: "5-Field WhatsApp Gate vs. Unified Contact Us & Instant WhatsApp",
        image: "/images/cro/cep-teardown-04-contact.webp",
        alt: "Stacked Before vs After CRO teardown of Catur Elang contact page with dynamic topic pre-fill and equal-height corporate contact card",
        rationale:
          "Separated contact intent into a true Dual-Speed Funnel: the floating WhatsApp button opens pre-filled chats in 1 tap (zero 5-field gate), while Contact Us handles formal inquiries with an explicit corporate email, 1-day response SLA, and equal-height layout. Company Profile requests merge cleanly into /contact-us?topic=company-profile so CRM tracking stays intact without creating a confusing third contact flow.",
      },
    ],
    keyFixes: [
      {
        area: "Hero, Stats & Mobile Navigation",
        beforeIssue: "Auto-carousel without <h1>, stats rendered '+0' in DOM, 56/64 images lacked alt text, and duplicate navbar-collapse + dual jQuery broke mobile menus.",
        afterSolution: "Static H1 hero with dual CTAs, real HTML stats (30+, 40+, 4, Zero), single sticky navbar with ID|EN pill toggle, and always-visible mobile menu.",
        rationale: "Improves 5-second clarity, restores mobile usability from scrollY=0, and makes core credentials readable by search & AI engines.",
      },
      {
        area: "Services, Projects & Careers Journey",
        beforeIssue: "All service project cards pointed to /experiences; Careers 'Take the Next Step' exited straight to an inconsistent LinkedIn URL.",
        afterSolution: "Unified ServiceDetailLayout linking to dedicated /projects/[slug] pages, plus an internal job board with JobStreet/Glints-style /careers/[id] application pages.",
        rationale: "Preserves information scent for procurement due diligence and keeps talent applicants inside the corporate funnel.",
      },
      {
        area: "Team Structure & Brand Trust (P0)",
        beforeIssue: "Static org chart image contained typos ('Advisoory', 'Finannce'), silhouette icons, unreadable mobile text, and outdated April 2026 date.",
        afterSolution: "Board of Directors leadership cards + responsive, typo-free HTML/CSS functional org chart updated to October 2026.",
        rationale: "Matches national EPC credibility expectations during enterprise tender background checks.",
      },
      {
        area: "Dual-Speed Lead Capture & Content Authority",
        beforeIssue: "5-field gate blocked WhatsApp chats, no visible corporate email, separate Compro form gate, and off-topic blog posts diluted EPC authority.",
        afterSolution: "Direct 1-tap WhatsApp FAB, unified Contact Us with ?topic=company-profile pre-fill, exact WBS form fields, and Medium-style curated EPC blog pages.",
        rationale: "Maximizes high-intent CRM capture while eliminating drop-off friction for quick B2B mobile inquiries.",
      },
    ],
  },
];

export function getCroProjectBySlug(slug: string): CroProject | undefined {
  return croProjects.find((project) => project.slug === slug);
}
