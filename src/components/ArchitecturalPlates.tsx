interface PlateProps {
  className?: string;
}

/**
 * Architectural Gallery Colonnade & Courtyard Elevation Study
 * Used in Section 03 (Our Philosophy)
 */
export function PhilosophyCourtyardPlate({ className = '' }: PlateProps) {
  return (
    <div
      role="img"
      aria-label="Architectural elevation study of Veyra Hospital's daylight gallery corridor and olive courtyard"
      className={`relative w-full aspect-[4/3] overflow-hidden bg-warm-white select-none ${className}`}
    >
      <svg
        viewBox="0 0 800 600"
        className="w-full h-full block"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="veyra-sky" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F8FAF8" />
            <stop offset="55%" stopColor="#DCEBE5" />
            <stop offset="100%" stopColor="#C4DDD3" />
          </linearGradient>
          <linearGradient id="veyra-sunbeam" x1="0.15" y1="0" x2="0.85" y2="1">
            <stop offset="0%" stopColor="#D7A76B" stopOpacity="0.22" />
            <stop offset="65%" stopColor="#F8FAF8" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#123B40" stopOpacity="0.04" />
          </linearGradient>
          <linearGradient id="veyra-floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E6EFEA" />
            <stop offset="100%" stopColor="#DCEBE5" />
          </linearGradient>
          <linearGradient id="veyra-timber" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D7A76B" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#D7A76B" stopOpacity="0.18" />
          </linearGradient>
        </defs>

        {/* Backdrop */}
        <rect width="800" height="600" fill="url(#veyra-sky)" />

        {/* Courtyard distant garden horizon */}
        <path
          d="M 210 385 Q 350 320 510 345 T 760 320 L 760 440 L 210 440 Z"
          fill="#A8C8BB"
          opacity="0.45"
        />
        <path
          d="M 240 405 Q 400 355 580 378 T 760 365 L 760 440 L 240 440 Z"
          fill="#123B40"
          opacity="0.12"
        />

        {/* Subtle botanical olive silhouettes in courtyard */}
        <g opacity="0.55" fill="#123B40">
          <path d="M 555 415 C 556 365, 558 325, 560 285" stroke="#123B40" strokeWidth="2.5" fill="none" opacity="0.5" />
          <ellipse cx="545" cy="272" rx="34" ry="20" fill="#A8C8BB" opacity="0.7" />
          <ellipse cx="576" cy="264" rx="38" ry="22" fill="#123B40" opacity="0.22" />
          <ellipse cx="560" cy="242" rx="32" ry="18" fill="#A8C8BB" opacity="0.85" />
          <ellipse cx="534" cy="292" rx="26" ry="14" fill="#123B40" opacity="0.16" />
        </g>

        {/* Warm sunlight diagonal wash across gallery floor */}
        <polygon points="180,90 730,90 610,540 90,540" fill="url(#veyra-sunbeam)" />

        {/* Perspective ceiling soffit & acoustic timber slats */}
        <polygon points="0,0 800,0 800,118 0,118" fill="#F8FAF8" />
        <line x1="0" y1="118" x2="800" y2="118" stroke="#A8C8BB" strokeWidth="1" />
        <g stroke="#D7A76B" strokeWidth="1.2" opacity="0.45">
          <line x1="80" y1="0" x2="130" y2="118" />
          <line x1="170" y1="0" x2="210" y2="118" />
          <line x1="260" y1="0" x2="290" y2="118" />
          <line x1="350" y1="0" x2="370" y2="118" />
          <line x1="440" y1="0" x2="450" y2="118" />
          <line x1="530" y1="0" x2="530" y2="118" />
          <line x1="620" y1="0" x2="610" y2="118" />
          <line x1="710" y1="0" x2="690" y2="118" />
        </g>

        {/* Colonnade arched limestone bays */}
        <g>
          {/* Left solid pier */}
          <rect x="0" y="118" width="128" height="350" fill="#F8FAF8" />
          <rect x="128" y="118" width="18" height="350" fill="#DCEBE5" />

          {/* Archway 1 */}
          <path
            d="M 146 468 L 146 218 A 92 92 0 0 1 330 218 L 330 468 Z"
            fill="none"
            stroke="#123B40"
            strokeOpacity="0.24"
            strokeWidth="1.5"
          />
          {/* Pier 2 */}
          <rect x="330" y="118" width="36" height="350" fill="#F8FAF8" />
          <rect x="366" y="118" width="12" height="350" fill="#DCEBE5" />

          {/* Archway 2 */}
          <path
            d="M 378 468 L 378 218 A 92 92 0 0 1 562 218 L 562 468 Z"
            fill="none"
            stroke="#123B40"
            strokeOpacity="0.24"
            strokeWidth="1.5"
          />
          {/* Pier 3 */}
          <rect x="562" y="118" width="36" height="350" fill="#F8FAF8" />
          <rect x="598" y="118" width="12" height="350" fill="#DCEBE5" />

          {/* Archway 3 */}
          <path
            d="M 610 468 L 610 218 A 82 82 0 0 1 774 218 L 774 468 Z"
            fill="none"
            stroke="#123B40"
            strokeOpacity="0.2"
            strokeWidth="1.5"
          />
        </g>

        {/* Quiet oak bench & shadow */}
        <rect x="200" y="424" width="110" height="8" rx="2" fill="url(#veyra-timber)" stroke="#123B40" strokeOpacity="0.25" strokeWidth="1" />
        <line x1="216" y1="432" x2="216" y2="466" stroke="#123B40" strokeOpacity="0.3" strokeWidth="2" />
        <line x1="294" y1="432" x2="294" y2="466" stroke="#123B40" strokeOpacity="0.3" strokeWidth="2" />

        {/* Limestone gallery floor */}
        <rect x="0" y="468" width="800" height="132" fill="url(#veyra-floor)" />
        <line x1="0" y1="468" x2="800" y2="468" stroke="#123B40" strokeOpacity="0.25" strokeWidth="1.2" />
        <g stroke="#123B40" strokeOpacity="0.09" strokeWidth="1">
          <line x1="146" y1="468" x2="40" y2="600" />
          <line x1="348" y1="468" x2="290" y2="600" />
          <line x1="580" y1="468" x2="620" y2="600" />
          <line x1="0" y1="518" x2="800" y2="518" />
        </g>

        {/* Architectural drawing grid border */}
        <rect
          x="20"
          y="20"
          width="760"
          height="560"
          rx="8"
          fill="none"
          stroke="#123B40"
          strokeOpacity="0.16"
          strokeWidth="1"
        />

        {/* Editorial caption overlay */}
        <g transform="translate(42, 504)">
          <text
            x="0"
            y="18"
            fill="#123B40"
            fontSize="11"
            fontWeight="600"
            letterSpacing="2.2"
            fontFamily="Manrope, system-ui, sans-serif"
          >
            ARCHITECTURAL PLATE 01
          </text>
          <text
            x="0"
            y="44"
            fill="#123B40"
            fontSize="24"
            fontFamily="Instrument Serif, Georgia, serif"
          >
            Daylight Gallery &amp; Quiet Courtyard Passage
          </text>
          <text
            x="716"
            y="42"
            textAnchor="end"
            fill="#264C52"
            fontSize="12"
            fontFamily="Manrope, system-ui, sans-serif"
          >
            Limestone · Pale Oak · Botanical Light
          </text>
        </g>
      </svg>
    </div>
  );
}

