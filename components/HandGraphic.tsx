import type { SVGProps } from "react";

export default function HandGraphic(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 320 400" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <defs>
        <linearGradient id="hand-skin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fed7aa" />
          <stop offset="55%" stopColor="#fcd4b3" />
          <stop offset="100%" stopColor="#f0b48c" />
        </linearGradient>
        <linearGradient id="hand-shadow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f9c69c" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#e18c5f" stopOpacity="0.65" />
        </linearGradient>
      </defs>
      <g filter="url(#hand-glow)">
        <path
          d="M60 340c6-48 28-74 58-100 14-12 28-24 39-39 8-12 11-20 10-32-.6-13-5-22-4-34 1-9 6-16 14-18 6-2 13 1 16 7 4 7 4 17 4 24 0 4 2 7 5 8 3 2 7 0 9-4 2-4 2-10 2-15 0-9 4-18 11-22 6-4 14-3 19 2s8 12 9 19c1 9-1 18-2 27 0 5 3 9 7 11 5 1 9-1 12-5 5-7 8-16 13-23 4-5 10-9 17-8 7 1 12 8 13 15 1 11-4 21-8 31-7 18-17 36-31 49-19 19-44 30-66 45-10 6-19 13-28 21-16 15-30 32-40 52-4 7-9 15-16 19-12 7-28 3-38-6-10-9-15-23-14-36z"
          fill="url(#hand-skin)"
        />
        <path
          d="M103 279c12-11 25-22 36-35 9-11 17-23 18-38 1-12-3-25-2-37 1-7 3-13 8-18 4-4 10-5 15-2 5 3 7 9 8 15 0 8-2 16-2 24 0 5 4 9 9 10 5 1 9-2 12-6 5-7 6-16 7-24 1-7 3-14 9-18 5-4 12-4 17 0s7 10 8 16c1 12-3 24-7 35-8 22-19 42-36 58-17 16-38 27-57 40-12 8-24 16-34 27-7 7-13 14-18 23-3 6-6 12-12 15-10 6-24 4-33-3-9-7-14-19-14-30 0-12 5-23 10-34 9-20 21-39 35-56z"
          fill="url(#hand-shadow)"
        />
      </g>
      <defs>
        <filter id="hand-glow" x="0" y="120" width="340" height="260" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
    </svg>
  );
}
