/**
 * Single source of truth for brand, copy and SEO.
 * Change the name / domain here once and it propagates to every
 * page, metadata tag, structured-data block, sitemap entry and footer.
 */

import type { StaticImageData } from "next/image";

import aidp from "@/public/work/aidp.png";
import buildlabs from "@/public/work/buildlabs.png";
import calendia from "@/public/work/calendia.png";
import calendiacalendar from "@/public/work/calendiacalender.png";
import jeeSocietyCareers from "@/public/work/jee-society-careers.png";
import jeeSocietyPortal from "@/public/work/portal2.png";
import jeeSocietyRoadmap from "@/public/work/portal1.png";

export const siteConfig = {
  /** Display name used across the UI and metadata. */
  name: "Skybench Labs",
  /** Legal name used in structured data. */
  legalName: "Skybench Labs",
  /** Short tagline — shown nowhere, used as the metadata title suffix. */
  tagline: "AI-native design + development partner",
  /** Canonical production origin. No trailing slash. */
  url: "https://yourdomain.com",
  email: "hello@yourdomain.com",
  founded: "2026",
  location: "Remote — worldwide",
  description:
    "AI-native design and development partner for startups and SMEs. Senior designers and engineers, sharper AI tooling, and production-ready products in weeks — not quarters.",
  shortDescription:
    "An AI-native software build studio for startups and founders.",
  keywords: [
    "AI-native development agency",
    "software build studio",
    "MVP development for startups",
    "product design and development partner",
    "AI product development",
    "fixed price software development",
    "legacy system migration",
    "Next.js development agency",
    "SME software development",
    "senior design and engineering team",
  ],
  socials: {
    twitter: "https://x.com/yourstudio",
    twitterHandle: "@yourstudio",
    linkedin: "https://www.linkedin.com/company/yourstudio",
    github: "https://github.com/yourstudio",
  },
  booking: "https://cal.com/satyam-singh-qjrpo3/30min",
} as const;

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Why us", href: "#why-us" },
  { label: "Pricing", href: "#pricing" },
] as const;

export type Project = {
  slug: string;
  name: string;
  /** Short line of context shown above the name. */
  kind: string;
  description: string;
  /** Statically imported screenshot — Next infers size and blur data. */
  image: StaticImageData;
  /** Describes what the screenshot shows, for screen readers. */
  alt: string;
};

export const projects: Project[] = [
  {
    slug: "aidp",
    name: "AIDP",
    kind: "Enterprise SaaS",
    description:
      "An architecture review platform that scores every submission against a company’s own principles — and cites the standard behind each call.",
    image: aidp,
    alt: "The AIDP marketing site, headlined “Architecture reviews, automated end to end”, above the workspace dashboard.",
  },
  {
    slug: "calendia",
    name: "Calendia",
    kind: "Booking platform",
    description:
      "Scheduling, team management and a generated website in one product, built for service businesses and shipped to 2,000+ owners.",
    image: calendia,
    alt: "The Calendia landing page, offering a free online booking platform and website for personal trainers.",
  },
  {
    slug: "designlabs",
    name: "DesignLabs",
    kind: "Studio site",
    description:
      "A brand and launch site for a product design practice, with the work, the pricing and the booking flow in one pass.",
    image: buildlabs,
    alt: "The DesignLabs studio site, headlined “Design for products better than they look”.",
  },
  {
    slug: "jee-society-careers",
    name: "JEEsociety Careers",
    kind: "Careers site",
    description:
      "A hiring site for an IIT-JEE edtech startup — twelve open roles, the numbers behind them, and applications in two clicks.",
    image: jeeSocietyCareers,
    alt: "The JEEsociety careers page, headlined “Build the Future of JEE Education”, with mentor and student counts.",
  },
  {
    slug: "jee-society-portal",
    name: "JEEsociety Portal",
    kind: "Student app",
    description:
      "The daily home for JEE aspirants — today’s plan, streaks, syllabus progress and the next mock test, all on one screen.",
    image: jeeSocietyPortal,
    alt: "The JEEsociety student app home screen, showing today’s study plan, a six-day streak and syllabus progress by subject.",
  },
  {
    
    slug: "calendiacalendar",
    name: "calendiacalendar",
    kind: "calendiacalendar",
    description:
      "The daily home for JEE aspirants — today’s plan, streaks, syllabus progress and the next mock test, all on one screen.",
    image: calendiacalendar,
    alt: "The JEEsociety student app home screen, showing today’s study plan, a six-day streak and syllabus progress by subject.",
  
  },
  {
    slug: "jee-society-roadmap",
    name: "JEEsociety Roadmap",
    kind: "Learning platform",
    description:
      "A chapter-by-chapter syllabus roadmap that unlocks the next topic only once the practice set behind it is done.",
    image: jeeSocietyRoadmap,
    alt: "The JEEsociety roadmap screen, with physics units on the left and a chapter timeline of completed, in-progress and locked topics.",
  },
];

export type ComparisonRow = {
  label: string;
  usual: string;
  ours: string;
};

export const comparison: ComparisonRow[] = [
  {
    label: "Speed",
    usual: "Months of building before you see anything real.",
    ours: "A working MVP in your hands within 3 weeks of scope sign-off.",
  },
  {
    label: "Who builds it",
    usual: "Seniors pitch it, juniors build it.",
    ours: "The senior designers and engineers who scope it are the ones who build it.",
  },
  {
    label: "Communication",
    usual: "A monthly status report from an account manager.",
    ours: "You talk directly to the developers building your product — back and forth, every day, no middle layer.",
  },
  {
    label: "Ownership",
    usual: "Code that lives on their accounts.",
    ours: "Your repo, your cloud, your IP, from the first commit.",
  },
  {
    label: "After launch",
    usual: "A zip file and a goodbye.",
    ours: "One month of maintenance free after launch — fixes, tweaks and questions answered.",
  },
  {
    label: "How we treat it",
    usual: "One more job on a board of twenty.",
    ours: "We build your product like it’s our own, and we don’t call it done until we’d ship it under our own name.",
  },
];

