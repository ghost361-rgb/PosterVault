import { useState } from 'react';
import type { Poster } from '../types/store';

interface PosterArtworkProps {
  imageUrl: string;
  title: string;
  category?: string;
  quoteOverlay?: Poster['quoteOverlay'];
  eager?: boolean;
  className?: string;
}

function VectorEdition({ variant }: { variant: string }) {
  switch (variant) {
    case 'v12-blueprint':
      return (
        <svg viewBox="0 0 600 800" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="bp-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#071220" />
              <stop offset="100%" stopColor="#040911" />
            </linearGradient>
            <pattern id="bp-grid" width="30" height="30" patternUnits="userSpaceOnUse">
              <path
                d="M 30 0 L 0 0 0 30"
                fill="none"
                stroke="#00B4FF"
                strokeOpacity="0.11"
                strokeWidth="0.8"
              />
            </pattern>
            <pattern id="bp-grid-lg" width="120" height="120" patternUnits="userSpaceOnUse">
              <path
                d="M 120 0 L 0 0 0 120"
                fill="none"
                stroke="#00B4FF"
                strokeOpacity="0.22"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="600" height="800" fill="url(#bp-bg)" />
          <rect width="600" height="800" fill="url(#bp-grid)" />
          <rect width="600" height="800" fill="url(#bp-grid-lg)" />
          <rect x="34" y="34" width="532" height="732" fill="none" stroke="#E2E8F0" strokeOpacity="0.32" strokeWidth="1" />
          <line x1="34" y1="112" x2="566" y2="112" stroke="#E2E8F0" strokeOpacity="0.2" />
          <line x1="34" y1="670" x2="566" y2="670" stroke="#E2E8F0" strokeOpacity="0.2" />
          <text x="58" y="76" fill="#00B4FF" fontSize="13" fontFamily="Montserrat, sans-serif" letterSpacing="4" fontWeight="600">
            PLATE 01 · AERODYNAMICS
          </text>
          <text x="58" y="98" fill="#F8FAFC" fontSize="22" fontFamily="Montserrat, sans-serif" fontWeight="700" letterSpacing="2">
            TYPE V12-GT MONOCOQUE
          </text>

          {/* Aerodynamic airflow streamlines */}
          <g fill="none" stroke="#00B4FF" strokeOpacity="0.45" strokeWidth="1.2">
            <path d="M 48 415 C 140 412, 185 335, 315 325 C 425 316, 475 352, 552 346" />
            <path d="M 48 380 C 145 376, 200 296, 322 288 C 435 280, 488 318, 552 312" strokeDasharray="6 6" />
            <path d="M 48 448 C 125 446, 175 385, 290 362 C 395 344, 465 378, 552 372" strokeOpacity="0.28" />
          </g>

          {/* Low-slung hypercar silhouette side profile */}
          <g fill="none" stroke="#F8FAFC" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
            <path d="M 84 468 L 96 446 C 124 426, 178 414, 232 406 C 272 368, 328 348, 392 356 C 438 362, 478 384, 514 402 L 520 424 L 516 456 L 486 468" />
            <path d="M 84 468 L 128 468" />
            <path d="M 210 468 L 398 468" />
            <path d="M 244 406 C 282 374, 336 360, 388 368 L 408 398 L 244 406 Z" stroke="#00B4FF" strokeWidth="1.5" />
            <path d="M 326 365 L 336 402" strokeOpacity="0.6" strokeWidth="1.2" />
            <path d="M 214 446 C 268 430, 342 426, 398 438" stroke="#00B4FF" strokeOpacity="0.8" strokeWidth="1.4" />
            <path d="M 486 382 L 526 376 L 522 396" stroke="#00B4FF" strokeWidth="1.5" />
            <line x1="68" y1="478" x2="532" y2="478" stroke="#E2E8F0" strokeOpacity="0.35" strokeWidth="1" />
          </g>

          {/* Front & rear wheels */}
          {[169, 442].map((cx) => (
            <g key={cx} transform={`translate(${cx} 458)`}>
              <circle r="38" fill="#050b14" stroke="#F8FAFC" strokeWidth="2.4" />
              <circle r="27" fill="none" stroke="#00B4FF" strokeWidth="1.4" />
              <circle r="9" fill="none" stroke="#F8FAFC" strokeWidth="1.6" />
              {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((deg) => (
                <line
                  key={deg}
                  x1="0"
                  y1="-9"
                  x2="0"
                  y2="-27"
                  stroke="#E2E8F0"
                  strokeOpacity="0.65"
                  strokeWidth="1.1"
                  transform={`rotate(${deg})`}
                />
              ))}
            </g>
          ))}

          {/* Top-down subtle plan view */}
          <g transform="translate(0 -95)" fill="none" stroke="#E2E8F0" strokeOpacity="0.4" strokeWidth="1.2">
            <rect x="148" y="246" width="304" height="96" rx="46" />
            <rect x="220" y="264" width="166" height="60" rx="26" stroke="#00B4FF" strokeOpacity="0.55" />
            <line x1="120" y1="294" x2="480" y2="294" strokeDasharray="4 4" strokeOpacity="0.3" />
          </g>

          {/* Dimension callouts */}
          <g stroke="#94A3B8" strokeWidth="0.9" fill="#94A3B8" fontSize="11" fontFamily="Poppins, sans-serif">
            <line x1="84" y1="538" x2="520" y2="538" />
            <line x1="84" y1="528" x2="84" y2="548" />
            <line x1="520" y1="528" x2="520" y2="548" />
            <text x="302" y="558" textAnchor="middle" letterSpacing="2">4,680 MM OVERALL LENGTH</text>
            <line x1="169" y1="510" x2="442" y2="510" stroke="#00B4FF" strokeOpacity="0.65" />
            <text x="305" y="524" textAnchor="middle" fill="#00B4FF" letterSpacing="1.5">2,770 MM WHEELBASE</text>
          </g>

          {/* Spec footer */}
          <g fontFamily="Montserrat, sans-serif" fill="#CBD5E1" fontSize="11" letterSpacing="1.5">
            <text x="58" y="704" fill="#64748B">ENGINE</text>
            <text x="58" y="726" fill="#F8FAFC" fontSize="14" fontWeight="600">6.5L NA V12</text>
            <text x="230" y="704" fill="#64748B">OUTPUT</text>
            <text x="230" y="726" fill="#F8FAFC" fontSize="14" fontWeight="600">830 PS @ 9,250</text>
            <text x="424" y="704" fill="#64748B">DRY MASS</text>
            <text x="424" y="726" fill="#00B4FF" fontSize="14" fontWeight="700">1,250 KG</text>
          </g>
        </svg>
      );

    case 'nocturne-signal':
      return (
        <svg viewBox="0 0 600 800" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="ns-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#090D18" />
              <stop offset="55%" stopColor="#141C2F" />
              <stop offset="100%" stopColor="#06070C" />
            </linearGradient>
            <radialGradient id="ns-moon" cx="50%" cy="32%" r="28%">
              <stop offset="0%" stopColor="#F8FAFC" stopOpacity="0.95" />
              <stop offset="40%" stopColor="#38BDF8" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#090D18" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="ns-beam" x1="0" y1="1" x2="0.4" y2="0">
              <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#00B4FF" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <rect width="600" height="800" fill="url(#ns-sky)" />
          <rect width="600" height="800" fill="url(#ns-moon)" />
          {/* Searchlight beams */}
          <polygon points="150,760 220,760 440,80 310,80" fill="url(#ns-beam)" />
          <polygon points="440,760 490,760 250,120 170,120" fill="url(#ns-beam)" opacity="0.6" />
          {/* Signal orb */}
          <circle cx="300" cy="255" r="78" fill="#E2E8F0" fillOpacity="0.92" />
          <path
            d="M 232 260 C 254 240, 276 238, 300 264 C 324 238, 346 240, 368 260 C 344 258, 326 268, 300 294 C 274 268, 256 258, 232 260 Z"
            fill="#0A0D16"
          />
          <polygon points="292,248 300,228 308,248" fill="#0A0D16" />
          {/* Art-deco layered skyline */}
          <g fill="#0E1422">
            <rect x="20" y="450" width="90" height="350" />
            <rect x="125" y="390" width="75" height="410" />
            <rect x="215" y="470" width="60" height="330" />
            <rect x="330" y="430" width="85" height="370" />
            <rect x="435" y="360" width="80" height="440" />
            <rect x="530" y="445" width="70" height="355" />
          </g>
          <g fill="#05070C">
            <rect x="0" y="530" width="118" height="270" />
            <polygon points="14,530 59,465 104,530" />
            <rect x="108" y="490" width="94" height="310" />
            <rect x="132" y="445" width="46" height="45" />
            <line x1="155" y1="395" x2="155" y2="445" stroke="#05070C" strokeWidth="5" />
            <rect x="236" y="560" width="128" height="240" />
            <rect x="268" y="518" width="64" height="42" />
            <rect x="392" y="480" width="98" height="320" />
            <rect x="418" y="432" width="46" height="48" />
            <rect x="480" y="545" width="120" height="255" />
          </g>
          {/* Warm lit tower slits */}
          <g fill="#38BDF8" fillOpacity="0.65">
            <rect x="148" y="520" width="6" height="34" />
            <rect x="160" y="520" width="6" height="34" />
            <rect x="434" y="510" width="6" height="48" />
            <rect x="446" y="510" width="6" height="48" />
            <rect x="296" y="592" width="8" height="58" fill="#F8FAFC" fillOpacity="0.8" />
          </g>
          {/* Crimson & white graphic footer */}
          <line x1="60" y1="712" x2="540" y2="712" stroke="#00B4FF" strokeWidth="2" />
          <text x="300" y="752" textAnchor="middle" fill="#F8FAFC" fontSize="28" fontFamily="Montserrat, sans-serif" fontWeight="800" letterSpacing="10">
            NOCTURNE
          </text>
        </svg>
      );

    case 'midnight-torii':
      return (
        <svg viewBox="0 0 600 800" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="mt-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#090D1C" />
              <stop offset="52%" stopColor="#17203A" />
              <stop offset="100%" stopColor="#0A0D16" />
            </linearGradient>
            <radialGradient id="mt-sun" cx="50%" cy="38%" r="32%">
              <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.98" />
              <stop offset="68%" stopColor="#F59E0B" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="600" height="800" fill="url(#mt-sky)" />
          <circle cx="300" cy="300" r="142" fill="url(#mt-sun)" />
          <circle cx="300" cy="300" r="118" fill="#FEF3C7" />

          {/* Distant volcanic ridges */}
          <path d="M 0 510 L 145 390 L 245 450 L 300 412 L 360 455 L 470 378 L 600 500 L 600 560 L 0 560 Z" fill="#10182C" />
          <path d="M 0 545 C 120 498, 220 538, 340 508 C 445 482, 520 520, 600 496 L 600 590 L 0 590 Z" fill="#0C1324" />

          {/* Vermilion Torii gate */}
          <g>
            {/* Kasagi (curved top lintel) */}
            <path d="M 118 314 Q 300 342 482 314 L 468 340 Q 300 364 132 340 Z" fill="#DC2626" />
            <path d="M 122 308 Q 300 335 478 308 L 482 316 Q 300 343 118 316 Z" fill="#090C14" />
            {/* Nuki (lower beam) */}
            <rect x="160" y="388" width="280" height="22" fill="#B91C1C" />
            {/* Pillars */}
            <rect x="206" y="340" width="28" height="225" fill="#DC2626" />
            <rect x="366" y="340" width="28" height="225" fill="#DC2626" />
            <rect x="198" y="532" width="44" height="33" fill="#0A0E18" />
            <rect x="358" y="532" width="44" height="33" fill="#0A0E18" />
            {/* Center tablet */}
            <rect x="284" y="348" width="32" height="54" fill="#0A0E18" />
            <rect x="290" y="355" width="20" height="40" fill="none" stroke="#F59E0B" strokeWidth="1.4" />
          </g>

          {/* Layered geometric water & reflections */}
          <rect x="0" y="564" width="600" height="236" fill="#070B16" />
          <g fill="#DC2626" fillOpacity="0.28">
            <rect x="206" y="576" width="28" height="10" rx="4" />
            <rect x="200" y="596" width="36" height="8" rx="4" />
            <rect x="210" y="614" width="24" height="7" rx="3" />
            <rect x="366" y="576" width="28" height="10" rx="4" />
            <rect x="362" y="596" width="36" height="8" rx="4" />
            <rect x="368" y="614" width="24" height="7" rx="3" />
          </g>
          <g fill="none" stroke="#38BDF8" strokeOpacity="0.3" strokeWidth="2">
            <path d="M 0 652 Q 75 628 150 652 T 300 652 T 450 652 T 600 652" />
            <path d="M 0 694 Q 75 670 150 694 T 300 694 T 450 694 T 600 694" />
            <path d="M 0 736 Q 75 712 150 736 T 300 736 T 450 736 T 600 736" />
          </g>
          {/* Floating moonlight embers */}
          <g fill="#FEF3C7" fillOpacity="0.75">
            <circle cx="118" cy="212" r="3" />
            <circle cx="496" cy="242" r="2.5" />
            <circle cx="468" cy="176" r="4" fill="#38BDF8" />
            <circle cx="152" cy="160" r="2.5" fill="#38BDF8" />
            <circle cx="510" cy="410" r="3" />
          </g>
          <text x="300" y="108" textAnchor="middle" fill="#E2E8F0" fontSize="14" fontFamily="Montserrat, sans-serif" letterSpacing="9" fontWeight="600">
            MIDNIGHT TORII
          </text>
        </svg>
      );

    case 'apex-circuit':
      return (
        <svg viewBox="0 0 600 800" className="h-full w-full" aria-hidden="true">
          <rect width="600" height="800" fill="#0B0C12" />
          <g stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="1">
            {[160, 280, 400, 520].map((y) => (
              <line key={y} x1="48" y1={y} x2="552" y2={y} />
            ))}
            {[150, 300, 450].map((x) => (
              <line key={x} x1={x} y1="120" x2={x} y2="620" />
            ))}
          </g>
          <text x="54" y="88" fill="#00B4FF" fontSize="12" fontFamily="Montserrat, sans-serif" fontWeight="700" letterSpacing="4">
            GRAND PRIX ARCHIVE · 01
          </text>
          <text x="54" y="128" fill="#F8FAFC" fontSize="34" fontFamily="Montserrat, sans-serif" fontWeight="800" letterSpacing="2">
            APEX CIRCUIT
          </text>
          {/* Track glow + primary spline */}
          <path
            d="M 136 530 L 385 530 C 468 530, 505 466, 466 408 C 434 360, 344 374, 336 322 C 328 270, 428 264, 434 212 C 440 166, 376 154, 302 184 L 166 244 C 110 268, 102 332, 152 362 C 194 388, 224 416, 174 452 C 122 488, 92 530, 136 530 Z"
            fill="none"
            stroke="#00B4FF"
            strokeOpacity="0.22"
            strokeWidth="26"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            d="M 136 530 L 385 530 C 468 530, 505 466, 466 408 C 434 360, 344 374, 336 322 C 328 270, 428 264, 434 212 C 440 166, 376 154, 302 184 L 166 244 C 110 268, 102 332, 152 362 C 194 388, 224 416, 174 452 C 122 488, 92 530, 136 530 Z"
            fill="none"
            stroke="#F8FAFC"
            strokeWidth="10"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          {/* Sector 1 highlight */}
          <path
            d="M 248 530 L 385 530 C 468 530, 505 466, 466 408"
            fill="none"
            stroke="#00B4FF"
            strokeWidth="10"
            strokeLinecap="round"
          />
          {/* Start/Finish gantry marker */}
          <line x1="248" y1="504" x2="248" y2="556" stroke="#F8FAFC" strokeWidth="4" />
          <circle cx="434" cy="212" r="7" fill="#00B4FF" />
          <circle cx="152" cy="362" r="7" fill="#F8FAFC" />

          <g fontFamily="Montserrat, sans-serif">
            <line x1="54" y1="648" x2="546" y2="648" stroke="#FFFFFF" strokeOpacity="0.18" />
            <text x="54" y="688" fill="#94A3B8" fontSize="11" letterSpacing="2">CIRCUIT LENGTH</text>
            <text x="54" y="718" fill="#F8FAFC" fontSize="22" fontWeight="700">5.793 KM</text>
            <text x="258" y="688" fill="#94A3B8" fontSize="11" letterSpacing="2">CORNERS</text>
            <text x="258" y="718" fill="#F8FAFC" fontSize="22" fontWeight="700">14 TURNS</text>
            <text x="424" y="688" fill="#94A3B8" fontSize="11" letterSpacing="2">LAP RECORD</text>
            <text x="424" y="718" fill="#00B4FF" fontSize="22" fontWeight="700">1:19.11</text>
          </g>
        </svg>
      );

    case 'build-quiet':
      return (
        <svg viewBox="0 0 600 800" className="h-full w-full" aria-hidden="true">
          <rect width="600" height="800" fill="#0A0A10" />
          <rect x="44" y="44" width="512" height="712" fill="none" stroke="#FFFFFF" strokeOpacity="0.12" />
          <line x1="44" y1="126" x2="556" y2="126" stroke="#FFFFFF" strokeOpacity="0.12" />
          <text x="74" y="94" fill="#94A3B8" fontSize="13" fontFamily="Montserrat, sans-serif" letterSpacing="4">
            EDITION 02
          </text>
          <text x="526" y="94" textAnchor="end" fill="#00B4FF" fontSize="13" fontFamily="Montserrat, sans-serif" letterSpacing="4" fontWeight="700">
            STOIC SERIES
          </text>

          <g fontFamily="Montserrat, sans-serif" fontWeight="800" fill="#F8FAFC">
            <text x="74" y="292" fontSize="72" letterSpacing="-2">WORK</text>
            <text x="74" y="370" fontSize="72" letterSpacing="-2" fill="#94A3B8">IN QUIET.</text>
          </g>

          <rect x="74" y="422" width="110" height="6" fill="#00B4FF" />

          <g fontFamily="Montserrat, sans-serif" fontWeight="700" fill="#F8FAFC">
            <text x="74" y="514" fontSize="44" letterSpacing="-1">Let the finish</text>
            <text x="74" y="568" fontSize="44" letterSpacing="-1">speak for itself.</text>
          </g>

          <line x1="74" y1="670" x2="526" y2="670" stroke="#FFFFFF" strokeOpacity="0.14" />
          <text x="74" y="708" fill="#64748B" fontSize="12" fontFamily="Poppins, sans-serif" letterSpacing="3">
            POSTERVAULT · ARCHIVAL MATTE PRINT
          </text>
        </svg>
      );

    case 'k2-contour':
    default:
      return (
        <svg viewBox="0 0 600 800" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="k2-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#070B14" />
              <stop offset="100%" stopColor="#0D1626" />
            </linearGradient>
          </defs>
          <rect width="600" height="800" fill="url(#k2-bg)" />
          {/* Concentric topographic elevation rings centered near summit */}
          <g fill="none" stroke="#93C5FD" strokeLinecap="round" strokeLinejoin="round">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => {
              const rx = 28 + i * 31;
              const ry = 22 + i * 26;
              const dx = Math.sin(i * 0.7) * 14;
              const dy = Math.cos(i * 0.5) * 10;
              const cx = 304 + dx;
              const cy = 355 + dy;
              const isIndex = i % 3 === 0;
              return (
                <path
                  key={i}
                  d={`M ${cx - rx} ${cy + 12} C ${cx - rx * 0.8} ${cy - ry * 1.1}, ${cx + rx * 0.45} ${cy - ry * 1.05}, ${cx + rx * 0.92} ${cy - 8} C ${cx + rx * 1.05} ${cy + ry * 0.72}, ${cx + rx * 0.25} ${cy + ry * 1.08}, ${cx - rx * 0.35} ${cy + ry * 0.82} C ${cx - rx * 0.78} ${cy + ry * 0.62}, ${cx - rx * 1.08} ${cy + 36}, ${cx - rx} ${cy + 12} Z`}
                  stroke={isIndex ? '#00B4FF' : '#94A3B8'}
                  strokeOpacity={isIndex ? 0.68 : 0.26}
                  strokeWidth={isIndex ? 1.8 : 1}
                />
              );
            })}
          </g>
          {/* Summit crosshair */}
          <circle cx="304" cy="355" r="5" fill="#F8FAFC" />
          <circle cx="304" cy="355" r="14" fill="none" stroke="#00B4FF" strokeWidth="1.5" />
          <line x1="304" y1="322" x2="304" y2="338" stroke="#00B4FF" strokeWidth="1.2" />
          <line x1="304" y1="372" x2="304" y2="388" stroke="#00B4FF" strokeWidth="1.2" />
          <line x1="271" y1="355" x2="287" y2="355" stroke="#00B4FF" strokeWidth="1.2" />
          <line x1="321" y1="355" x2="337" y2="355" stroke="#00B4FF" strokeWidth="1.2" />

          <rect x="44" y="44" width="512" height="712" fill="none" stroke="#E2E8F0" strokeOpacity="0.18" />
          <text x="300" y="102" textAnchor="middle" fill="#94A3B8" fontSize="12" fontFamily="Montserrat, sans-serif" letterSpacing="5">
            KARAKORAM RANGE · PAKISTAN
          </text>
          <text x="300" y="652" textAnchor="middle" fill="#F8FAFC" fontSize="54" fontFamily="Montserrat, sans-serif" fontWeight="800" letterSpacing="10">
            K2
          </text>
          <text x="300" y="690" textAnchor="middle" fill="#00B4FF" fontSize="16" fontFamily="Montserrat, sans-serif" fontWeight="600" letterSpacing="5">
            8,611 M · CHHOGORI
          </text>
          <text x="300" y="722" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="Poppins, sans-serif" letterSpacing="3">
            35.8800° N · 76.5151° E
          </text>
        </svg>
      );
  }
}

