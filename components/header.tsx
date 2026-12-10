"use client";

import { useEffect, useState } from "react";
import { nav, siteConfig } from "@/lib/site";
import { ArrowRight, LogoTile } from "./icons";

/** Bar height, matching --nav-h. */
const NAV_H = 72;

/**
 * How the bar is backed, in the order you meet them scrolling down:
 *
 * clear — nothing has passed under the bar yet, so it carries no plate at
 *   all and the hero's sky runs unbroken to the top of the page.
 * glass — the hero is sliding under it. A white plate here would saw the sky
 *   off at the bar, so instead it goes to glass: mostly transparent, and
 *   leaning on blur to keep the headline from colliding with the nav.
 * plate — past the sky, over the white page, where the bar needs to be a
 *   solid surface of its own.
 */
type Backing = "clear" | "glass" | "plate";

export function Header() {
  const [open, setOpen] = useState(false);
  const [backing, setBacking] = useState<Backing>("clear");

  useEffect(() => {
    /* Where the bar hands over to its solid plate, in page coordinates.
       Measured rather than guessed, since the sky's height is a clamp on the
       viewport width. The hand-off is set four fifths of the way down the
       sky, where its fade has washed most of the blue out: both backings
       look near enough the same there for the swap to pass unnoticed. */
    let handover = NAV_H + 8;

    const measure = () => {
      const sky = document.querySelector(".hero-sky");
      if (sky) {
        const box = sky.getBoundingClientRect();
        handover = box.top + window.scrollY + box.height * 0.8;
      }
    };

    const update = () => {
      const y = window.scrollY;
      setBacking(y + NAV_H > handover ? "plate" : y > 8 ? "glass" : "clear");
    };

    const onResize = () => {
      measure();
      update();
    };

    measure();
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`no-print sticky top-0 z-50 w-full border-b transition-colors duration-300 ${
        open || backing === "plate"
          ? "border-line bg-white/85 backdrop-blur-xl"
          : backing === "glass"
            ? "border-transparent bg-sky-glass backdrop-blur-[16px] backdrop-saturate-150"
            : "border-transparent bg-transparent"
      }`}
    >
      <div className="shell">
        <div className="relative flex h-[var(--nav-h)] items-center justify-between">
          <a
            href="#top"
            className="flex items-center gap-3"
            aria-label={`${siteConfig.name} — home`}
          >
            <LogoTile className="h-[26px] w-[26px] text-blue" />
            <span className="font-mono text-[14px] font-bold tracking-[0.16em] text-ink">
              {siteConfig.name}
            </span>
          </a>

          <nav
            aria-label="Primary"
            className="absolute left-1/2 hidden -translate-x-1/2 md:block"
          >
            <ul className="flex items-center gap-9">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="relative text-[13.5px] text-ink-60 transition-colors hover:text-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#start"
              className="btn btn-primary hidden h-10 px-5 text-[13.5px] sm:inline-flex"
            >
              Start a project
              <ArrowRight className="h-[13px] w-[13px]" />
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink md:hidden"
            >
              <svg
                viewBox="0 0 20 20"
                className="h-4 w-4"
                fill="none"
                aria-hidden="true"
              >
                {open ? (
                  <path
                    d="M5 5l10 10M15 5L5 15"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                ) : (
                  <path
                    d="M3 6h14M3 13h14"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div
        id="mobile-nav"
        hidden={!open}
        className="border-t border-line bg-white/95 backdrop-blur-xl md:hidden"
      >
        <nav aria-label="Mobile" className="shell py-4">
          <ul className="flex flex-col">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-[15px] text-ink-60"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-3">
              <a
                href="#start"
                onClick={() => setOpen(false)}
                className="btn btn-primary w-full"
              >
                Start a project
                <ArrowRight className="h-[13px] w-[13px]" />
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
