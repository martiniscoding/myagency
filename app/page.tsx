import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Work } from "@/components/work";
import { Testimonial } from "@/components/testimonial";
import { WhyUs } from "@/components/why-us";
import { Pricing } from "@/components/pricing";
import { CTA } from "@/components/cta";
import { FAQ } from "@/components/faq";
import { Footer } from "@/components/footer";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: `${siteConfig.name} — AI-native design & development partner for startups & SMEs`,
  },
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Work />
        <WhyUs />
        <Pricing />
        <Testimonial />
        <CTA />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
