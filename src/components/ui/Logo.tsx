import React from "react";

interface LogoProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
  /** Draw the "o" once on load (nav only). */
  draw?: boolean;
}

/**
 * The Orti wordmark: the ONE source for the logo on the site (nav, footer,
 * invite page). To change the logo, change only this file.
 */
export function Logo({ className = "h-6 w-auto", draw = false, ...props }: LogoProps) {
  return (
    <svg
      viewBox="25 64 162 70"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Orti"
      role="img"
      {...props}
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* o */}
        <circle cx="56" cy="106.5" r="18" transform="rotate(-90 56 106.5)" className={draw ? "orti-logo-draw" : undefined} />
        {/* r: stem + arm */}
        <path d="M95,124.5 L95,100 C95,91 103,88 114,88.5" />
        {/* t: stem + bottom curl */}
        <path d="M133,73 L133,114 C133,122 143,124.5 152,124" />
        {/* t: crossbar */}
        <line x1="133" y1="88" x2="152" y2="88" />
        {/* i: stem */}
        <line x1="175.5" y1="89" x2="175.5" y2="124.5" />
        {/* i: dot */}
        <circle cx="176" cy="73.5" r="6.8" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}
