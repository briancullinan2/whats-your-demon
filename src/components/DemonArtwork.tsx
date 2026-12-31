import { useState } from 'react';
import type { DemonProfile, MedallionKind } from '../types/demon';

interface DemonArtworkProps {
  demon: DemonProfile;
  className?: string;
  aspectClass?: string;
  showCaptionPlate?: boolean;
  priority?: boolean;
}

function HeraldicEmblem({ kind, gold, accent }: { kind: MedallionKind; gold: string; accent: string }) {
  const stroke = gold;
  const fillSoft = 'rgba(246, 241, 231, 0.08)';

  switch (kind) {
    case 'buer':
      // Five-spoked lion-wheel emblem
      return (
        <g>
          <circle cx="150" cy="180" r="64" fill={fillSoft} stroke={stroke} strokeWidth="2" />
          {[0, 72, 144, 216, 288].map((angle) => (
            <g key={angle} transform={`rotate(${angle} 150 180)`}>
              <path
                d="M150 116 C164 134, 174 152, 150 180 C138 158, 134 136, 150 116 Z"
                fill={accent}
                fillOpacity="0.6"
                stroke={stroke}
                strokeWidth="1.5"
              />
              <circle cx="150" cy="108" r="5" fill={stroke} />
            </g>
          ))}
          <circle cx="150" cy="180" r="26" fill={stroke} fillOpacity="0.92" />
          <path
            d="M138 175 Q150 165 162 175 M141 187 Q150 194 159 187"
            fill="none"
            stroke="#182b23"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="143" cy="176" r="2.2" fill="#182b23" />
          <circle cx="157" cy="176" r="2.2" fill="#182b23" />
        </g>
      );

    case 'paimon':
      // Crowned solar crest & brass horns
      return (
        <g>
          {[...Array(12)].map((_, i) => (
            <line
              key={i}
              x1="150"
              y1="100"
              x2="150"
              y2="124"
              stroke={stroke}
              strokeWidth="2"
              transform={`rotate(${i * 30} 150 180)`}
              strokeOpacity="0.7"
            />
          ))}
          <path
            d="M104 166 L118 128 L138 152 L150 118 L162 152 L182 128 L196 166 Z"
            fill={stroke}
            fillOpacity="0.92"
            stroke="#f6f1e7"
            strokeWidth="1"
          />
          <path
            d="M98 206 C116 196, 134 198, 150 218 C166 198, 184 196, 202 206 L190 232 C170 222, 130 222, 110 232 Z"
            fill={accent}
            stroke={stroke}
            strokeWidth="2"
          />
          <circle cx="150" cy="180" r="14" fill="none" stroke={stroke} strokeWidth="2.5" />
          <circle cx="150" cy="180" r="5" fill={stroke} />
        </g>
      );

    case 'belial':
      // Diplomatic scales & twin olive-blade crest
      return (
        <g>
          <line x1="150" y1="112" x2="150" y2="242" stroke={stroke} strokeWidth="2.4" />
          <path d="M100 146 L200 146" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M110 146 L96 186 L124 186 Z" fill={fillSoft} stroke={stroke} strokeWidth="1.5" />
          <path d="M190 146 L176 186 L204 186 Z" fill={fillSoft} stroke={stroke} strokeWidth="1.5" />
          <path d="M90 186 Q110 202 130 186 Z" fill={stroke} fillOpacity="0.88" />
          <path d="M170 186 Q190 202 210 186 Z" fill={stroke} fillOpacity="0.88" />
          <polygon points="150,118 160,132 150,144 140,132" fill={accent} stroke={stroke} strokeWidth="1.5" />
          <path d="M126 242 L174 242" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <path d="M118 228 Q150 206 182 228" fill="none" stroke={stroke} strokeWidth="1.5" strokeOpacity="0.7" />
        </g>
      );

    case 'leviathan':
      // Coiled ancient sea serpent & deep tidal rings
      return (
        <g>
          <circle cx="150" cy="180" r="68" fill="none" stroke={accent} strokeWidth="2" strokeOpacity="0.6" />
          <path
            d="M150 116 C198 116, 214 164, 186 202 C164 232, 122 232, 106 200 C92 172, 108 140, 140 138 C166 136, 178 160, 166 182 C156 198, 134 196, 128 180"
            fill="none"
            stroke={stroke}
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M150 116 C198 116, 214 164, 186 202 C164 232, 122 232, 106 200 C92 172, 108 140, 140 138 C166 136, 178 160, 166 182"
            fill="none"
            stroke={accent}
            strokeWidth="2.5"
            strokeDasharray="4 7"
            strokeLinecap="round"
          />
          <path d="M142 108 L150 96 L158 108" fill="none" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="128" cy="176" r="6" fill={stroke} />
          <path d="M98 242 Q124 232 150 242 T202 242" fill="none" stroke={accent} strokeWidth="2.2" />
        </g>
      );

    case 'astaroth':
      // Celestial astrolabe, hourglass & serpent ring
      return (
        <g>
          <circle cx="150" cy="180" r="66" fill={fillSoft} stroke={stroke} strokeWidth="2" />
          <ellipse cx="150" cy="180" rx="66" ry="26" fill="none" stroke={stroke} strokeWidth="1.4" transform="rotate(-24 150 180)" />
          <ellipse cx="150" cy="180" rx="66" ry="26" fill="none" stroke={accent} strokeWidth="1.6" transform="rotate(24 150 180)" />
          <path d="M126 138 L174 138 L150 178 L174 222 L126 222 L150 178 Z" fill={stroke} fillOpacity="0.86" stroke="#f6f1e7" strokeWidth="1" />
          <circle cx="150" cy="112" r="6" fill={stroke} />
          <path d="M112 132 L114 138 L120 140 L114 142 L112 148 L110 142 L104 140 L110 138 Z" fill={stroke} />
          <path d="M192 214 L194 219 L199 221 L194 223 L192 228 L190 223 L185 221 L190 219 Z" fill={stroke} />
        </g>
      );

    case 'azazel':
      // Gilded sweeping ram horns & beveled looking glass
      return (
        <g>
          <path
            d="M150 162 C122 108, 78 134, 96 178 C108 202, 134 190, 128 170"
            fill="none"
            stroke={stroke}
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M150 162 C178 108, 222 134, 204 178 C192 202, 166 190, 172 170"
            fill="none"
            stroke={stroke}
            strokeWidth="7"
            strokeLinecap="round"
          />
          <ellipse cx="150" cy="184" rx="28" ry="38" fill={accent} fillOpacity="0.72" stroke={stroke} strokeWidth="3" />
          <line x1="138" y1="166" x2="158" y2="200" stroke="#f6f1e7" strokeWidth="1.5" strokeOpacity="0.45" />
          <path d="M150 222 L150 250 M138 242 L162 242" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
        </g>
      );

    case 'mephistopheles':
      // Crimson wax seal, parchment scroll & quill
      return (
        <g>
          <rect x="108" y="122" width="84" height="114" rx="3" fill="#f6f1e7" fillOpacity="0.12" stroke={stroke} strokeWidth="2" />
          <line x1="122" y1="146" x2="178" y2="146" stroke={stroke} strokeWidth="1.6" strokeOpacity="0.75" />
          <line x1="122" y1="162" x2="170" y2="162" stroke={stroke} strokeWidth="1.6" strokeOpacity="0.75" />
          <line x1="122" y1="178" x2="176" y2="178" stroke={stroke} strokeWidth="1.6" strokeOpacity="0.75" />
          <circle cx="150" cy="216" r="22" fill={accent} stroke={stroke} strokeWidth="2" />
          <path d="M142 216 L150 206 L158 216 L150 226 Z" fill={stroke} />
          <path
            d="M198 112 C180 132, 166 156, 152 194 C168 176, 194 150, 206 118 Z"
            fill={stroke}
            fillOpacity="0.9"
          />
          <line x1="200" y1="114" x2="146" y2="198" stroke="#1c1b19" strokeWidth="1.5" />
        </g>
      );

    case 'bifrons':
      // Twin nocturnal lanterns & architect compass
      return (
        <g>
          <path d="M150 112 L116 238 M150 112 L184 238" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" />
          <path d="M124 196 Q150 212 176 196" fill="none" stroke={stroke} strokeWidth="2" />
          <circle cx="150" cy="112" r="10" fill={accent} stroke={stroke} strokeWidth="2" />
          {/* Left lantern */}
          <rect x="92" y="152" width="22" height="30" rx="2" fill={stroke} fillOpacity="0.88" />
          <path d="M90 152 L103 140 L116 152 Z" fill={stroke} />
          {/* Right lantern */}
          <rect x="186" y="152" width="22" height="30" rx="2" fill={stroke} fillOpacity="0.88" />
          <path d="M184 152 L197 140 L210 152 Z" fill={stroke} />
          <circle cx="103" cy="167" r="5" fill={accent} />
          <circle cx="197" cy="167" r="5" fill={accent} />
        </g>
      );

    case 'stolas':
      // Crowned owl & starfield constellation
      return (
        <g>
          <path d="M128 134 L136 114 L150 128 L164 114 L172 134 Z" fill={stroke} />
          <ellipse cx="150" cy="188" rx="40" ry="52" fill={fillSoft} stroke={stroke} strokeWidth="2.4" />
          <circle cx="150" cy="156" r="24" fill={accent} fillOpacity="0.45" stroke={stroke} strokeWidth="2" />
          <circle cx="140" cy="154" r="7" fill={stroke} />
          <circle cx="160" cy="154" r="7" fill={stroke} />
          <circle cx="140" cy="154" r="2.6" fill="#14202c" />
          <circle cx="160" cy="154" r="2.6" fill="#14202c" />
          <polygon points="150,160 145,169 155,169" fill={stroke} />
          <path d="M118 190 Q150 220 182 190" fill="none" stroke={stroke} strokeWidth="1.6" strokeOpacity="0.7" />
          <path d="M132 208 Q150 228 168 208" fill="none" stroke={stroke} strokeWidth="1.4" strokeOpacity="0.6" />
          <path d="M104 128 L106 134 L112 136 L106 138 L104 144 L102 138 L96 136 L102 134 Z" fill={stroke} />
          <path d="M196 122 L198 127 L203 129 L198 131 L196 136 L194 131 L189 129 L194 127 Z" fill={stroke} />
        </g>
      );

    case 'abaddon':
      // Eclipsed solar ring & abyssal key
      return (
        <g>
          <circle cx="150" cy="158" r="46" fill={accent} fillOpacity="0.75" stroke={stroke} strokeWidth="2.4" />
          <circle cx="164" cy="150" r="36" fill="#210e0c" stroke={stroke} strokeWidth="1.5" />
          <path
            d="M150 204 L150 256 M150 236 L168 236 M150 248 L164 248"
            stroke={stroke}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <circle cx="150" cy="158" r="62" fill="none" stroke={stroke} strokeWidth="1" strokeDasharray="3 8" />
        </g>
      );

    default:
      // Fallback monogrammed medallion (also covers the 6 painted demons if an image ever fails)
      return (
        <g>
          <circle cx="150" cy="180" r="62" fill={fillSoft} stroke={stroke} strokeWidth="2" />
          <circle cx="150" cy="180" r="50" fill="none" stroke={accent} strokeWidth="1.5" />
          <text
            x="150"
            y="198"
            textAnchor="middle"
            fill={stroke}
            fontFamily="Cormorant Garamond, Georgia, serif"
            fontSize="62"
            fontWeight="600"
          >
            {kind.charAt(0).toUpperCase()}
          </text>
        </g>
      );
  }
}