/**
 * Continuity & Care Sanctuary Architectural Diagram
 * Used in Section 05 (Why Veyra)
 */
export function WhyVeyraStandardPlate({ className = '' }: PlateProps) {
  return (
    <div
      role="img"
      aria-label="Architectural sanctuary study illustrating Veyra Hospital's calm multidisciplinary care environment"
      className={`relative w-full aspect-[3/4] overflow-hidden bg-warm-white select-none ${className}`}
    >
      <svg
        viewBox="0 0 600 800"
        className="w-full h-full block"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="wy-bg" x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0%" stopColor="#F8FAF8" />
            <stop offset="60%" stopColor="#DCEBE5" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#C8E0D7" stopOpacity="0.7" />
          </linearGradient>
          <radialGradient id="wy-halo" cx="50%" cy="38%" r="48%">
            <stop offset="0%" stopColor="#D7A76B" stopOpacity="0.22" />
            <stop offset="65%" stopColor="#DCEBE5" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#F8FAF8" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="600" height="800" fill="url(#wy-bg)" />
        <circle cx="300" cy="310" r="260" fill="url(#wy-halo)" />

        {/* Architectural Sanctuary Window Frame */}
        <path
          d="M 110 620 L 110 270 A 190 190 0 0 1 490 270 L 490 620 Z"
          fill="#F8FAF8"
          stroke="#123B40"
          strokeOpacity="0.22"
          strokeWidth="1.5"
        />
        <path
          d="M 134 600 L 134 274 A 166 166 0 0 1 466 274 L 466 600 Z"
          fill="#DCEBE5"
          fillOpacity="0.48"
          stroke="#A8C8BB"
          strokeWidth="1"
        />

        {/* Delicate architectural mullions */}
        <line x1="300" y1="108" x2="300" y2="600" stroke="#123B40" strokeOpacity="0.15" strokeWidth="1.2" />
        <line x1="134" y1="310" x2="466" y2="310" stroke="#123B40" strokeOpacity="0.15" strokeWidth="1.2" />
        <line x1="134" y1="455" x2="466" y2="455" stroke="#123B40" strokeOpacity="0.12" strokeWidth="1.2" />

        {/* Concentric care-continuity geometric rings */}
        <circle cx="300" cy="310" r="112" fill="none" stroke="#123B40" strokeOpacity="0.24" strokeWidth="1.2" />
        <circle cx="300" cy="310" r="76" fill="none" stroke="#D7A76B" strokeOpacity="0.8" strokeWidth="1.5" />
        <circle cx="300" cy="310" r="38" fill="#123B40" fillOpacity="0.06" stroke="#123B40" strokeOpacity="0.35" strokeWidth="1" />

        {/* Subtle botanical sprigs layered gently behind frame */}
        <g stroke="#123B40" strokeOpacity="0.36" fill="none" strokeWidth="1.5">
          <path d="M 218 598 C 232 510, 260 440, 294 378" />
          <path d="M 382 598 C 368 515, 344 452, 312 392" />
        </g>
        <g fill="#A8C8BB" opacity="0.72">
          <ellipse cx="242" cy="488" rx="22" ry="9" transform="rotate(-32 242 488)" />
          <ellipse cx="272" cy="436" rx="20" ry="8" transform="rotate(24 272 436)" />
          <ellipse cx="352" cy="494" rx="22" ry="9" transform="rotate(28 352 494)" />
          <ellipse cx="328" cy="442" rx="19" ry="8" transform="rotate(-24 328 442)" />
        </g>

        {/* Warm sand emblem anchor at center */}
        <circle cx="300" cy="310" r="7" fill="#D7A76B" />

        {/* Outer editorial frame */}
        <rect
          x="24"
          y="24"
          width="552"
          height="752"
          rx="8"
          fill="none"
          stroke="#123B40"
          strokeOpacity="0.16"
          strokeWidth="1"
        />

        {/* Editorial Typographic Footer */}
        <g transform="translate(48, 668)">
          <line x1="0" y1="0" x2="64" y2="0" stroke="#D7A76B" strokeWidth="1.5" />
          <text
            x="0"
            y="28"
            fill="#264C52"
            fontSize="11"
            fontWeight="600"
            letterSpacing="2.2"
            fontFamily="Manrope, system-ui, sans-serif"
          >
            THE VEYRA STANDARD
          </text>
          <text
            x="0"
            y="58"
            fill="#123B40"
            fontSize="26"
            fontFamily="Instrument Serif, Georgia, serif"
          >
            Integrated Clinical Rhythm
          </text>
          <text
            x="0"
            y="84"
            fill="#264C52"
            fontSize="13"
            fontFamily="Manrope, system-ui, sans-serif"
          >
            Unhurried consultations · Coordinated specialists · Restorative calm
          </text>
        </g>
      </svg>
    </div>
  );
}

