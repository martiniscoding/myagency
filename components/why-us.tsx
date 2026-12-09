import { comparison, siteConfig } from "@/lib/site";
import { CheckIcon, CrossIcon, LogoMark } from "./icons";

export function WhyUs() {
  return (
    <section
      id="why-us"
      aria-labelledby="why-us-heading"
      className="bg-haze py-20 lg:pb-28 lg:pt-24"
    >
      <div className="shell">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
          <h2
            id="why-us-heading"
            className="max-w-[34rem] text-[2rem] leading-[1.08] lg:text-[2.75rem] xl:text-[3.375rem]"
          >
            Built like it&apos;s ours.{" "}
            <em className="display-italic">Handed over like it&apos;s yours.</em>
          </h2>
          <p className="max-w-[21rem] text-[13px] leading-[1.65] text-muted lg:pt-3">
            Most agencies sell hours. We sell finished software you own — and
            run every project the way we&apos;d want ours run.
          </p>
        </div>

        {/* ---------------- comparison ---------------- */}
        <div className="mt-12 overflow-hidden rounded-[14px] border border-line bg-white shadow-card lg:mt-16">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">
              How working with {siteConfig.name} compares with a usual agency
            </caption>
            <thead>
              <tr className="grid grid-cols-1 md:table-row">
                <th scope="col" className="hidden md:table-cell md:w-[29%]">
                  <span className="sr-only">Area</span>
                </th>
                <th
                  scope="col"
                  className="hidden px-6 py-5 text-center text-[12.5px] font-normal text-muted md:table-cell md:w-[33%]"
                >
                  The usual agency
                </th>
                <th
                  scope="col"
                  className="flex items-center gap-2 bg-blue px-6 py-[17px] text-[12.5px] font-medium text-white md:table-cell md:w-[38%]"
                >
                  <span className="flex items-center gap-2">
                    <LogoMark className="h-[15px] w-[15px] text-white/90" />
                    Working with {siteConfig.name}
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr
                  key={row.label}
                  className="grid grid-cols-1 border-t border-line md:table-row"
                >
                  <th
                    scope="row"
                    className="px-6 pb-1 pt-6 text-left align-middle font-display text-[17px] font-semibold leading-tight text-ink md:px-7 md:py-6 lg:text-[19px] xl:text-[21px]"
                  >
                    {row.label}
                  </th>
                  <td className="px-6 py-3 align-middle md:px-6 md:py-7">
                    <span className="flex items-start gap-2.5">
                      <CrossIcon className="mt-[2px] h-[13px] w-[13px] shrink-0 text-muted-soft" />
                      <span className="max-w-[22rem] text-[12px] leading-[1.55] text-muted">
                        {row.usual}
                      </span>
                    </span>
                  </td>
                  <td className="bg-blue-mist px-6 py-4 align-middle md:px-6 md:py-7">
                    <span className="flex items-start gap-2.5">
                      <CheckIcon className="mt-[2px] h-[13px] w-[13px] shrink-0 text-blue" />
                      <span className="max-w-[23rem] text-[12px] font-medium leading-[1.55] text-ink-80">
                        {row.ours}
                      </span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
