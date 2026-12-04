import React from 'react';

export function BatikDivider({ className = '' }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-4 text-[#A67C2E] ${className}`}
      aria-hidden="true"
    >
      <span className="h-px flex-1 max-w-28 bg-gradient-to-r from-transparent to-[#A67C2E]/45" />
      <svg
        width="76"
        height="24"
        viewBox="0 0 76 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        {/* Central Bunga Melati (Malay Jasmine) & Kerawang Scrollwork */}
        <path
          d="M6 12C12 12 15 6 21 6C25 6 27 9 29 12C27 15 25 18 21 18C15 18 12 12 6 12Z"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeOpacity="0.7"
        />
        <path
          d="M70 12C64 12 61 6 55 6C51 6 49 9 47 12C49 15 51 18 55 18C61 18 64 12 70 12Z"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeOpacity="0.7"
        />
        <path
          d="M38 3C39.6 7.4 42.6 10.4 47 12C42.6 13.6 39.6 16.6 38 21C36.4 16.6 33.4 13.6 29 12C33.4 10.4 36.4 7.4 38 3Z"
          fill="currentColor"
          fillOpacity="0.16"
          stroke="currentColor"
          strokeWidth="1.15"
        />
        <circle cx="38" cy="12" r="2.2" fill="currentColor" />
        <circle cx="19" cy="12" r="1.4" fill="currentColor" fillOpacity="0.65" />
        <circle cx="57" cy="12" r="1.4" fill="currentColor" fillOpacity="0.65" />
      </svg>
      <span className="h-px flex-1 max-w-28 bg-gradient-to-l from-transparent to-[#A67C2E]/45" />
    </div>
  );
}

export function KerawangCorner({
  className = '',
  flipX = false,
  flipY = false,
}: {
  className?: string;
  flipX?: boolean;
  flipY?: boolean;
}) {
  const transform = `${flipX ? 'scaleX(-1)' : ''} ${flipY ? 'scaleY(-1)' : ''}`.trim();
  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 56 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`text-[#A67C2E] pointer-events-none select-none ${className}`}
      style={transform ? { transform } : undefined}
      aria-hidden="true"
    >
      <path
        d="M4 48V18C4 10.268 10.268 4 18 4H48"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeOpacity="0.55"
      />
      <path
        d="M10 42V20C10 14.477 14.477 10 20 10H42"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.35"
      />
      <path
        d="M16 16C20 16 23 19 23 23C19 23 16 20 16 16Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M16 16C16 12 19 9 23 9C23 13 20 16 16 16Z"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.6"
      />
      <path
        d="M16 16C12 16 9 19 9 23C13 23 16 20 16 16Z"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.6"
      />
      <circle cx="16" cy="16" r="1.8" fill="currentColor" />
    </svg>
  );
}

export function VenueRouteIllustration() {
  return (
    <div className="relative w-full overflow-hidden rounded-lg border border-[#8B6636]/20 bg-[#F3ECE0] p-4 sm:p-5">
      <div className="flex items-center justify-between gap-4 text-xs text-[#5A4030] mb-3">
        <span className="font-medium tracking-wide text-[#241710]">
          Prima Selayang · Batu Caves, Selangor
        </span>
        <span>Emerald Avenue Selayang</span>
      </div>
      <svg
        viewBox="0 0 460 190"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        role="img"
        aria-label="Schematic route map to Asiana Grand Hall Selayang at Emerald Avenue Selayang, Batu Caves"
      >
        {/* Subtle parchment grid */}
        <rect width="460" height="190" rx="6" fill="#FAF6EE" />
        <path
          d="M0 48H460M0 96H460M0 144H460M115 0V190M230 0V190M345 0V190"
          stroke="#8B6636"
          strokeOpacity="0.08"
          strokeWidth="1"
        />

        {/* Major highway curve: Jalan Kuching / Lebuhraya Selayang-Kepong */}
        <path
          d="M18 160 C 90 140, 145 110, 210 106 C 280 102, 345 78, 442 42"
          stroke="#8B6636"
          strokeOpacity="0.35"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M18 160 C 90 140, 145 110, 210 106 C 280 102, 345 78, 442 42"
          stroke="#FAF6EE"
          strokeWidth="1.2"
          strokeDasharray="6 6"
          strokeLinecap="round"
        />

        {/* Secondary road: Jalan PS11 (Prima Selayang) */}
        <path
          d="M210 106 L 238 56 L 308 46"
          stroke="#A67C2E"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Transit / Landmark Nodes */}
        <circle cx="96" cy="134" r="5" fill="#FAF6EE" stroke="#5A4030" strokeWidth="1.5" />
        <text x="52" y="153" fill="#5A4030" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
          Jalan Kuching / MRR2
        </text>

        <circle cx="378" cy="68" r="5" fill="#FAF6EE" stroke="#5A4030" strokeWidth="1.5" />
        <text x="342" y="88" fill="#5A4030" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
          KTM Batu Caves
        </text>

        <circle cx="210" cy="106" r="4.5" fill="#A67C2E" />
        <text x="150" y="124" fill="#5A4030" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
          Jalan PS11 Exit
        </text>

        {/* Destination Marker: Asiana Grand Hall Selayang */}
        <g transform="translate(308, 46)">
          <circle cx="0" cy="0" r="16" fill="#A67C2E" fillOpacity="0.14" />
          <circle cx="0" cy="0" r="7" fill="#7A5618" stroke="#FAF6EE" strokeWidth="2" />
        </g>
        <rect
          x="218"
          y="10"
          width="192"
          height="24"
          rx="4"
          fill="#241710"
        />
        <text
          x="314"
          y="25.5"
          textAnchor="middle"
          fill="#FAF6EE"
          fontSize="10.5"
          fontWeight="500"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Asiana Grand Hall · Block D-G-1
        </text>
      </svg>
    </div>
  );
}
