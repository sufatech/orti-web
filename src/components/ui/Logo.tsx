import React from "react";

interface LogoProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
}

/** Brand mark colors (A2): the same on every background. */
export const BRAND_PURPLE = "#630ED4";
export const BRAND_CREAM = "#FFF3DF";
/** The A2 mark on a 1024 canvas: open ring + dot. */
export const MARK_RING = "M711.9,519.0 A200,200 0 1 1 505.0,312.1";
export const MARK_DOT = { cx: 653.4, cy: 370.6, r: 58 };

/** The A2 mark tile: open ring + dot on purple, 1024 canvas scaled to 88. */
function MarkTile() {
  return (
    <>
      <rect x="6" y="6" width="88" height="88" rx="20" fill={BRAND_PURPLE} />
      <g transform="translate(6 6) scale(0.0859375)">
        <path
          d={MARK_RING}
          fill="none"
          stroke={BRAND_CREAM}
          strokeWidth="100"
          strokeLinecap="round"
        />
        <circle {...MARK_DOT} fill={BRAND_CREAM} />
      </g>
    </>
  );
}

/**
 * The Orti logo: the ONE source for the logo on the site (nav, footer,
 * invite page). A2 lockup: purple mark tile + "orti" wordmark in
 * currentColor. To change the logo, change only this file (and re-run
 * scripts/brand-assets.mjs for the icons and the OG image).
 */
export function Logo({ className = "h-6 w-auto", ...props }: LogoProps) {
  return (
    <svg
      viewBox="6 6 270 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Orti"
      role="img"
      {...props}
    >
      <MarkTile />
      <g
        transform="translate(92,-50)"
        fill="none"
        stroke="currentColor"
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* o */}
        <circle cx="56" cy="106.5" r="18" transform="rotate(-90 56 106.5)" />
        {/* r: stem + arm */}
        <path d="M95,124.5 L95,100 C95,91 103,88 114,88.5" />
        {/* t: stem + bottom curl */}
        <path d="M133,73 L133,114 C133,122 143,124.5 152,124" />
        {/* t: crossbar */}
        <line x1="133" y1="88" x2="152" y2="88" />
        {/* i: stem */}
        <line x1="175.5" y1="89" x2="175.5" y2="124.5" />
        {/* i: dot */}
        <circle cx="176" cy="73.5" r="7.3" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}
