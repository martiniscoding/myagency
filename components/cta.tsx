import { siteConfig } from "@/lib/site";
import { ArrowRight } from "./icons";

export function CTA() {
  return (
    <section id="start" aria-labelledby="cta-heading" className="bg-white pb-20 lg:pb-[60px]">
      <div className="shell">
        <div className="relative isolate overflow-hidden rounded-[16px] border border-blue/15 bg-blue-soft px-7 py-12 sm:px-10 lg:px-12 lg:pb-14 lg:pt-16 xl:px-[3.5rem] xl:pb-[64px] xl:pt-[76px]">
          {/* decorative field */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="dot-grid absolute inset-0 opacity-70 [mask-image:linear-gradient(to_right,transparent,#000_18%,#000_100%)]" />
            <svg
              viewBox="0 0 520 300"
              className="absolute -right-10 top-1/2 hidden h-[115%] w-[520px] -translate-y-1/2 text-blue/35 md:block"
              fill="none"
              aria-hidden="true"
            >
              <ellipse cx="300" cy="150" rx="248" ry="120" stroke="currentColor" strokeWidth="1" transform="rotate(-14 300 150)" />
              <ellipse cx="320" cy="150" rx="196" ry="86" stroke="currentColor" strokeWidth="1" transform="rotate(-20 320 150)" />
              <ellipse cx="340" cy="152" rx="140" ry="56" stroke="currentColor" strokeWidth="1" transform="rotate(-26 340 152)" />
            </svg>
          </div>

          <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
            <h2
              id="cta-heading"
              className="text-[2rem] leading-[1.08] lg:text-[3rem] xl:text-[3.75rem]"
            >
              Have an idea?
              <br />
              <em className="display-italic">Let&apos;s build it.</em>
            </h2>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href={siteConfig.booking} className="btn btn-ink">
                Start a project
                <ArrowRight className="h-[13px] w-[13px]" />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="btn btn-ghost"
              >
                {siteConfig.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
