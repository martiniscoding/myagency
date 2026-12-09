import { plans } from "@/lib/site";
import { CheckIcon } from "./icons";

export function Pricing() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="bg-gradient-to-b from-haze via-white to-white py-20 lg:py-28"
    >
      <div className="shell">
        <div className="text-center">
          <h2
            id="pricing-heading"
            className="text-balance text-[2rem] leading-[1.06] lg:text-[2.75rem] xl:text-[3.375rem]"
          >
            Clear scopes. Clear prices.
          </h2>
          <p className="mx-auto mt-5 max-w-[27rem] text-pretty text-[13px] leading-[1.65] text-muted">
            Every engagement starts with a fixed scope. Pick the shape that fits
            your stage.
          </p>
        </div>

        {/* Two subgrid rows keep every card's button row and "What's
            Included" panel on the same baseline, whatever the copy length. */}
        <ul className="mt-12 grid list-none grid-cols-1 grid-rows-[auto_1fr] gap-5 p-0 sm:grid-cols-2 lg:mt-14 xl:grid-cols-4">
          {plans.map((plan) => (
            <li
              key={plan.id}
              className={`row-span-2 grid gap-0 overflow-hidden rounded-[14px] bg-white sm:grid-rows-subgrid ${
                plan.featured
                  ? "border-[1.5px] border-blue shadow-pop"
                  : "border border-line shadow-card"
              }`}
            >
              <article
                aria-labelledby={`plan-${plan.id}`}
                className="row-span-2 grid gap-0 sm:grid-rows-subgrid"
              >
                {/* Top panel: name, price, call to action */}
                <div
                  className={`flex flex-col p-6 lg:p-7 ${
                    plan.featured ? "bg-blue-mist" : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3
                      id={`plan-${plan.id}`}
                      className="font-sans text-[17px] font-semibold tracking-[-0.015em] text-ink"
                    >
                      {plan.name}
                    </h3>
                    {plan.badge ? (
                      <span className="shrink-0 rounded-full bg-blue px-2.5 py-1 font-mono text-[8.5px] font-semibold tracking-[0.12em] text-white">
                        {plan.badge}
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-2.5 text-[12px] leading-[1.55] text-muted">
                    {plan.summary}
                  </p>

                  <div className="mt-auto pt-7">
                    {plan.pricePrefix ? (
                      <p className="text-[11.5px] text-muted-soft">
                        {plan.pricePrefix}
                      </p>
                    ) : null}
                    <p className="mt-1.5 font-sans text-[30px] font-semibold leading-none tracking-[-0.03em] text-ink xl:text-[34px]">
                      {plan.price}
                    </p>

                    <a
                      href={plan.href}
                      className={`btn mt-6 w-full ${
                        plan.featured ? "btn-primary" : "btn-ink"
                      }`}
                    >
                      {plan.cta}
                    </a>
                  </div>
                </div>

                {/* Lower panel: what's included, then the timeline */}
                <div className="flex flex-col border-t border-line bg-haze p-6 lg:p-7">
                  <h4 className="font-display text-[19px] font-semibold tracking-[-0.02em] text-ink">
                    What&apos;s Included
                  </h4>

                  <ul className="mt-5 flex list-none flex-col gap-3 p-0">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <CheckIcon className="mt-[3px] h-[13px] w-[13px] shrink-0 text-blue" />
                        <span className="text-[12px] leading-[1.5] text-ink-60">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {plan.link ? (
                    <a
                      href={plan.link.href}
                      className="mt-6 self-start text-[12px] leading-[1.5] text-ink underline underline-offset-4 transition-colors hover:text-blue"
                    >
                      {plan.link.label}
                    </a>
                  ) : null}

                  {plan.note ? (
                    <p className="mt-6 text-[11.5px] leading-[1.6] text-muted-soft">
                      {plan.note}
                    </p>
                  ) : null}

                  {plan.timeline ? (
                    <div className="mt-auto pt-10">
                      <h4 className="font-display text-[19px] font-semibold tracking-[-0.02em] text-ink">
                        Timeline
                      </h4>
                      <p className="mt-3 text-[12px] leading-[1.5] text-ink underline underline-offset-4">
                        {plan.timeline}
                      </p>
                    </div>
                  ) : null}
                </div>
              </article>
            </li>
          ))}
        </ul>

        <p className="mt-14 text-center text-[11.5px] leading-[1.6] text-muted-soft lg:mt-20">
          Need something in between? Every project gets a written, fixed quote
          after a free 30-minute scoping call.
        </p>
      </div>
    </section>
  );
}
