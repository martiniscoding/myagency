import { faqs, siteConfig } from "@/lib/site";

/**
 * FAQ: the questions on the left as a native disclosure list, with a
 * booking card alongside.
 *
 * The accordion is built on <details>/<summary> rather than React state, so
 * it needs no client bundle and keeps the browser's own keyboard and
 * screen-reader behaviour. The shared `name` makes the group exclusive —
 * opening one closes the rest — and in browsers that don't support it yet
 * the rows simply open independently.
 */
export function FAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-bone font-grotesk"
    >
      <div className="shell py-20 lg:py-[104px]">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-16 xl:gap-20">
          {/* ---------------- questions ---------------- */}
          <div>
            <h2
              id="faq-heading"
              className="max-w-[15ch] text-balance text-[2rem] font-bold leading-[1.06] tracking-[-0.03em] text-carbon sm:text-[2.5rem] lg:text-[48px]"
            >
              Questions founders ask before they book.
            </h2>

            <div className="mt-10 lg:mt-12">
              {faqs.map((faq, index) => (
                <div key={faq.question} className="faq-row">
                  <details name="faq" open={index === 0}>
                    <summary className="faq-summary">
                      {faq.question}
                      <span aria-hidden="true" className="faq-toggle" />
                    </summary>
                    <p className="faq-answer">{faq.answer}</p>
                  </details>
                </div>
              ))}
            </div>
          </div>

          {/* ---------------- booking card ---------------- */}
          <aside className="h-fit rounded-[16px] bg-white p-8 shadow-[0_1px_2px_rgb(17_19_16/0.04),0_18px_44px_-28px_rgb(17_19_16/0.25)]">
            <h3 className="text-[22px] font-bold leading-[1.2] tracking-[-0.02em] text-carbon">
              Still deciding?
            </h3>
            <p className="mt-3 text-[14.5px] leading-[1.6] text-carbon-60">
              Book a free 30-minute scoping call. Every project gets a written,
              fixed quote after it, so you know the price before anything
              starts.
            </p>
            <a
              href={siteConfig.booking}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-carbon mt-6 w-full"
            >
              Book a free call
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
