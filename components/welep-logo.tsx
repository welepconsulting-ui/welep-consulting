export function WelepLogoSVG({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 600" className={className} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Welep Consulting logo">
      {/* Orbit Ring representing global mobility networks */}
      <path
        d="M 140 210 A 185 185 0 1 1 450 190"
        fill="none"
        stroke="#00D4FF"
        strokeWidth="15"
        strokeLinecap="round"
        opacity="0.95"
      />
      <path
        d="M 118 290 A 190 190 0 0 1 125 210"
        fill="none"
        stroke="#00D4FF"
        strokeWidth="12"
        strokeLinecap="round"
        opacity="0.8"
      />

      {/* Left Stem & Diagonal of W (Navy Blue segment) */}
      <polygon points="120,200 185,200 270,450 205,450" fill="#0D2E5C" />
      <polygon points="205,450 270,450 320,300 255,300" fill="#0D2E5C" />

      {/* Right Stem of W - Premium Accent Grey Segment */}
      <polygon points="320,300 375,170 410,240 350,420" fill="#718096" />
      <polygon points="350,420 410,240 460,240 400,420" fill="#4A5568" opacity="0.8" />

      {/* Elegant airplane graphic slicing through W */}
      <g transform="translate(180, 160) rotate(10)">
        {/* Fuselage */}
        <path
          d="M 0,110 C 20,110 240,110 280,110 C 295,110 300,105 300,100 C 300,95 295,90 280,90 C 240,90 20,90 0,90 Z"
          fill="#0072C6"
        />
        {/* Tail fin */}
        <path d="M 10,95 L 45,50 L 60,50 L 40,95 Z" fill="#0D2E5C" />
        <path d="M 10,105 L 45,150 L 60,150 L 40,105 Z" fill="#0D2E5C" />
        {/* Dynamic sweep wing back */}
        <path d="M 140,90 L 195,5 L 225,5 L 180,90 Z" fill="#005691" />
        <path d="M 140,110 L 195,195 L 225,195 L 180,110 Z" fill="#005691" />
        {/* Jet Engines */}
        <rect x="155" y="45" width="22" height="8" rx="2" fill="#00D4FF" />
        <rect x="175" y="25" width="22" height="8" rx="2" fill="#00D4FF" />
        <rect x="155" y="145" width="22" height="8" rx="2" fill="#00D4FF" />
        <rect x="175" y="165" width="22" height="8" rx="2" fill="#00D4FF" />
      </g>
    </svg>
  )
}
