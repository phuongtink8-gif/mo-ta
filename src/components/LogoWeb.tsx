import React from 'react';

interface LogoWebProps {
  className?: string;
  size?: number | string;
}

export const LogoWeb: React.FC<LogoWebProps> = ({ className = 'w-11 h-11', size }) => {
  const style = size ? { width: size, height: size } : undefined;

  return (
    <svg
      viewBox="0 0 500 500"
      className={`shrink-0 select-none ${className}`}
      style={style}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Logo Xã Đường Hoa"
    >
      <defs>
        {/* Gradients */}
        <linearGradient id="logoBgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0b5e28" />
          <stop offset="50%" stopColor="#0f7634" />
          <stop offset="100%" stopColor="#08491e" />
        </linearGradient>

        <linearGradient id="teaHillGrad1" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#22a843" />
          <stop offset="100%" stopColor="#0e5e23" />
        </linearGradient>

        <linearGradient id="teaHillGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2ec253" />
          <stop offset="100%" stopColor="#146d2c" />
        </linearGradient>

        <linearGradient id="teaLeafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4ade80" />
          <stop offset="50%" stopColor="#22c55e" />
          <stop offset="100%" stopColor="#15803d" />
        </linearGradient>

        <linearGradient id="riverGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0ea5e9" />
          <stop offset="50%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#0369a1" />
        </linearGradient>

        <linearGradient id="riverGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>

        {/* Clip path for inner circle */}
        <clipPath id="innerCircleClip">
          <circle cx="250" cy="250" r="215" />
        </clipPath>

        {/* Path for upper curved text: ★ XÃ ĐƯỜNG HOA ★ */}
        <path
          id="textArcPath"
          d="M 85 250 A 165 165 0 0 1 415 250"
          fill="none"
        />
      </defs>

      {/* Outer Rim Ring */}
      <circle cx="250" cy="250" r="242" fill="#0c5a26" stroke="#ffffff" strokeWidth="6" />
      <circle cx="250" cy="250" r="228" fill="none" stroke="#ffffff" strokeWidth="3" />
      <circle cx="250" cy="250" r="222" fill="#0e6b2e" />

      {/* Main Inner Background Area */}
      <g clipPath="url(#innerCircleClip)">
        {/* Sky Background */}
        <rect x="0" y="0" width="500" height="500" fill="url(#logoBgGrad)" />

        {/* Distant Mountains (White silhouette) */}
        <polygon
          points="115,225 240,130 280,175 385,210 320,160 250,148 240,130 220,155 170,195 115,225"
          fill="#ffffff"
        />
        {/* Mountain shading accent lines */}
        <polyline
          points="240,130 220,185 245,230"
          stroke="#ffffff"
          strokeWidth="3"
          fill="none"
        />
        <polyline
          points="320,160 300,195 315,230"
          stroke="#ffffff"
          strokeWidth="3"
          fill="none"
        />

        {/* Rolling Green Tea Hills and Terraces */}
        {/* Hill 1 - Left Back */}
        <path
          d="M 20 300 Q 150 255 280 295 L 280 420 L 20 420 Z"
          fill="url(#teaHillGrad1)"
        />
        <path d="M 40 285 Q 150 262 260 295" stroke="#4ade80" strokeWidth="2.5" fill="none" opacity="0.7" />
        <path d="M 50 300 Q 150 278 260 310" stroke="#4ade80" strokeWidth="2.5" fill="none" opacity="0.6" />

        {/* Hill 2 - Right Back */}
        <path
          d="M 220 285 Q 350 250 480 290 L 480 420 L 220 420 Z"
          fill="url(#teaHillGrad1)"
        />
        <path d="M 240 285 Q 350 258 460 288" stroke="#4ade80" strokeWidth="2.5" fill="none" opacity="0.7" />
        <path d="M 250 300 Q 360 272 450 302" stroke="#4ade80" strokeWidth="2.5" fill="none" opacity="0.6" />

        {/* Hill 3 - Foreground Mid-Left */}
        <path
          d="M 10 330 Q 180 280 340 345 L 340 450 L 10 450 Z"
          fill="url(#teaHillGrad2)"
        />
        <path d="M 20 320 Q 180 285 320 340" stroke="#86efac" strokeWidth="3" fill="none" opacity="0.8" />
        <path d="M 30 338 Q 180 305 310 355" stroke="#86efac" strokeWidth="3" fill="none" opacity="0.8" />
        <path d="M 40 355 Q 180 325 300 370" stroke="#86efac" strokeWidth="3" fill="none" opacity="0.7" />

        {/* Hill 4 - Foreground Mid-Right */}
        <path
          d="M 190 335 Q 340 290 490 330 L 490 450 L 190 450 Z"
          fill="url(#teaHillGrad2)"
        />
        <path d="M 210 330 Q 340 296 470 325" stroke="#86efac" strokeWidth="3" fill="none" opacity="0.8" />
        <path d="M 220 348 Q 340 315 460 342" stroke="#86efac" strokeWidth="3" fill="none" opacity="0.8" />
        <path d="M 230 365 Q 340 332 450 360" stroke="#86efac" strokeWidth="3" fill="none" opacity="0.7" />

        {/* Flowing Water / Sea / River Waves at the Bottom */}
        {/* Layer 1: Base Blue */}
        <path
          d="M 30 370 Q 150 345 270 380 T 470 365 L 470 500 L 30 500 Z"
          fill="url(#riverGrad1)"
        />
        {/* Layer 2: Middle Water with wave shape */}
        <path
          d="M 30 400 Q 160 365 280 405 T 470 395 L 470 500 L 30 500 Z"
          fill="url(#riverGrad2)"
        />

        {/* White Wave Crest Contours */}
        <path
          d="M 45 365 Q 160 340 275 378 T 455 360"
          stroke="#ffffff"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 55 395 Q 165 365 280 405 T 445 390"
          stroke="#ffffff"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 75 425 Q 185 395 295 430 T 425 415"
          stroke="#ffffff"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.9"
        />

        {/* Left Side: Ear of Rice (Bông Lúa Trắng) */}
        <g id="riceStalk">
          {/* Main Stem */}
          <path
            d="M 100 370 Q 40 280 90 140"
            stroke="#ffffff"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
          {/* Rice Grains */}
          <path d="M 88 142 C 75 152 72 165 82 172 C 92 165 95 152 88 142 Z" fill="#ffffff" />
          <path d="M 68 165 C 55 175 52 188 62 195 C 72 188 75 175 68 165 Z" fill="#ffffff" />
          <path d="M 52 195 C 39 205 38 220 48 226 C 58 219 60 205 52 195 Z" fill="#ffffff" />
          <path d="M 42 228 C 30 238 30 252 40 258 C 50 250 51 237 42 228 Z" fill="#ffffff" />
          <path d="M 40 262 C 28 272 29 285 39 290 C 49 282 50 270 40 262 Z" fill="#ffffff" />
          <path d="M 46 295 C 35 305 38 318 48 322 C 57 314 56 302 46 295 Z" fill="#ffffff" />
          <path d="M 60 326 C 50 336 55 348 65 350 C 73 342 70 331 60 326 Z" fill="#ffffff" />

          {/* Inner grains */}
          <path d="M 98 160 C 108 170 108 182 98 188 C 90 182 89 170 98 160 Z" fill="#ffffff" />
          <path d="M 82 190 C 92 200 91 212 81 218 C 73 212 73 200 82 190 Z" fill="#ffffff" />
          <path d="M 70 222 C 80 232 79 244 69 250 C 61 244 61 232 70 222 Z" fill="#ffffff" />
          <path d="M 64 255 C 74 265 73 277 63 282 C 55 276 55 264 64 255 Z" fill="#ffffff" />
          <path d="M 68 288 C 78 296 77 308 67 312 C 59 306 60 295 68 288 Z" fill="#ffffff" />
          <path d="M 80 318 C 89 325 87 336 77 340 C 70 334 71 324 80 318 Z" fill="#ffffff" />
        </g>

        {/* Right Side: Fresh Green Tea Branch (Búp Chè Tươi 3 Lá) */}
        <g id="teaBranch">
          {/* Main Branch Stem (White contour) */}
          <path
            d="M 405 385 Q 412 310 395 240 Q 390 200 385 130"
            stroke="#ffffff"
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
          />

          {/* Top Bud Leaf */}
          <path
            d="M 385 130 C 400 150 435 180 435 210 C 435 245 405 255 388 235 C 380 200 375 160 385 130 Z"
            fill="url(#teaLeafGrad)"
            stroke="#ffffff"
            strokeWidth="4.5"
          />
          <path d="M 387 135 Q 405 185 410 245" stroke="#ffffff" strokeWidth="2.5" fill="none" opacity="0.8" />
          <path d="M 398 175 Q 418 185 425 200" stroke="#ffffff" strokeWidth="1.5" fill="none" opacity="0.7" />
          <path d="M 402 205 Q 420 215 422 230" stroke="#ffffff" strokeWidth="1.5" fill="none" opacity="0.7" />

          {/* Left Middle Leaf */}
          <path
            d="M 390 240 C 350 215 305 210 280 230 C 285 270 330 305 390 305 C 405 285 400 255 390 240 Z"
            fill="url(#teaLeafGrad)"
            stroke="#ffffff"
            strokeWidth="4.5"
          />
          <path d="M 285 232 Q 335 255 395 295" stroke="#ffffff" strokeWidth="2.5" fill="none" opacity="0.8" />
          <path d="M 315 242 Q 325 225 345 220" stroke="#ffffff" strokeWidth="1.5" fill="none" opacity="0.7" />
          <path d="M 345 260 Q 355 240 375 235" stroke="#ffffff" strokeWidth="1.5" fill="none" opacity="0.7" />

          {/* Right Lower Leaf */}
          <path
            d="M 400 285 C 440 265 470 280 480 310 C 475 350 435 375 395 350 C 390 325 395 300 400 285 Z"
            fill="url(#teaLeafGrad)"
            stroke="#ffffff"
            strokeWidth="4.5"
          />
          <path d="M 402 290 Q 435 315 475 315" stroke="#ffffff" strokeWidth="2.5" fill="none" opacity="0.8" />
          <path d="M 425 305 Q 445 295 460 295" stroke="#ffffff" strokeWidth="1.5" fill="none" opacity="0.7" />
          <path d="M 435 325 Q 450 340 460 345" stroke="#ffffff" strokeWidth="1.5" fill="none" opacity="0.7" />
        </g>
      </g>

      {/* Top Text: ★ XÃ ĐƯỜNG HOA ★ */}
      <text
        fill="#ffffff"
        fontFamily="'Plus Jakarta Sans', Arial, sans-serif"
        fontWeight="800"
        fontSize="34"
        letterSpacing="4.5"
        style={{ textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}
      >
        <textPath
          href="#textArcPath"
          startOffset="50%"
          textAnchor="middle"
        >
          ★ XÃ ĐƯỜNG HOA ★
        </textPath>
      </text>

      {/* Inner White Fine Border */}
      <circle cx="250" cy="250" r="215" fill="none" stroke="#ffffff" strokeWidth="4" />
      <circle cx="250" cy="250" r="220" fill="none" stroke="#08421b" strokeWidth="2" opacity="0.4" />
    </svg>
  );
};

export default LogoWeb;
