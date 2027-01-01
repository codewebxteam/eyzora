export default function EyewearVisual({
  shape = 'Square',
  frameColor = '#161A20',
  lensTint = 'rgba(218, 232, 240, 0.25)',
  angle = 'front',
  className = 'w-full h-full',
  showShadow = true,
}) {
  if (angle === 'case') {
    return (
      <svg viewBox="0 0 320 200" fill="none" className={className} aria-hidden="true">
        <ellipse cx="160" cy="168" rx="115" ry="9" fill="#0E1116" fillOpacity="0.1" />
        <rect x="44" y="54" width="232" height="96" rx="24" fill="#0E1116" stroke="#C9962B" strokeWidth="3" />
        <path d="M44 96 H276" stroke="#C9962B" strokeWidth="2" strokeOpacity="0.55" />
        <rect x="115" y="84" width="90" height="24" rx="12" fill="#171C24" stroke="#C9962B" strokeWidth="1.5" />
        <text x="160" y="100" textAnchor="middle" fill="#E8C468" fontSize="11" fontWeight="700" fontFamily="serif">
          EYZORA
        </text>
      </svg>
    );
  }

  if (angle === 'side') {
    return (
      <svg viewBox="0 0 320 200" fill="none" className={className} aria-hidden="true">
        {showShadow && <ellipse cx="160" cy="168" rx="110" ry="7" fill="#0E1116" fillOpacity="0.08" />}
        {/* Side profile lens rim + temple arm */}
        <path
          d="M66 64 C84 64, 96 78, 92 108 C88 134, 68 136, 56 112 C48 92, 52 64, 66 64Z"
          fill={lensTint}
          stroke={frameColor}
          strokeWidth="6"
        />
        <path
          d="M84 74 L244 74 C264 74, 274 86, 278 112"
          stroke={frameColor}
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <rect x="108" y="69" width="22" height="10" rx="4" fill="#C9962B" />
      </svg>
    );
  }

  if (shape === 'contact') {
    return (
      <svg viewBox="0 0 320 200" fill="none" className={className} aria-hidden="true">
        <defs>
          <linearGradient id="clBoxGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E6F4FB" />
          </linearGradient>
        </defs>
        <rect x="46" y="42" width="228" height="118" rx="18" fill="url(#clBoxGrad)" stroke="#0E7FC0" strokeWidth="2.5" />
        <rect x="46" y="42" width="76" height="118" rx="18" fill="#0E1116" />
        <circle cx="198" cy="101" r="36" fill="#D5ECF8" stroke="#0E7FC0" strokeWidth="2" strokeDasharray="4 4" />
        <circle cx="198" cy="101" r="22" fill="#FFFFFF" fillOpacity="0.9" stroke="#0E7FC0" strokeWidth="1.5" />
        <path d="M188 94C193 88 203 88 208 94" stroke="#0E7FC0" strokeWidth="2" strokeLinecap="round" />
        <text x="84" y="96" textAnchor="middle" fill="#E8C468" fontSize="13" fontWeight="700" fontFamily="sans-serif">
          EYZORA
        </text>
        <text x="84" y="114" textAnchor="middle" fill="#38B6F0" fontSize="9" fontWeight="600" fontFamily="sans-serif">
          HYDROGEL
        </text>
      </svg>
    );
  }

  const renderLenses = () => {
    switch (shape) {
      case 'Round':
        return (
          <>
            <circle cx="96" cy="100" r="44" fill={lensTint} stroke={frameColor} strokeWidth="6" />
            <circle cx="224" cy="100" r="44" fill={lensTint} stroke={frameColor} strokeWidth="6" />
            <path d="M140 94C150 85 170 85 180 94" stroke={frameColor} strokeWidth="4.5" strokeLinecap="round" />
            <path d="M32 94L52 98" stroke={frameColor} strokeWidth="5" strokeLinecap="round" />
            <path d="M268 98L288 94" stroke={frameColor} strokeWidth="5" strokeLinecap="round" />
            <path d="M68 82L84 68" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M196 82L212 68" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="3.5" strokeLinecap="round" />
          </>
        );
      case 'Aviator':
        return (
          <>
            <path
              d="M46 74C46 66 56 62 94 62C130 62 142 74 142 96C142 126 118 144 92 144C62 144 46 118 46 74Z"
              fill={lensTint}
              stroke={frameColor}
              strokeWidth="4.5"
            />
            <path
              d="M274 74C274 66 264 62 226 62C190 62 178 74 178 96C178 126 202 144 228 144C258 144 274 118 274 74Z"
              fill={lensTint}
              stroke={frameColor}
              strokeWidth="4.5"
            />
            <path d="M128 65H192" stroke={frameColor} strokeWidth="4" strokeLinecap="round" />
            <path d="M140 82C150 75 170 75 180 82" stroke={frameColor} strokeWidth="3.5" strokeLinecap="round" />
            <path d="M28 76L46 78" stroke={frameColor} strokeWidth="4.5" strokeLinecap="round" />
            <path d="M274 78L292 76" stroke={frameColor} strokeWidth="4.5" strokeLinecap="round" />
            <path d="M64 88L84 74" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M196 88L216 74" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="3.5" strokeLinecap="round" />
          </>
        );
      case 'Cat-Eye':
        return (
          <>
            <path
              d="M42 66C68 64 118 68 140 82C146 106 132 138 96 138C60 138 48 106 42 66Z"
              fill={lensTint}
              stroke={frameColor}
              strokeWidth="7"
              strokeLinejoin="round"
            />
            <path
              d="M278 66C252 64 202 68 180 82C174 106 188 138 224 138C260 138 272 106 278 66Z"
              fill={lensTint}
              stroke={frameColor}
              strokeWidth="7"
              strokeLinejoin="round"
            />
            <path d="M140 84C152 78 168 78 180 84" stroke={frameColor} strokeWidth="5.5" strokeLinecap="round" />
            <path d="M26 70L44 72" stroke={frameColor} strokeWidth="5.5" strokeLinecap="round" />
            <path d="M276 72L294 70" stroke={frameColor} strokeWidth="5.5" strokeLinecap="round" />
            <path d="M66 86L84 74" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="3" strokeLinecap="round" />
            <path d="M198 86L216 74" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="3" strokeLinecap="round" />
          </>
        );
      case 'Geometric':
        return (
          <>
            <polygon
              points="54,74 76,58 118,58 140,78 136,124 114,140 72,140 50,118"
              fill={lensTint}
              stroke={frameColor}
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            <polygon
              points="180,78 202,58 244,58 266,74 270,118 248,140 206,140 184,124"
              fill={lensTint}
              stroke={frameColor}
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            <path d="M140 82C152 74 168 74 180 82" stroke={frameColor} strokeWidth="4" strokeLinecap="round" />
            <path d="M32 76L53 76" stroke={frameColor} strokeWidth="4" strokeLinecap="round" />
            <path d="M267 76L288 76" stroke={frameColor} strokeWidth="4" strokeLinecap="round" />
            <path d="M72 80L88 68" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="3" strokeLinecap="round" />
            <path d="M202 80L218 68" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="3" strokeLinecap="round" />
          </>
        );
      case 'Half Rim':
        return (
          <>
            {/* Lower rimless lenses with subtle translucent bevel */}
            <path
              d="M46 72 C46 66, 138 66, 140 78 L138 112 C136 128, 52 128, 48 112 Z"
              fill={lensTint}
              stroke="#9BB0A3"
              strokeOpacity="0.55"
              strokeWidth="1.5"
            />
            <path
              d="M180 78 C182 66, 274 66, 274 72 L272 112 C268 128, 184 128, 182 112 Z"
              fill={lensTint}
              stroke="#9BB0A3"
              strokeOpacity="0.55"
              strokeWidth="1.5"
            />
            {/* Bold architectural upper brow bar */}
            <path d="M42 74 C60 63, 126 63, 143 74" stroke={frameColor} strokeWidth="7.5" strokeLinecap="round" />
            <path d="M177 74 C194 63, 260 63, 278 74" stroke={frameColor} strokeWidth="7.5" strokeLinecap="round" />
            <path d="M142 76 C152 70, 168 70, 178 76" stroke="#D4AF37" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M28 76 L45 75" stroke={frameColor} strokeWidth="5.5" strokeLinecap="round" />
            <path d="M275 75 L292 76" stroke={frameColor} strokeWidth="5.5" strokeLinecap="round" />
            <path d="M62 90 L80 78" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="3" strokeLinecap="round" />
            <path d="M196 90 L214 78" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="3" strokeLinecap="round" />
          </>
        );
      case 'Rimless':
        return (
          <>
            {/* Zero-rim frameless bevel glass lenses */}
            <rect x="48" y="68" width="92" height="62" rx="14" fill={lensTint} stroke="#B8C7BF" strokeOpacity="0.7" strokeWidth="1.8" />
            <rect x="180" y="68" width="92" height="62" rx="14" fill={lensTint} stroke="#B8C7BF" strokeOpacity="0.7" strokeWidth="1.8" />
            {/* Minimalist titanium nose bridge & screw drill mounts */}
            <path d="M138 86 C150 78, 170 78, 182 86" stroke={frameColor} strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="136" cy="86" r="2.6" fill={frameColor} />
            <circle cx="184" cy="86" r="2.6" fill={frameColor} />
            <path d="M28 84 L52 84" stroke={frameColor} strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="54" cy="84" r="2.6" fill={frameColor} />
            <path d="M268 84 L292 84" stroke={frameColor} strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="266" cy="84" r="2.6" fill={frameColor} />
            <path d="M64 88 L82 76" stroke="#FFFFFF" strokeOpacity="0.75" strokeWidth="3" strokeLinecap="round" />
            <path d="M196 88 L214 76" stroke="#FFFFFF" strokeOpacity="0.75" strokeWidth="3" strokeLinecap="round" />
          </>
        );
      case 'Rectangle':
        return (
          <>
            <rect x="44" y="70" width="98" height="60" rx="10" fill={lensTint} stroke={frameColor} strokeWidth="6.5" />
            <rect x="178" y="70" width="98" height="60" rx="10" fill={lensTint} stroke={frameColor} strokeWidth="6.5" />
            <path d="M142 84C152 78 168 78 178 84" stroke={frameColor} strokeWidth="5.5" strokeLinecap="round" />
            <path d="M28 80L44 80" stroke={frameColor} strokeWidth="5.5" strokeLinecap="round" />
            <path d="M276 80L292 80" stroke={frameColor} strokeWidth="5.5" strokeLinecap="round" />
            <path d="M62 88L80 77" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M196 88L214 77" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="3.5" strokeLinecap="round" />
          </>
        );
      case 'Square':
      default:
        return (
          <>
            <rect x="46" y="62" width="96" height="76" rx="16" fill={lensTint} stroke={frameColor} strokeWidth="7.5" />
            <rect x="178" y="62" width="96" height="76" rx="16" fill={lensTint} stroke={frameColor} strokeWidth="7.5" />
            <path d="M142 84C152 78 168 78 178 84" stroke={frameColor} strokeWidth="6" strokeLinecap="round" />
            <path d="M28 78L46 78" stroke={frameColor} strokeWidth="6" strokeLinecap="round" />
            <path d="M274 78L292 78" stroke={frameColor} strokeWidth="6" strokeLinecap="round" />
            <path d="M64 84L82 72" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M196 84L214 72" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="3.5" strokeLinecap="round" />
          </>
        );
    }
  };

  return (
    <svg viewBox="0 0 320 200" fill="none" className={className} aria-hidden="true">
      {showShadow && <ellipse cx="160" cy="172" rx="108" ry="8" fill="#0E1116" fillOpacity="0.08" />}
      {renderLenses()}
    </svg>
  );
}
