import type { ArchivalSvgVariant } from '../data/archiveWorks';

interface ArchivalPlateSvgProps {
  variant: ArchivalSvgVariant;
  className?: string;
}

export function ArchivalPlateSvg({ variant, className = '' }: ArchivalPlateSvgProps) {
  if (variant === 'draped-portrait') {
    return (
      <svg
        viewBox="0 0 400 400"
        className={`w-full h-full ${className}`}
        role="img"
        aria-label="Abstract draped monochrome paper collage"
      >
        <defs>
          <filter id="mallow-tear-1" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.032"
              numOctaves="4"
              seed="14"
              result="noise"
            />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="16" />
          </filter>
          <linearGradient id="drape-ink" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1b2024" />
            <stop offset="48%" stopColor="#586066" />
            <stop offset="100%" stopColor="#c9ced1" />
          </linearGradient>
          <radialGradient id="blush-wash" cx="56%" cy="44%" r="36%">
            <stop offset="0%" stopColor="#d8c3ba" stopOpacity="0.85" />
            <stop offset="65%" stopColor="#a9b0b4" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="fold-dark" x1="0%" y1="10%" x2="80%" y2="100%">
            <stop offset="0%" stopColor="#232a2e" stopOpacity="0.92" />
            <stop offset="60%" stopColor="#434b50" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#e8e5e1" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <rect width="400" height="400" fill="#ffffff" />
        <g filter="url(#mallow-tear-1)">
          {/* Outer torn tissue silhouette */}
          <path
            d="M118 258 C102 222, 128 178, 162 150 C196 122, 244 108, 274 128 C298 145, 294 188, 276 226 C258 264, 232 292, 196 296 C158 300, 134 282, 118 258 Z"
            fill="#d9dadb"
            opacity="0.72"
          />
          {/* Deep slate inner drape */}
          <path
            d="M148 166 C168 128, 212 118, 238 142 C258 160, 248 214, 224 252 C202 286, 178 292, 160 278 C144 264, 132 198, 148 166 Z"
            fill="url(#fold-dark)"
          />
          {/* Luminous ivory cut paper drape overlay */}
          <path
            d="M170 144 C196 130, 226 146, 224 184 C222 222, 194 268, 172 282 C152 260, 148 206, 170 144 Z"
            fill="#f5f4f1"
            opacity="0.9"
          />
          {/* Warm blush tonal wash */}
          <ellipse cx="222" cy="182" rx="56" ry="52" fill="url(#blush-wash)" />
          {/* Secondary dark graphite tear edge */}
          <path
            d="M210 132 C232 126, 258 144, 252 174 C246 202, 226 218, 214 210 C206 196, 200 154, 210 132 Z"
            fill="url(#drape-ink)"
            opacity="0.65"
          />
          {/* Delicate charcoal contour lines */}
          <path
            d="M216 148 C222 158, 224 172, 218 184 C214 192, 208 198, 202 200"
            fill="none"
            stroke="#16181a"
            strokeWidth="2.2"
            opacity="0.7"
          />
          <circle cx="226" cy="164" r="3" fill="#181a1c" opacity="0.65" />
          <path
            d="M118 242 C148 214, 194 196, 266 206"
            fill="none"
            stroke="#2a2f33"
            strokeWidth="1.2"
            opacity="0.32"
          />
        </g>
      </svg>
    );
  }

  if (variant === 'lavender-silk') {
    return (
      <svg
        viewBox="0 0 400 400"
        className={`w-full h-full ${className}`}
        role="img"
        aria-label="Translucent folded plum and lavender silk ribbon study"
      >
        <defs>
          <filter id="mallow-silk-grain" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.045"
              numOctaves="3"
              seed="27"
              result="noise"
            />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="9" />
          </filter>
          <linearGradient id="silk-upper" x1="0%" y1="0%" x2="100%" y2="85%">
            <stop offset="0%" stopColor="#9c7fa8" stopOpacity="0.82" />
            <stop offset="42%" stopColor="#c9aecf" stopOpacity="0.66" />
            <stop offset="100%" stopColor="#6a3b75" stopOpacity="0.92" />
          </linearGradient>
          <linearGradient id="silk-lower" x1="10%" y1="15%" x2="90%" y2="100%">
            <stop offset="0%" stopColor="#bfa6c4" stopOpacity="0.72" />
            <stop offset="55%" stopColor="#89598d" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#582c61" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="silk-sheen" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f7eef8" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#f7eef8" stopOpacity="0" />
            <stop offset="100%" stopColor="#4c2352" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        <rect width="400" height="400" fill="#ffffff" />
        <g filter="url(#mallow-silk-grain)">
          {/* Upper trailing silk fold */}
          <path
            d="M114 154 C146 138, 198 158, 236 176 C268 190, 294 188, 306 196 C292 214, 256 218, 218 202 C180 186, 134 196, 108 178 C100 172, 102 160, 114 154 Z"
            fill="url(#silk-upper)"
          />
          {/* Lower sweeping silk fold */}
          <path
            d="M150 188 C184 198, 224 224, 254 252 C276 272, 292 288, 286 300 C272 308, 244 294, 216 266 C188 238, 162 216, 136 202 Z"
            fill="url(#silk-lower)"
          />
          {/* Subtle central knot highlight */}
          <path
            d="M126 160 C158 154, 198 174, 232 192 C214 202, 174 192, 136 178 Z"
            fill="url(#silk-sheen)"
          />
          {/* Fine woven crease lines */}
          <path
            d="M118 164 C162 168, 218 188, 288 198"
            fill="none"
            stroke="#592e63"
            strokeWidth="1.2"
            opacity="0.38"
          />
          <path
            d="M156 196 C198 220, 240 258, 274 292"
            fill="none"
            stroke="#f0e1f2"
            strokeWidth="1.1"
            opacity="0.45"
          />
          <path
            d="M188 194 C218 214, 248 242, 280 282"
            fill="none"
            stroke="#441f4c"
            strokeWidth="1"
            opacity="0.34"
          />
        </g>
      </svg>
    );
  }

  if (variant === 'umber-study') {
    return (
      <svg
        viewBox="0 0 600 800"
        preserveAspectRatio="xMidYMid slice"
        className={`w-full h-full ${className}`}
        role="img"
        aria-label="Warm umber monotype ink study"
      >
        <defs>
          <filter id="umber-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.65"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncA type="table" tableValues="0 0.08" />
            </feComponentTransfer>
          </filter>
          <linearGradient id="umber-base" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1c241b" />
            <stop offset="28%" stopColor="#352a20" />
            <stop offset="68%" stopColor="#4f3b2b" />
            <stop offset="100%" stopColor="#1d1814" />
          </linearGradient>
          <radialGradient id="umber-light" cx="50%" cy="46%" r="44%">
            <stop offset="0%" stopColor="#e5cfa9" stopOpacity="0.68" />
            <stop offset="45%" stopColor="#9d7448" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#261c14" stopOpacity="0" />
          </radialGradient>
          <filter id="soft-blur">
            <feGaussianBlur stdDeviation="24" />
          </filter>
        </defs>
        <rect width="600" height="800" fill="url(#umber-base)" />
        <ellipse cx="300" cy="368" rx="220" ry="260" fill="url(#umber-light)" />
        <g filter="url(#soft-blur)" opacity="0.5">
          <rect x="242" y="190" width="116" height="310" fill="#f0dfb9" />
          <path d="M180 560 Q300 470 420 560 L460 720 L140 720 Z" fill="#18130f" />
        </g>
        <g opacity="0.22" stroke="#f3e8d2" fill="none" strokeWidth="1.2">
          <path d="M300 660 L300 290" />
          <path d="M300 480 Q245 430 220 390" />
          <path d="M300 430 Q358 380 388 335" />
          <path d="M300 375 Q260 335 244 295" />
          <path d="M300 345 Q342 308 360 272" />
        </g>
        <rect width="600" height="800" filter="url(#umber-grain)" opacity="0.8" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 600 800"
      preserveAspectRatio="xMidYMid slice"
      className={`w-full h-full ${className}`}
      role="img"
      aria-label="Monochrome slate winter aperture print"
    >
      <defs>
        <filter id="slate-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.72"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="table" tableValues="0 0.09" />
          </feComponentTransfer>
        </filter>
        <linearGradient id="slate-bg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1b1c1d" />
          <stop offset="52%" stopColor="#2c3034" />
          <stop offset="100%" stopColor="#111213" />
        </linearGradient>
        <radialGradient id="slate-orb" cx="50%" cy="42%" r="36%">
          <stop offset="0%" stopColor="#e6e9ec" stopOpacity="0.62" />
          <stop offset="45%" stopColor="#8f98a0" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#1b1c1d" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="600" height="800" fill="url(#slate-bg)" />
      <circle cx="300" cy="340" r="210" fill="url(#slate-orb)" />
      <g fill="#f0f2f3" opacity="0.16">
        <ellipse cx="230" cy="230" rx="28" ry="42" transform="rotate(-18 230 230)" />
        <ellipse cx="366" cy="285" rx="34" ry="22" transform="rotate(24 366 285)" />
        <ellipse cx="292" cy="402" rx="46" ry="30" transform="rotate(-8 292 402)" />
        <ellipse cx="222" cy="512" rx="24" ry="38" transform="rotate(14 222 512)" />
        <ellipse cx="362" cy="560" rx="36" ry="26" transform="rotate(-22 362 560)" />
      </g>
      <rect width="600" height="800" filter="url(#slate-grain)" opacity="0.85" />
    </svg>
  );
}