export function DemonArtwork({
  demon,
  className = '',
  aspectClass = 'aspect-[3/4]',
  showCaptionPlate = false,
  priority = false,
}: DemonArtworkProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const useImage = Boolean(demon.imagePath) && !imgFailed;

  return (
    <div
      className={`relative overflow-hidden ${aspectClass} ${className}`}
      style={{
        background: `linear-gradient(155deg, ${demon.palette.bg} 0%, ${demon.palette.bgSecondary} 100%)`,
      }}
    >
      {useImage ? (
        <img
          src={demon.imagePath}
          alt={`${demon.name} — ${demon.epithet}`}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div className="relative h-full w-full flex flex-col items-center justify-center p-4">
          {/* Subtle radial illumination behind emblem */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `radial-gradient(circle at 50% 42%, ${demon.palette.accent}55 0%, transparent 66%)`,
            }}
          />
          <svg
            viewBox="0 0 300 400"
            className="relative h-full w-full"
            role="img"
            aria-label={`${demon.name} illuminated manuscript plate`}
          >
            {/* Outer illuminated manuscript border */}
            <rect
              x="14"
              y="14"
              width="272"
              height="372"
              fill="none"
              stroke={demon.palette.gold}
              strokeWidth="1.5"
              strokeOpacity="0.72"
            />
            <rect
              x="22"
              y="22"
              width="256"
              height="356"
              fill="none"
              stroke={demon.palette.gold}
              strokeWidth="0.9"
              strokeOpacity="0.45"
            />
            {/* Corner diamond florets */}
            {[
              [22, 22],
              [278, 22],
              [22, 378],
              [278, 378],
            ].map(([cx, cy]) => (
              <polygon
                key={`${cx}-${cy}`}
                points={`${cx},${cy - 6} ${cx + 6},${cy} ${cx},${cy + 6} ${cx - 6},${cy}`}
                fill={demon.palette.gold}
              />
            ))}

            {/* Plate header */}
            <text
              x="150"
              y="58"
              textAnchor="middle"
              fill={demon.palette.gold}
              fontFamily="IBM Plex Mono, monospace"
              fontSize="11"
              letterSpacing="3"
            >
              {demon.plateNumber.toUpperCase()}
            </text>

            {/* Arch frame behind heraldic emblem */}
            <path
              d="M72 256 L72 156 Q72 86 150 86 Q228 86 228 156 L228 256 Z"
              fill="none"
              stroke={demon.palette.gold}
              strokeWidth="1"
              strokeOpacity="0.42"
            />

            <HeraldicEmblem
              kind={demon.id}
              gold={demon.palette.gold}
              accent={demon.palette.accent}
            />

            {/* Hairline divider */}
            <line
              x1="68"
              y1="286"
              x2="232"
              y2="286"
              stroke={demon.palette.gold}
              strokeWidth="1"
              strokeOpacity="0.55"
            />

            {/* Name on folio plate */}
            <text
              x="150"
              y="324"
              textAnchor="middle"
              fill={demon.palette.inkOnBg}
              fontFamily="Cormorant Garamond, Georgia, serif"
              fontSize="32"
              fontWeight="600"
            >
              {demon.name}
            </text>
            <text
              x="150"
              y="349"
              textAnchor="middle"
              fill={demon.palette.gold}
              fontFamily="Cormorant Garamond, Georgia, serif"
              fontStyle="italic"
              fontSize="14"
            >
              {demon.tradition}
            </text>
          </svg>
        </div>
      )}

      {showCaptionPlate && useImage && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-4 pb-3.5 pt-10">
          <p className="font-mono text-[11px] tracking-[0.14em] text-[#e5cfa0] uppercase">
            {demon.plateNumber}
          </p>
          <p className="font-serif text-xl font-semibold leading-tight text-[#fbf8f2]">
            {demon.name}
          </p>
        </div>
      )}
    </div>
  );
}
