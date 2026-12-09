import { faqs, plans, projects, siteConfig } from "./site";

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
        /* Built from the same `faqs` array the FAQ section renders, so the
           markup always matches the questions visible on the page. */
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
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
