import type { CSSProperties } from "react";

type Orbit = {
  /** Orbit diameter in px, before the plane is squashed. */
  d: number;
  /** Tilt of the orbital plane. */
  tilt: number;
  /** Vertical squash — how edge-on the orbit is seen. */
  squash: number;
  /** Seconds for one full revolution. */
  dur: number;
  /** Where the planet sits when the animation is paused or frozen. */
  start: number;
  delay: number;
  reverse?: boolean;
  /** Planet diameter in px. */
  p: number;
  dashed?: boolean;
  planet: string;
};

const ORBITS: Orbit[] = [
  {
    d: 470,
    tilt: -14,
    squash: 0.34,
    dur: 34,
    start: 20,
    delay: -6,
    p: 10,
    planet: "bg-blue shadow-[0_0_0_6px_rgba(43,85,245,0.13)]",
  },
  {
    d: 700,
    tilt: -10,
    squash: 0.38,
    dur: 52,
    start: 135,
    delay: -20,
    p: 7,
    dashed: true,
    planet: "bg-ink/35",
  },
  {
    d: 960,
    tilt: -16,
    squash: 0.32,
    dur: 72,
    start: 250,
    delay: -38,
    p: 13,
    planet: "bg-blue-soft border border-blue/55",
  },
  {
    d: 1150,
    tilt: -12,
    squash: 0.36,
    dur: 96,
    start: 310,
    delay: -12,
    reverse: true,
    p: 6,
    planet: "bg-blue/70",
  },
];

/**
 * Decorative orbital system centred on the hero headline: faint elliptical
 * tracks with a planet travelling each one. Pure CSS — no JS, no layout cost,
 * and every planet freezes when the visitor asks for reduced motion.
 */
export function SolarSystem() {
  return (
    <div
      aria-hidden="true"
      className="solar pointer-events-none scale-[0.46] sm:scale-[0.62] md:scale-[0.78] lg:scale-90 xl:scale-100"
    >
      {/* tracks */}
      <svg
        viewBox="-800 -450 1600 900"
        className="absolute inset-0 h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        {ORBITS.map((o) => (
          <ellipse
            key={o.d}
            cx="0"
            cy="0"
            rx={o.d / 2}
            ry={(o.d / 2) * o.squash}
            transform={`rotate(${o.tilt})`}
            stroke="#2b55f5"
            strokeOpacity={o.dashed ? 0.3 : 0.22}
            strokeWidth="1"
            strokeDasharray={o.dashed ? "2 8" : undefined}
          />
        ))}
      </svg>

      {/* planets */}
      {ORBITS.map((o) => (
        <div
          key={o.d}
          className="orbit-plane"
          style={
            {
              "--tilt": `${o.tilt}deg`,
              "--squash": o.squash,
              "--unsquash": 1 / o.squash,
              "--d": `${o.d}px`,
              "--p": `${o.p}px`,
              "--dur": `${o.dur}s`,
              "--delay": `${o.delay}s`,
              "--start": `${o.start}deg`,
              "--dir": o.reverse ? "reverse" : "normal",
            } as CSSProperties
          }
        >
          <div className="orbit-spin">
            <div className="orbit-fix">
              <span
                className={`block h-full w-full rounded-full ${o.planet}`}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
