import { nav, plans, projects, siteConfig } from "@/lib/site";
import { ArrowRight, LogoTile } from "./icons";

/**
 * Tall gradient footer: deep ink at the top, brand blue through the middle,
 * and a pale sunrise band pinned to the bottom edge so the page resolves
 * back to paper. The bottom band is a separate pinned layer rather than a
 * stop in the main gradient, so the closing bar always lands on light
 * ground no matter how tall the link grid gets.
 */

type FooterLink = {
  label: string;
  href: string | null;
  external?: boolean;
};

const studio: FooterLink[] = [
  ...nav.map((item) => ({ label: item.label, href: item.href })),
  { label: "Start a project", href: "#start" },
];

const planLinks: FooterLink[] = plans.map((plan) => ({
  label: plan.name,
  href: "#pricing",
}));

const workLinks: FooterLink[] = projects.map((project) => ({
  label: project.name,
  href: "#work",
}));

const talk: FooterLink[] = [
  { label: "Book a call", href: siteConfig.booking, external: true },
  { label: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { label: siteConfig.location, href: null },
];

const social: FooterLink[] = [
  { label: "LinkedIn", href: siteConfig.socials.linkedin, external: true },
  { label: "X", href: siteConfig.socials.twitter, external: true },
  { label: "GitHub", href: siteConfig.socials.github, external: true },
];

const linkClass =
  "text-[15px] leading-[1.35] text-white/72 transition-colors duration-200 hover:text-white";

function Column({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <div>
      <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">
        {title}
      </h3>
      <ul className="mt-6 flex list-none flex-col gap-[14px] p-0">
        {links.map((link) => (
          <li key={link.label}>
            {link.href ? (
              <a
                href={link.href}
                className={linkClass}
                {...(link.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {link.label}
              </a>
            ) : (
              <span className="text-[15px] leading-[1.35] text-white/45">
                {link.label}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden pt-16 lg:pt-20">
      {/* ink → blue body */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-30 bg-[linear-gradient(180deg,#060d1c_0%,#0b1838_16%,#13246d_42%,#1d3ab8_70%,#2b55f5_100%)]"
      />
      {/* sunrise band, pinned to the bottom edge */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-20 h-[300px] bg-[linear-gradient(180deg,transparent_0%,rgba(90,124,248,0.55)_34%,rgba(168,189,250,0.9)_64%,#dde5fd_84%,#eff3fe_100%)]"
      />
      {/* soft haze above the band */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[420px] bg-[radial-gradient(130%_100%_at_50%_118%,rgba(255,255,255,0.75),rgba(255,255,255,0.18)_42%,transparent_70%)]"
      />

      <div className="shell">
        {/* brand + CTA */}
        <div className="flex flex-col gap-8 border-b border-white/12 pb-12 md:flex-row md:items-end md:justify-between lg:pb-14">
          <div>
            <div className="flex items-center gap-3">
              <LogoTile className="h-[30px] w-[30px] text-white/90" />
              <span className="font-mono text-[14px] font-bold tracking-[0.16em] text-white">
                {siteConfig.name}
              </span>
            </div>
            <p className="mt-5 max-w-[26rem] text-[15px] leading-[1.55] text-white/60">
              {siteConfig.shortDescription} Senior designers and engineers,
              sharper AI tooling, production-ready in weeks.
            </p>
          </div>

          <a
            href={siteConfig.booking}
            target="_blank"
            rel="noopener noreferrer"
            className="btn inline-flex h-11 shrink-0 bg-white px-6 text-[13.5px] text-ink shadow-[0_1px_2px_rgb(6_13_28/0.2),0_16px_34px_-20px_rgb(6_13_28/0.9)] hover:bg-blue-mist"
          >
            Book a call
            <ArrowRight className="h-[13px] w-[13px]" />
          </a>
        </div>

        {/* link grid */}
        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-x-8 gap-y-12 pt-12 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-10 lg:pt-14"
        >
          <Column title="Studio" links={studio} />
          <Column title="Plans" links={planLinks} />
          <Column title="Selected work" links={workLinks} />
          <Column title="Talk to us" links={talk} />
          <Column title="Follow" links={social} />
        </nav>

        {/* oversized wordmark, dissolving into the sunrise band */}
        <div className="@container mt-20 lg:mt-28">
          <p
            aria-hidden="true"
            className="select-none whitespace-nowrap font-display text-[15.5cqw] font-bold leading-[0.82] tracking-[-0.04em] text-white/25"
          >
            {siteConfig.name}
            <span className="text-white/45">.</span>
          </p>
        </div>

        {/* closing bar — sits on the pale band, so it goes back to ink */}
        <div className="mt-10 flex flex-col gap-4 border-t border-ink/10 py-7 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/55 sm:flex-row sm:items-center sm:justify-between lg:mt-14">
          <p>
            © {siteConfig.founded} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <p>Built on Earth · Remote worldwide</p>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 text-ink/70 transition-colors hover:text-blue"
            >
              Back to top
              <ArrowRight className="h-[11px] w-[11px] -rotate-90" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