/**
 * Private Recovery Suites Architectural Elevation
 * Used in Section 07 (Facilities)
 */
export function FacilityRecoverySuitePlate({ className = '' }: PlateProps) {
  return (
    <div
      role="img"
      aria-label="Architectural interior study of a private inpatient recovery suite with oak panelling and garden daylight"
      className={`relative w-full aspect-[4/3] overflow-hidden bg-warm-white select-none ${className}`}
    >
      <svg
        viewBox="0 0 800 600"
        className="w-full h-full block"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="suite-wall" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F8FAF8" />
            <stop offset="100%" stopColor="#E6F0EB" />
          </linearGradient>
          <linearGradient id="suite-window" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#DCEBE5" />
            <stop offset="100%" stopColor="#B8D4C9" />
          </linearGradient>
          <linearGradient id="suite-oak" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D7A76B" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#D7A76B" stopOpacity="0.16" />
          </linearGradient>
        </defs>

        <rect width="800" height="600" fill="url(#suite-wall)" />

        {/* Architectural Oak Wall Panelling (left) */}
        <rect x="44" y="68" width="276" height="390" fill="url(#suite-oak)" rx="4" />
        <g stroke="#123B40" strokeOpacity="0.16" strokeWidth="1">
          <line x1="90" y1="68" x2="90" y2="458" />
          <line x1="136" y1="68" x2="136" y2="458" />
          <line x1="182" y1="68" x2="182" y2="458" />
          <line x1="228" y1="68" x2="228" y2="458" />
          <line x1="274" y1="68" x2="274" y2="458" />
        </g>

        {/* Tall Garden View Window (right) */}
        <rect
          x="360"
          y="68"
          width="396"
          height="332"
          rx="6"
          fill="url(#suite-window)"
          stroke="#123B40"
          strokeOpacity="0.28"
          strokeWidth="1.5"
        />
        {/* Garden courtyard canopy outside window */}
        <path
          d="M 362 350 Q 460 275 565 305 T 754 275 L 754 398 L 362 398 Z"
          fill="#123B40"
          fillOpacity="0.14"
        />
        <circle cx="655" cy="195" r="56" fill="#A8C8BB" fillOpacity="0.55" />
        <circle cx="696" cy="220" r="42" fill="#123B40" fillOpacity="0.15" />
        <line x1="558" y1="68" x2="558" y2="400" stroke="#F8FAF8" strokeWidth="4" />

        {/* Warm Ambient Sconce */}
        <circle cx="182" cy="182" r="42" fill="#D7A76B" fillOpacity="0.22" />
        <rect x="176" y="168" width="12" height="28" rx="6" fill="#D7A76B" />

        {/* Restorative Daybed / Suite Headboard & Linen */}
        <rect x="76" y="294" width="244" height="164" rx="8" fill="#F8FAF8" stroke="#123B40" strokeOpacity="0.24" strokeWidth="1.5" />
        <rect x="76" y="294" width="244" height="36" rx="6" fill="#DCEBE5" />
        <rect x="104" y="314" width="84" height="32" rx="6" fill="#F8FAF8" stroke="#A8C8BB" strokeWidth="1.2" />
        <rect x="206" y="314" width="84" height="32" rx="6" fill="#F8FAF8" stroke="#A8C8BB" strokeWidth="1.2" />
        <rect x="76" y="378" width="244" height="80" rx="4" fill="#DCEBE5" fillOpacity="0.65" />

        {/* Quiet Reading Side Table & Ceramic Vessel */}
        <rect x="358" y="392" width="72" height="6" rx="2" fill="#123B40" fillOpacity="0.3" />
        <line x1="374" y1="398" x2="374" y2="458" stroke="#123B40" strokeOpacity="0.3" strokeWidth="2" />
        <line x1="414" y1="398" x2="414" y2="458" stroke="#123B40" strokeOpacity="0.3" strokeWidth="2" />
        <path d="M 386 392 L 389 366 L 401 366 L 404 392 Z" fill="#D7A76B" fillOpacity="0.8" />

        {/* Floor Datum */}
        <line x1="24" y1="458" x2="776" y2="458" stroke="#123B40" strokeOpacity="0.22" strokeWidth="1.2" />

        {/* Architectural Border */}
        <rect
          x="20"
          y="20"
          width="760"
          height="560"
          rx="8"
          fill="none"
          stroke="#123B40"
          strokeOpacity="0.16"
          strokeWidth="1"
        />

        {/* Caption Legend */}
        <g transform="translate(44, 498)">
          <text
            x="0"
            y="18"
            fill="#264C52"
            fontSize="11"
            fontWeight="600"
            letterSpacing="2.2"
            fontFamily="Manrope, system-ui, sans-serif"
          >
            SUITE ELEVATION · UPPER LEVELS
          </text>
          <text
            x="0"
            y="46"
            fill="#123B40"
            fontSize="24"
            fontFamily="Instrument Serif, Georgia, serif"
          >
            Private Recovery Suites
          </text>
          <text
            x="712"
            y="44"
            textAnchor="end"
            fill="#264C52"
            fontSize="12"
            fontFamily="Manrope, system-ui, sans-serif"
          >
            Acoustic Quiet · Natural Timber · Garden Aspect
          </text>
        </g>
      </svg>
    </div>
  );
}

