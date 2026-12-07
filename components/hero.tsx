import { ArrowRight } from "./icons";
import { SolarSystem } from "./solar-system";
import { Telemetry } from "./telemetry";

const countries = [
  { code: "ca", name: "Canada", src: "/flags/ca.svg" },
  { code: "us", name: "United States", src: "/flags/us.svg" },
  { code: "in", name: "India", src: "/flags/in.svg" },
] as const;

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden border-b border-line-soft"
    >
      {/* ---------- decorative background ---------- */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 hero-glow" />
        <SolarSystem />
        <div className="absolute inset-0 grid-lines opacity-[0.55] [mask-image:radial-gradient(60rem_40rem_at_50%_38%,#000,transparent_75%)]" />
        {/* centre rule + container rules */}
        <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-ink/[0.05]" />
        <div className="absolute inset-y-0 left-[max(0px,calc(50%-39rem))] hidden w-px bg-ink/[0.04] lg:block" />
        <div className="absolute inset-y-0 right-[max(0px,calc(50%-39rem))] hidden w-px bg-ink/[0.04] lg:block" />
        {/* floating markers */}
        <span className="animate-drift absolute left-[14%] top-[66%] hidden h-[9px] w-[9px] rounded-full bg-blue shadow-[0_0_0_6px_rgba(43,85,245,0.10)] lg:block" />
        <span className="animate-drift absolute left-[20.7%] top-[63.5%] hidden h-[7px] w-[7px] rounded-full border border-ink/20 [animation-delay:-3s] lg:block" />
        <span className="animate-drift absolute right-[21%] top-[40%] hidden h-[7px] w-[7px] rounded-full border border-blue/40 [animation-delay:-6s] lg:block" />
      </div>

      <div className="shell">
        <div className="relative pb-24 pt-[92px] text-center sm:pb-28 sm:pt-[110px] lg:pb-[132px] lg:pt-[104px] xl:pb-[156px] xl:pt-[122px]">
          {/* telemetry readout */}
          <div className="pointer-events-none absolute right-[3rem] top-[88px] xl:right-[6.8rem] xl:top-[118px] hidden items-start gap-2.5 lg:flex">
            <svg
              viewBox="0 0 24 24"
              className="mt-[3px] h-5 w-5 text-ink/25"
              fill="none"
              aria-hidden="true"
            >
              <path d="M22 2 2 22" stroke="currentColor" strokeWidth="1" />
            </svg>
            <Telemetry />
          </div>

          <h1
            id="hero-heading"
            className="mx-auto max-w-[18ch] text-balance text-[2.375rem] leading-[1.08] tracking-[-0.022em] sm:text-[3rem] md:max-w-[52rem] md:text-[3.75rem] lg:text-[4.25rem] lg:leading-[1.05] xl:text-[4.75rem] xl:leading-[1.04]"
          >
            AI-native design + development partner for{" "}
            <em className="display-italic">
              startups &amp; SMEs.
            </em>
          </h1>

          {/* hairline under the headline */}
          <div
            aria-hidden="true"
            className="mt-3 hidden h-px w-full bg-gradient-to-r from-transparent via-ink/[0.09] to-transparent lg:block"
          />

          <p className="mx-auto mt-7 max-w-[29rem] text-pretty text-[14.5px] leading-[1.6] text-muted sm:text-[15.5px] lg:mt-9">
            Senior designers and engineers, sharper AI tooling, and
            production-ready products in weeks — not quarters.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row lg:mt-11">
            <a href="#start" className="btn btn-primary w-full sm:w-auto">
              Start a project
              <ArrowRight className="h-[13px] w-[13px]" />
            </a>
            <a href="#work" className="btn btn-ghost w-full sm:w-auto">
              See our work
            </a>
          </div>

          {/* global footprint */}
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-3.5 lg:mt-11">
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
                    className="h-[18px] w-[26px] rounded-[3px] border border-ink/10 object-cover shadow-[0_1px_2px_rgb(10_20_40/0.08)]"
                  />
                </li>
              ))}
            </ul>
            <p className="eyebrow">
              Worked with <span className="text-ink/70">5+ countries</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
