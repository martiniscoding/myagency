import type { SVGProps } from "react";

export function LogoMark({
  className = "",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
      {...props}
    >
      <circle
        cx="12"
        cy="12"
        r="7.25"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="11"
        ry="4.25"
        stroke="currentColor"
        strokeWidth="1.25"
        transform="rotate(-27 12 12)"
        opacity="0.85"
      />
      <circle cx="12" cy="12" r="2.4" fill="currentColor" opacity="0.9" />
    </svg>
  );
}

/**
 * The full logo lockup mark: the same artwork as the browser tab icon
 * (public/icon.svg) — rounded blue tile, white orbit mark.
 * Keep the two in sync if either changes.
 */
export function LogoTile({
  className = "",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
      className={className}
      {...props}
    >
      <rect width="64" height="64" rx="14" fill="currentColor" />
      <g fill="none" stroke="#ffffff" strokeWidth="3.4">
        <circle cx="32" cy="32" r="19" />
        <ellipse
          cx="32"
          cy="32"
          rx="29"
          ry="11"
          strokeWidth="2.6"
          transform="rotate(-27 32 32)"
        />
      </g>
      <circle cx="32" cy="32" r="6.8" fill="#ffffff" />
    </svg>
  );
}

export function ArrowRight({
  className = "",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
      {...props}
    >
      <path
        d="M2.5 8h11m0 0L9.25 3.75M13.5 8l-4.25 4.25"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Double chevron, for the inset tile on the primary CTA. Heavier stroke
 * than ArrowRight: it sits small inside the tile and needs the weight to
 * hold up against the button's label.
 */
export function ChevronsRight({
  className = "",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
      {...props}
    >
      <path
        d="M3.5 3.75 7.75 8 3.5 12.25M8.75 3.75 13 8l-4.25 4.25"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CheckIcon({
  className = "",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
      {...props}
    >
      <path
        d="M3 8.5 6.25 11.75 13 5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CrossIcon({
  className = "",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
      {...props}
    >
      <path
        d="M4 4l8 8M12 4l-8 8"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
