import Image, { type StaticImageData } from "next/image";

import { testimonials } from "@/lib/site";
import mark from "@/public/people/mark-visentin.png";
import risabh from "@/public/people/risabh.png";
import sreyash from "@/public/people/sreyash-gupta.png";

/**
 * Client quotes, one card each.
 *
 * The quote leads and the name sits beneath it, divided by a hairline. No
 * quote glyph — real quotation marks do that job without the decoration that
 * dates a testimonial card.
 *
 * Portraits are keyed by testimonial id. Next needs a literal path to
 * statically import an image, so they live here rather than in lib/site.ts;
 * anyone without one falls back to a monogram.
 */
const PORTRAITS: Record<string, StaticImageData> = {
  "sreyash-gupta": sreyash,
  risabh,
  "mark-visentin": mark,
};

export function Testimonial() {
  return (
    <section
      aria-labelledby="testimonial-heading"
      className="bg-haze py-20 lg:py-28"
    >
      <div className="shell">
        <h2
          id="testimonial-heading"
          className="text-[2rem] leading-[1.06] lg:text-[2.75rem] xl:text-[3.25rem]"
        >
          People who trusted us
        </h2>

        <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-6">
          {testimonials.map((item) => {
            const portrait = PORTRAITS[item.id];

            return (
              <li key={item.id} className="flex">
                <figure
                  className="
                    flex flex-1 flex-col rounded-[20px]
                    bg-gradient-to-b from-white to-white/40
                    p-7 sm:p-8
                    ring-1 ring-ink/[0.07]
                    shadow-[0_1px_2px_rgb(10_20_40/0.04),0_20px_44px_-26px_rgb(10_20_40/0.3)]
                  "
                >
                  <blockquote className="flex-1">
                    <p className="text-pretty text-[16.5px] font-medium leading-[1.65] tracking-[-0.005em] text-ink sm:text-[17px]">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </blockquote>

                  <div
                    aria-hidden="true"
                    className="my-6 h-px bg-gradient-to-r from-line to-transparent"
                  />

                  {/* figcaption is valid as the figure's first or last child. */}
                  <figcaption className="flex items-center gap-3.5">
                    {portrait ? (
                      <Image
                        src={portrait}
                        alt=""
                        width={48}
                        height={48}
                        sizes="48px"
                        className="h-12 w-12 shrink-0 rounded-full ring-1 ring-ink/10"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-soft text-[17px] font-semibold text-blue ring-1 ring-ink/10"
                      >
                        {item.name.charAt(0)}
                      </span>
                    )}
                    <div className="min-w-0">
                      <p className="truncate text-[15px] font-semibold leading-tight tracking-[-0.01em] text-ink">
                        {item.name}
                      </p>
                      <p className="mt-1 text-[13px] leading-tight text-muted">
                        {item.role}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