export function PosterArtwork({
  imageUrl,
  title,
  category,
  quoteOverlay,
  eager = false,
  className = '',
}: PosterArtworkProps) {
  const [failed, setFailed] = useState(false);

  if (imageUrl.startsWith('art://')) {
    const variant = imageUrl.replace('art://', '').trim();
    return (
      <div className={`relative h-full w-full overflow-hidden bg-[#0A0A10] ${className}`}>
        <VectorEdition variant={variant} />
      </div>
    );
  }

  if (failed || !imageUrl) {
    return (
      <div
        className={`relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#161925] via-[#10121B] to-[#08090F] p-6 text-center ${className}`}
      >
        <div className="mb-3 h-px w-10 bg-[#00B4FF]/60" />
        <p className="font-display text-sm font-semibold tracking-wide text-white">
          {title}
        </p>
        {category ? (
          <p className="mt-1 text-xs text-[#9CA3AF]">{category}</p>
        ) : null}
      </div>
    );
  }

  return (
    <div className={`relative h-full w-full overflow-hidden bg-[#0B0B12] ${className}`}>
      <img
        src={imageUrl}
        alt={`${title} framed poster artwork`}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover"
      />
      {quoteOverlay ? (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-start bg-gradient-to-b from-black/72 via-black/28 to-transparent px-6 pt-[15%] text-center">
          <p className="font-display text-[clamp(0.85rem,2.1vw,1.35rem)] font-bold leading-snug tracking-tight text-white">
            {quoteOverlay.line1}
            {quoteOverlay.line2 ? (
              <>
                {' '}
                <br />
                <span className="text-[#E0F2FE]">{quoteOverlay.line2}</span>
              </>
            ) : null}
          </p>
          {quoteOverlay.caption ? (
            <p className="mt-2.5 text-[10px] font-medium tracking-[0.22em] text-[#CBD5E1]/90 uppercase">
              {quoteOverlay.caption}
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