export type Plan = {
  id: string;
  name: string;
  summary: string;
  /** Small label above the price, e.g. "Starts at". */
  pricePrefix?: string;
  price: string;
  features: string[];
  /** Fine print under the feature list. */
  note?: string;
  /** Optional inline link under the feature list. */
  link?: { label: string; href: string };
  /** Delivery window shown at the foot of the card. */
  timeline?: string;
  cta: string;
  href: string;
  featured?: boolean;
  badge?: string;
};

export const plans: Plan[] = [
  {
    id: "mvp-launch",
    name: "MVP Launch",
    summary: "Perfect for founders who want to validate fast",
    pricePrefix: "Starts at",
    price: "$1,500",
    features: [
      "Mobile app or Web app",
      "Core features only",
      "App Store submission or Website deployment",
      "30 days post launch support",
      "Complete source code ownership",
      "Unlimited revisions within scope",
      "Weekly progress updates",
    ],
    link: { label: "How our MVP development works", href: "#work" },
    timeline: "3 weeks",
    cta: "Book a Call",
    href: siteConfig.booking,
  },
  {
    id: "full-product",
    name: "Full Product",
    summary: "For founders ready to launch and scale",
    pricePrefix: "Starts at",
    price: "$4,000",
    features: [
      "Mobile app + Web app",
      "Full feature set",
      "Custom UI/UX design",
      "App Store submission + Website deployment",
      "60 days post launch support",
      "Complete source code ownership",
      "Unlimited revisions within scope",
      "Weekly progress updates",
    ],
    timeline: "5 weeks",
    cta: "Book a Call",
    href: siteConfig.booking,
    featured: true,
    badge: "MOST POPULAR",
  },
  {
    id: "scale-ready",
    name: "Scale Ready",
    summary: "For startups building serious products",
    pricePrefix: "Starts at",
    price: "$6,000",
    features: [
      "Everything in Full Product",
      "AI integration",
      "SaaS platform",
      "Admin dashboard",
      "Payment integration",
      "Dedicated project manager",
      "90 days post launch support",
      "Complete source code ownership",
      "Unlimited revisions within scope",
      "Weekly progress updates",
    ],
    note: "AI, SaaS, dashboard, payments and integration work is limited to the scope confirmed in your proposal.",
    timeline: "8+ weeks",
    cta: "Book a Call",
    href: siteConfig.booking,
  },
  {
    id: "custom",
    name: "Custom Engagement",
    summary:
      "For complex SaaS platforms, AI-powered products, advanced integrations, and larger custom software projects.",
    pricePrefix: "Priced per project",
    price: "Custom Quote",
    features: [
      "Scoped after a discovery call",
      "Quoted for your project",
      "Complex SaaS and AI-powered products",
      "Advanced integrations",
    ],
    cta: "Let's Discuss Your Project",
    href: siteConfig.booking,
  },
];

export type Faq = {
  question: string;
  answer: string;
};

/**
 * Source of truth for the FAQ section AND the FAQPage structured data in
 * lib/structured-data.tsx. Google requires the marked-up questions to match
 * what the page actually shows, so both read from this one array.
 */
export const faqs: Faq[] = [
  {
    question: "How fast can you ship an MVP?",
    answer:
      "A working MVP is in your hands within 3 weeks of scope sign-off. Full products take about 5 weeks; larger builds 8 weeks or more.",
  },
  {
    question: "Who owns the code and the design files?",
    answer:
      "You do. Your repo, your cloud, your IP, from the first commit — handed over with the design files, docs, CI and runbooks your team can run with on day one.",
  },
  {
    question: "What happens after launch?",
    answer:
      "Every launch includes one month of free maintenance — fixes, tweaks and questions answered — on top of the docs, CI and runbooks handed over with the code.",
  },
  {
    question: "Is the price fixed?",
    answer:
      "Yes. Every engagement starts with a fixed scope and a fixed price, agreed in writing before work starts. If the scope changes mid-project, we re-quote before building, never after.",
  },
  {
    question: "Can you add AI or automations to a product we already have?",
    answer:
      "Often, yes. We start with a short audit of your stack, then scope the smallest change that earns its keep — a workflow, an assistant or a model in the loop — and build it alongside your existing code.",
  },
];

export type Testimonial = {
  /** Also the key the section looks up the portrait by. */
  id: string;
  quote: string;
  name: string;
  role: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "sreyash-gupta",
    quote:
      "Skybench Labs made my career portal, and a few months later it was getting recommended by ChatGPT on searching how to make money as an IITian. Satyam is really a great dude.",
    name: "Sreyash Gupta",
    role: "Founder, JEEsociety — 100k+ subscribers",
  },
  {
    id: "risabh",
    quote:
      "Satyam built my company's website in a week. Then I put him through round after round of changes — he would tell me it was done, I would come back with more, and he would just get them done. Every single one.",
    name: "Risabh",
    role: "Founder, DesignLabs",
  },
  {
    id: "mark-visentin",
    quote:
      "Satyam designed and developed calendia.io. The UI is sleek, onboarding is seamless, and he stayed genuinely cooperative the whole way through. A great person to work with.",
    name: "Mark Visentin",
    role: "Former NHL player",
  },
];
