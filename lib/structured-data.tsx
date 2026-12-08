import { plans, projects, siteConfig } from "./site";

const ORG_ID = `${siteConfig.url}/#organization`;
const SITE_ID = `${siteConfig.url}/#website`;
const PAGE_ID = `${siteConfig.url}/#webpage`;

/**
 * One schema.org graph for the whole site. Keeping every node in a single
 * @graph (rather than several loose blocks) lets search engines resolve the
 * @id references between organisation, site, page, services and work.
 */
export function buildGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": ORG_ID,
        name: siteConfig.name,
        legalName: siteConfig.legalName,
        url: siteConfig.url,
        email: siteConfig.email,
        description: siteConfig.description,
        slogan: siteConfig.tagline,
        foundingDate: siteConfig.founded,
        logo: {
          "@type": "ImageObject",
          "@id": `${siteConfig.url}/#logo`,
          url: `${siteConfig.url}/icon.svg`,
          contentUrl: `${siteConfig.url}/icon.svg`,
          caption: siteConfig.name,
        },
        image: { "@id": `${siteConfig.url}/#logo` },
        sameAs: [
          siteConfig.socials.twitter,
          siteConfig.socials.linkedin,
          siteConfig.socials.github,
        ],
        areaServed: { "@type": "Place", name: "Worldwide" },
        knowsAbout: [
          "AI product development",
          "Web application development",
          "Product design",
          "Legacy system migration",
          "MVP development",
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            email: siteConfig.email,
            availableLanguage: ["English"],
            areaServed: "Worldwide",
          },
        ],
        makesOffer: plans.map((plan) => ({
          "@type": "Offer",
          name: plan.name,
          description: plan.summary,
          category: "Software design and development",
          availability: "https://schema.org/InStock",
          priceSpecification: {
            "@type": "PriceSpecification",
            priceCurrency: "USD",
            description: plan.pricePrefix
              ? `${plan.pricePrefix} ${plan.price}`
              : plan.price,
          },
          itemOffered: {
            "@type": "Service",
            name: `${plan.name} build`,
            serviceType: "Software design and development",
            provider: { "@id": ORG_ID },
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: `${plan.name} scope`,
              itemListElement: plan.features.map((feature) => ({
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: feature },
              })),
            },
          },
        })),
      },
      {
        "@type": "WebSite",
        "@id": SITE_ID,
        url: siteConfig.url,
        name: siteConfig.name,
        description: siteConfig.description,
        publisher: { "@id": ORG_ID },
        inLanguage: "en",
      },
      {
        "@type": "WebPage",
        "@id": PAGE_ID,
        url: `${siteConfig.url}/`,
        name: `${siteConfig.name} — ${siteConfig.tagline} for startups & SMEs`,
        description: siteConfig.description,
        isPartOf: { "@id": SITE_ID },
        about: { "@id": ORG_ID },
        primaryImageOfPage: { "@id": `${siteConfig.url}/#logo` },
        inLanguage: "en",
      },
      {
        "@type": "ItemList",
        "@id": `${siteConfig.url}/#work`,
        name: "Selected work",
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        numberOfItems: projects.length,
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "CreativeWork",
            name: project.name,
            description: project.description,
            creator: { "@id": ORG_ID },
          },
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${siteConfig.url}/#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: "How fast can you ship a product?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "A working MVP is in your hands within 3 weeks of scope sign-off. AI-assisted engineering means you click through working software in the first weeks, not after months of building.",
            },
          },
          {
            "@type": "Question",
            name: "How do you price projects?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Every engagement starts with a fixed scope and a fixed price, agreed before work starts. Every project gets a written, fixed quote after a free 30-minute scoping call.",
            },
          },
          {
            "@type": "Question",
            name: "Who owns the code?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "You do. Your repo, your cloud, your IP, from the first commit — handed over with docs, CI and runbooks your team can run with on day one.",
            },
          },
          {
            "@type": "Question",
            name: "Who actually builds the product?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The senior designers and engineers who scope the project are the ones who build it.",
            },
          },
          {
            "@type": "Question",
            name: "What happens after launch?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Every launch includes one month of free maintenance — fixes, tweaks and questions answered — on top of the docs, CI and runbooks handed over with the code.",
            },
          },
        ],
      },
    ],
  };
}

export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      // Structured data is generated from local config, never user input.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(buildGraph()).replace(/</g, "\\u003c"),
      }}
    />
  );
}