/**
 * Diagnostic Imaging Centre Spatial Study
 * Used in Section 07 (Facilities)
 */
export function FacilityDiagnosticsPlate({ className = '' }: PlateProps) {
  return (
    <div
      role="img"
      aria-label="Architectural spatial study of Veyra Hospital's Diagnostic Imaging Centre with soft ambient lighting"
      className={`relative w-full aspect-[4/3] overflow-hidden bg-warm-white select-none ${className}`}
    >
      <svg
        viewBox="0 0 800 600"
        className="w-full h-full block"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="diag-bg" x1="0" y1="0" x2="0.6" y2="1">
            <stop offset="0%" stopColor="#123B40" />
            <stop offset="100%" stopColor="#1A4B51" />
          </linearGradient>
          <radialGradient id="diag-lightwell" cx="50%" cy="34%" r="44%">
            <stop offset="0%" stopColor="#F8FAF8" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#DCEBE5" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#123B40" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="800" height="600" fill="url(#diag-bg)" />

        {/* Ambient circadian ceiling light-well */}
        <ellipse cx="400" cy="215" rx="230" ry="155" fill="url(#diag-lightwell)" />
        <ellipse
          cx="400"
          cy="148"
          rx="145"
          ry="44"
          fill="#F8FAF8"
          fillOpacity="0.9"
          stroke="#D7A76B"
          strokeWidth="1.5"
        />

        {/* Curved acoustic timber suite portal */}
        <path
          d="M 150 455 L 150 245 A 250 185 0 0 1 650 245 L 650 455"
          fill="none"
          stroke="#A8C8BB"
          strokeOpacity="0.4"
          strokeWidth="1.5"
        />
        <path
          d="M 215 455 L 215 268 A 185 136 0 0 1 585 268 L 585 455"
          fill="#F8FAF8"
          fillOpacity="0.06"
          stroke="#D7A76B"
          strokeOpacity="0.65"
          strokeWidth="1.2"
        />

        {/* Precision diagnostic gantry & sculptural silhouette */}
        <circle cx="400" cy="312" r="92" fill="#F8FAF8" fillOpacity="0.94" stroke="#DCEBE5" strokeWidth="2" />
        <circle cx="400" cy="312" r="54" fill="#123B40" stroke="#D7A76B" strokeWidth="1.8" />
        <circle cx="400" cy="312" r="36" fill="none" stroke="#A8C8BB" strokeOpacity="0.45" strokeDasharray="4 6" strokeWidth="1.2" />

        {/* Patient table / minimalist plinth */}
        <rect x="366" y="346" width="68" height="16" rx="8" fill="#DCEBE5" />
        <rect x="380" y="362" width="40" height="92" rx="4" fill="#A8C8BB" fillOpacity="0.32" stroke="#A8C8BB" strokeOpacity="0.5" strokeWidth="1" />

        {/* Limestone floor plane */}
        <line x1="36" y1="455" x2="764" y2="455" stroke="#A8C8BB" strokeOpacity="0.35" strokeWidth="1.2" />

        {/* Outer editorial frame */}
        <rect
          x="20"
          y="20"
          width="760"
          height="560"
          rx="8"
          fill="none"
          stroke="#A8C8BB"
          strokeOpacity="0.35"
          strokeWidth="1"
        />

        {/* Caption Legend */}
        <g transform="translate(44, 496)">
          <text
            x="0"
            y="18"
            fill="#A8C8BB"
            fontSize="11"
            fontWeight="600"
            letterSpacing="2.2"
            fontFamily="Manrope, system-ui, sans-serif"
          >
            DIAGNOSTIC SUITE · CIRCADIAN LIGHT
          </text>
          <text
            x="0"
            y="46"
            fill="#F8FAF8"
            fontSize="24"
            fontFamily="Instrument Serif, Georgia, serif"
          >
            Diagnostic Imaging Centre
          </text>
          <text
            x="712"
            y="44"
            textAnchor="end"
            fill="#DCEBE5"
            fontSize="12"
            fontFamily="Manrope, system-ui, sans-serif"
          >
            Warm Indirect Optics · Acoustic Quiet
          </text>
        </g>
      </svg>
    </div>
  );
}
