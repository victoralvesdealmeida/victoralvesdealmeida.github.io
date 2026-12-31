import type { SVGProps } from "react";

export function GitHubMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

export function LinkedInMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const BRAND_MONITOR =
  "M14.5 10H49.5A8 8 0 0 1 57.5 18V40A8 8 0 0 1 49.5 48H36V52H43.4A2.6 2.6 0 0 1 46 54.6A2.6 2.6 0 0 1 43.4 57.2H20.6A2.6 2.6 0 0 1 18 54.6A2.6 2.6 0 0 1 20.6 52H28V48H14.5A8 8 0 0 1 6.5 40V18A8 8 0 0 1 14.5 10Z";
const BRAND_PROMPT = "M22 22 29 27.8 22 33.6";
const BRAND_SCANLINES = "M13.5 20.2H50.5M13.5 24.8H50.5M13.5 29.4H50.5M13.5 34H50.5M13.5 38.6H50.5";
const BRAND_STAR = "M0 -5.6Q1.3 -1.3 5.6 0Q1.3 1.3 0 5.6Q-1.3 1.3 -5.6 0Q-1.3 -1.3 0 -5.6Z";

export function BrandMark({ id, ...props }: SVGProps<SVGSVGElement> & { id: string }) {
  const bodyId = `brand-body-${id}`;
  const rimId = `brand-rim-${id}`;
  const screenId = `brand-screen-${id}`;
  const bloomId = `brand-bloom-${id}`;
  const screenClipId = `brand-screen-clip-${id}`;

  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" {...props}>
      <defs>
        <linearGradient id={bodyId} x1="10" y1="8" x2="54" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#166A87" />
          <stop offset="0.45" stopColor="#0A4B63" />
          <stop offset="1" stopColor="#04293D" />
        </linearGradient>
        <linearGradient id={rimId} x1="7" y1="10" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#00E5A0" />
          <stop offset="0.5" stopColor="#00A878" />
          <stop offset="1" stopColor="#38E4FF" />
        </linearGradient>
        <linearGradient id={screenId} x1="16" y1="16" x2="48" y2="41" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#03283D" />
          <stop offset="1" stopColor="#01121D" />
        </linearGradient>
        <radialGradient id={bloomId} cx="27" cy="26" r="21" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#00E5A0" stopOpacity="0.22" />
          <stop offset="0.6" stopColor="#38E4FF" stopOpacity="0.08" />
          <stop offset="1" stopColor="#38E4FF" stopOpacity="0" />
        </radialGradient>
        <clipPath id={screenClipId}>
          <rect x="12" y="15" width="40" height="26" rx="4.2" />
        </clipPath>
      </defs>

      {/* off-register pop echo */}
      <path d={BRAND_MONITOR} fill="#38E4FF" transform="translate(3.2 2.6)" />

      {/* CRT monitor + stand */}
      <path
        d={BRAND_MONITOR}
        fill={`url(#${bodyId})`}
        stroke={`url(#${rimId})`}
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* screen */}
      <rect x="12" y="15" width="40" height="26" rx="4.2" fill={`url(#${screenId})`} />
      <g clipPath={`url(#${screenClipId})`}>
        <rect x="12" y="15" width="40" height="26" fill={`url(#${bloomId})`} />
      </g>
      <rect
        x="12"
        y="15"
        width="40"
        height="26"
        rx="4.2"
        stroke="#E0F7FA"
        strokeOpacity="0.28"
        strokeWidth="0.9"
      />
      <path d={BRAND_SCANLINES} stroke="#38E4FF" strokeOpacity="0.09" strokeWidth="1" />

      {/* terminal prompt >_ */}
      <path
        d={BRAND_PROMPT}
        stroke="#01121D"
        strokeWidth="8.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={BRAND_PROMPT}
        stroke="#38E4FF"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect className="brand__cursor" x="32.2" y="31.4" width="9.6" height="4.4" rx="1.4" fill="#00E5A0" />

      {/* chin details: power LED + vents */}
      <circle cx="17.6" cy="44.6" r="1.55" fill="#00E5A0" />
      <path
        d="M42 43.1h4.8M42 45.3h4.8"
        stroke="#E0F7FA"
        strokeOpacity="0.42"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* pop star sticker */}
      <g transform="translate(52.4 11.4)">
        <path
          d={BRAND_STAR}
          fill="#38E4FF"
          transform="translate(1.5 1.4)"
          stroke="#021B2E"
          strokeWidth="1.8"
          strokeLinejoin="round"
          paintOrder="stroke"
        />
        <path
          d={BRAND_STAR}
          fill="#F2FFFC"
          stroke="#021B2E"
          strokeWidth="1.8"
          strokeLinejoin="round"
          paintOrder="stroke"
        />
      </g>
    </svg>
  );
}

export function AsteriskMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" {...props}>
      <g stroke="currentColor" strokeWidth="14" strokeLinecap="round">
        <path d="M50 8v84" />
        <path d="M13.6 29l72.8 42" />
        <path d="M86.4 29L13.6 71" />
      </g>
    </svg>
  );
}

export function ArrowRightMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowUpRightMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M7 17L17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}
