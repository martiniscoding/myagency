import Image from "next/image";
import type { CSSProperties } from "react";

import { projects, siteConfig } from "@/lib/site";

import { ChevronsRight } from "./icons";

/**
 * Hero: a single black headline over a fanned deck of shipped work.
 *
 * The deck is laid out at a 1440px design width — every width, offset and
 * rotation below is in those px — and `.fan` scales the whole arrangement
 * with one factor, so the composition holds together at any viewport.
 */

type Card = {
  slug: string;
  /** Card width at the design width. */
  w: number;
  /** Horizontal offset from the centre card. */
  x: number;
  /** Vertical offset from the centre card's centre line. */
  y: number;
  /** Tilt. Negative leans the card's top to the right. */
  r: number;
  z: number;
};

/* Outermost first, so the centre card is painted last and sits on top. */
const DECK: Card[] = [
  { slug: "jee-society-careers", w: 360, x: -459, y: 30, r: 13, z: 10 },
  { slug: "aidp", w: 360, x: 464, y: 30, r: -13, z: 10 },
  { slug: "designlabs", w: 451, x: -282, y: 0, r: 6.5, z: 20 },
  { slug: "calendia", w: 451, x: 282, y: 0, r: -6.5, z: 20 },
  { slug: "jee-society-portal", w: 598, x: 0, y: 0, r: 0, z: 30 },
];

/* The studio's footprint, shown as flags under the hero's buttons. */
const countries = [
  { code: "ca", name: "Canada", src: "/flags/ca.svg" },
  { code: "us", name: "United States", src: "/flags/us.svg" },
  { code: "in", name: "India", src: "/flags/in.svg" },
] as const;

const bySlug = new Map(projects.map((project) => [project.slug, project]));

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-x-clip bg-white pb-20 font-grotesk lg:pb-24"
    >
      {/* Sky backdrop: runs unbroken from above the navbar down into the
          page. Sizing and the fade to white live in `.hero-sky`. */}
      <div aria-hidden="true" className="hero-sky">
        <Image
          src="/hero-sky.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-top"
        />
      </div>

      <div className="shell">
        <div className="pt-10 text-center sm:pt-12 lg:pt-[48px]">
          <p className="mb-[27px] flex justify-center">
            <span className="badge-promise">
              <span aria-hidden="true" className="badge-promise-lamp" />
              Working MVP in 3 weeks.
            </span>
          </p>

          <h1
            id="hero-heading"
            className="mx-auto max-w-[20ch] font-grotesk text-[2.5rem] font-bold leading-[1.04] tracking-[-0.0333em] text-carbon sm:text-[3.25rem] md:max-w-[1000px] md:text-[4rem] lg:text-[72px]"
          >
            AI-native design + development partner for startups &amp; SMEs.
          </h1>

          <p className="mx-auto mt-[26px] max-w-[35.5rem] text-pretty text-[16px] leading-[26px] text-carbon-60 sm:text-[17.5px] sm:leading-[28px]">
            Senior designers and engineers, sharper AI tooling, and
            production-ready products in weeks, not quarters.
          </p>

          <div className="mt-7 flex flex-col items-center justify-center gap-[13px] sm:flex-row lg:mt-[29px]">
            <a
              href={siteConfig.booking}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-carbon btn-tiled w-full sm:w-auto"
            >
              <span aria-hidden="true" className="btn-tile">
                <ChevronsRight className="h-4 w-4" />
              </span>
              Book a free call
            </a>
            <a href="#work" className="btn btn-outline w-full sm:w-auto">
              See our work
            </a>
          </div>

          {/* global footprint */}
          <div className="mt-[31px] flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-3.5">
            <ul className="flex items-center gap-1.5">
              {countries.map((country) => (
                <li key={country.code} className="flex">
                  {/* Static SVG flags: served as-is, so no next/image optimiser. */}
                  <img
                    src={country.src}
                    alt={`Flag of ${country.name}`}
                    width={26}
                    height={18}
                    loading="eager"
                    className="h-[18px] w-[26px] rounded-[3px] border border-carbon/10 object-cover shadow-[0_1px_2px_rgb(17_19_16/0.08)]"
                  />
                </li>
              ))}
            </ul>
            <p className="eyebrow">
              Worked with <span className="text-carbon/70">5+ countries</span>
            </p>
          </div>
        </div>
      </div>

      {/* ---------- fanned deck of shipped work ---------- */}
      <div className="fan mt-[57px]">
        {DECK.map((card) => {
          const project = bySlug.get(card.slug);
          if (!project) return null;

          return (
            <div
              key={card.slug}
              className="fan-card"
              style={
                {
                  "--w": card.w,
                  "--x": card.x,
                  "--y": card.y,
                  "--r": `${card.r}deg`,
                  zIndex: card.z,
                } as CSSProperties
              }
            >
              <Image
                src={project.image}
                alt={project.alt}
                fill
                sizes="(max-width: 640px) 60vw, (max-width: 1024px) 40vw, 600px"
                priority={card.z === 30}
                className="object-cover object-top"
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
