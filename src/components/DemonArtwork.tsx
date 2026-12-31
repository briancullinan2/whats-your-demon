import { useState } from 'react';
import type { DemonProfile, MedallionKind } from '../types/demon';

interface DemonArtworkProps {
  demon: DemonProfile;
  className?: string;
  aspectClass?: string;
  showCaptionPlate?: boolean;
  priority?: boolean;
}

/**
 * Combines an anthropomorphized crowned/horned/winged silhouette with
 * classical gilded symbology for every demon without a raster oil painting.
 */
function SymbolicCharacterEmblem({
  kind,
  gold,
  accent,
  bg,
}: {
  kind: MedallionKind;
  gold: string;
  accent: string;
  bg: string;
}) {
  const veil = 'rgba(246, 241, 231, 0.10)';

  const renderAnthropomorphBust = (opts: {
    horns?: 'ram' | 'crown' | 'curved' | 'ears' | 'halo' | 'antlers' | 'none';
    wings?: boolean;
    eyes?: 'serene' | 'glow' | 'glasses' | 'multiple' | 'wink';
  }) => {
    const { horns = 'curved', wings = false, eyes = 'serene' } = opts;
    return (
      <g>
        {wings && (
          <g>
            <path
              d="M150 186 C116 146, 80 138, 66 172 C80 184, 96 184, 108 194 C86 202, 82 220, 96 232 C116 226, 134 212, 150 202 Z"
              fill={accent}
              fillOpacity="0.65"
              stroke={gold}
              strokeWidth="1.4"
            />
            <path
              d="M150 186 C184 146, 220 138, 234 172 C220 184, 204 184, 192 194 C214 202, 218 220, 204 232 C184 226, 166 212, 150 202 Z"
              fill={accent}
              fillOpacity="0.65"
              stroke={gold}
              strokeWidth="1.4"
            />
          </g>
        )}

        {/* Cloaked shoulders */}
        <path
          d="M96 266 C100 222, 120 202, 150 202 C180 202, 200 222, 204 266 Z"
          fill={bg}
          stroke={gold}
          strokeWidth="1.8"
        />
        <path
          d="M124 208 L150 236 L176 208"
          fill="none"
          stroke={gold}
          strokeWidth="1.4"
          strokeOpacity="0.85"
        />

        {/* Horns / Headgear */}
        {horns === 'ram' && (
          <g fill="none" stroke={gold} strokeWidth="5" strokeLinecap="round">
            <path d="M132 146 C108 112, 84 134, 100 164 C110 176, 122 170, 120 158" />
            <path d="M168 146 C192 112, 216 134, 200 164 C190 176, 178 170, 180 158" />
          </g>
        )}
        {horns === 'curved' && (
          <g fill={gold} fillOpacity="0.9">
            <path d="M134 146 C120 124, 118 112, 126 102 C128 118, 134 130, 142 142 Z" />
            <path d="M166 146 C180 124, 182 112, 174 102 C172 118, 166 130, 158 142 Z" />
          </g>
        )}
        {horns === 'antlers' && (
          <g fill="none" stroke={gold} strokeWidth="3.2" strokeLinecap="round">
            <path d="M136 144 C122 118, 108 106, 98 104 M120 120 L114 104 M128 128 L134 108" />
            <path d="M164 144 C178 118, 192 106, 202 104 M180 120 L186 104 M172 128 L166 108" />
          </g>
        )}
        {horns === 'crown' && (
          <path
            d="M126 142 L130 116 L142 130 L150 110 L158 130 L170 116 L174 142 Z"
            fill={gold}
            stroke="#f6f1e7"
            strokeWidth="0.9"
          />
        )}
        {horns === 'ears' && (
          <g fill={gold} fillOpacity="0.88">
            <polygon points="126,148 118,112 142,138" />
            <polygon points="174,148 182,112 158,138" />
          </g>
        )}
        {horns === 'halo' && (
          <g>
            <circle cx="150" cy="146" r="46" fill="none" stroke={gold} strokeWidth="1.5" strokeDasharray="4 4" />
            <circle cx="150" cy="146" r="38" fill="none" stroke={gold} strokeWidth="1" strokeOpacity="0.65" />
          </g>
        )}

        {/* Sculptural Head / Visage */}
        <ellipse
          cx="150"
          cy="164"
          rx="26"
          ry="32"
          fill="#f6f1e7"
          fillOpacity="0.16"
          stroke={gold}
          strokeWidth="1.8"
        />

        {/* Eyes */}
        {eyes === 'serene' && (
          <g fill={gold}>
            <ellipse cx="140" cy="160" rx="4" ry="2.2" />
            <ellipse cx="160" cy="160" rx="4" ry="2.2" />
          </g>
        )}
        {eyes === 'glow' && (
          <g>
            <ellipse cx="140" cy="160" rx="5" ry="2.6" fill="#fbe29f" />
            <ellipse cx="160" cy="160" rx="5" ry="2.6" fill="#fbe29f" />
          </g>
        )}
        {eyes === 'glasses' && (
          <g fill="none" stroke={gold} strokeWidth="1.6">
            <circle cx="140" cy="160" r="6" fill="#141414" fillOpacity="0.7" />
            <circle cx="160" cy="160" r="6" fill="#141414" fillOpacity="0.7" />
            <line x1="146" y1="160" x2="154" y2="160" />
          </g>
        )}
        {eyes === 'multiple' && (
          <g fill="#fbe29f">
            <circle cx="140" cy="158" r="2.6" />
            <circle cx="160" cy="158" r="2.6" />
            <circle cx="150" cy="148" r="2.8" />
            <circle cx="132" cy="168" r="2" />
            <circle cx="168" cy="168" r="2" />
          </g>
        )}
        {eyes === 'wink' && (
          <g stroke={gold} strokeWidth="1.8" fill="none">
            <circle cx="140" cy="160" r="2.5" fill={gold} />
            <path d="M155 160 Q160 156 165 160" strokeLinecap="round" />
          </g>
        )}

        {/* Knowing subtle smile */}
        <path
          d="M142 178 Q150 183 158 177"
          fill="none"
          stroke={gold}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </g>
    );
  };

  // Outer celestial/orbital symbology shared across all plates
  const orbitRing = (
    <g opacity="0.55">
      <circle cx="150" cy="176" r="82" fill="none" stroke={gold} strokeWidth="1" strokeDasharray="3 6" />
      <circle cx="150" cy="176" r="72" fill={veil} stroke={gold} strokeWidth="1" />
    </g>
  );

  switch (kind) {
    case 'paimon':
      return (
        <g>
          {orbitRing}
          {[...Array(12)].map((_, i) => (
            <line
              key={i}
              x1="150"
              y1="82"
              x2="150"
              y2="98"
              stroke={gold}
              strokeWidth="1.6"
              transform={`rotate(${i * 30} 150 176)`}
            />
          ))}
          {renderAnthropomorphBust({ horns: 'crown', eyes: 'serene' })}
          {/* Brass horn emblems flanking */}
          <path d="M76 232 L108 214 L108 228 Z" fill={gold} fillOpacity="0.85" />
          <path d="M224 232 L192 214 L192 228 Z" fill={gold} fillOpacity="0.85" />
        </g>
      );

    case 'belial':
      return (
        <g>
          {orbitRing}
          {renderAnthropomorphBust({ horns: 'curved', eyes: 'wink' })}
          {/* Diplomatic balance scales orbiting shoulders */}
          <line x1="72" y1="154" x2="228" y2="154" stroke={gold} strokeWidth="1.4" strokeOpacity="0.7" />
          <path d="M68 188 L82 188 L75 170 Z" fill={gold} />
          <path d="M218 188 L232 188 L225 170 Z" fill={gold} />
          <circle cx="75" cy="196" r="8" fill={accent} stroke={gold} strokeWidth="1.2" />
          <circle cx="225" cy="196" r="8" fill={accent} stroke={gold} strokeWidth="1.2" />
        </g>
      );

    case 'astaroth':
      return (
        <g>
          {orbitRing}
          <ellipse cx="150" cy="176" rx="88" ry="26" fill="none" stroke={gold} strokeWidth="1.2" transform="rotate(-22 150 176)" />
          <ellipse cx="150" cy="176" rx="88" ry="26" fill="none" stroke={accent} strokeWidth="1.4" transform="rotate(22 150 176)" />
          {renderAnthropomorphBust({ horns: 'crown', eyes: 'multiple' })}
          {/* Hourglass medallion */}
          <path d="M140 218 L160 218 L150 232 L160 246 L140 246 L150 232 Z" fill={gold} />
        </g>
      );

    case 'mephistopheles':
      return (
        <g>
          {orbitRing}
          {renderAnthropomorphBust({ horns: 'curved', eyes: 'wink' })}
          {/* Wax seal & quill */}
          <circle cx="150" cy="236" r="14" fill={accent} stroke={gold} strokeWidth="1.8" />
          <path d="M196 120 C180 144, 174 168, 168 198 C182 182, 198 156, 206 126 Z" fill={gold} />
          <line x1="88" y1="224" x2="120" y2="224" stroke={gold} strokeWidth="1.4" />
          <line x1="88" y1="234" x2="116" y2="234" stroke={gold} strokeWidth="1.4" />
        </g>
      );

    case 'bifrons':
      return (
        <g>
          {orbitRing}
          {renderAnthropomorphBust({ horns: 'halo', eyes: 'serene' })}
          {/* Twin nocturnal lanterns & compass arms */}
          <rect x="78" y="168" width="18" height="26" rx="2" fill={gold} fillOpacity="0.9" />
          <circle cx="87" cy="181" r="4" fill={accent} />
          <rect x="204" y="168" width="18" height="26" rx="2" fill={gold} fillOpacity="0.9" />
          <circle cx="213" cy="181" r="4" fill={accent} />
          <path d="M150 88 L112 246 M150 88 L188 246" fill="none" stroke={gold} strokeWidth="1" strokeOpacity="0.45" />
        </g>
      );

    case 'abaddon':
      return (
        <g>
          {/* Eclipsed sun behind winged figure */}
          <circle cx="150" cy="146" r="56" fill={accent} fillOpacity="0.7" stroke={gold} strokeWidth="2" />
          <circle cx="164" cy="138" r="42" fill={bg} stroke={gold} strokeWidth="1.2" />
          {renderAnthropomorphBust({ horns: 'halo', wings: true, eyes: 'glow' })}
          <path d="M150 218 L150 258 M150 242 L166 242 M150 252 L162 252" stroke={gold} strokeWidth="3.2" strokeLinecap="round" />
        </g>
      );

    case 'mazikeen':
      return (
        <g>
          {orbitRing}
          {renderAnthropomorphBust({ horns: 'curved', eyes: 'glow' })}
          {/* Crossed twin crescent blades */}
          <path d="M84 126 L124 238" stroke={gold} strokeWidth="3" strokeLinecap="round" />
          <path d="M216 126 L176 238" stroke={gold} strokeWidth="3" strokeLinecap="round" />
          <circle cx="150" cy="236" r="8" fill={accent} stroke={gold} strokeWidth="1.5" />
        </g>
      );

    case 'pazuzu':
      return (
        <g>
          {orbitRing}
          {renderAnthropomorphBust({ horns: 'curved', wings: true, eyes: 'glow' })}
          {/* Swirling desert wind rings */}
          <path d="M74 224 Q112 208 150 224 T226 224" fill="none" stroke={gold} strokeWidth="1.6" />
          <path d="M82 242 Q116 230 150 242 T218 242" fill="none" stroke={accent} strokeWidth="1.6" />
        </g>
      );

    case 'baphomet':
      return (
        <g>
          {orbitRing}
          {/* Iconic crown torch between horns */}
          <circle cx="150" cy="96" r="9" fill="#fbe29f" stroke={gold} strokeWidth="1.5" />
          <path d="M144 106 L156 106 L150 130 Z" fill={gold} />
          {renderAnthropomorphBust({ horns: 'ram', wings: true, eyes: 'serene' })}
          {/* Inverted & upright equilibrium triangle */}
          <polygon points="150,214 166,244 134,244" fill="none" stroke={gold} strokeWidth="1.6" />
          <circle cx="94" cy="126" r="6" fill="none" stroke={gold} strokeWidth="1.4" />
          <circle cx="206" cy="126" r="6" fill={gold} />
        </g>
      );

    case 'chernabog':
      return (
        <g>
          <circle cx="150" cy="152" r="68" fill={accent} fillOpacity="0.35" stroke={gold} strokeWidth="1.2" />
          {renderAnthropomorphBust({ horns: 'curved', wings: true, eyes: 'glow' })}
          {/* Conductor crescent & mountain peak */}
          <path d="M86 266 L122 222 L150 244 L178 222 L214 266 Z" fill={bg} stroke={gold} strokeWidth="1.5" />
        </g>
      );

    case 'krampus':
      return (
        <g>
          {orbitRing}
          {renderAnthropomorphBust({ horns: 'antlers', eyes: 'glow' })}
          {/* Antique ledger bell & holly berry sigil */}
          <circle cx="150" cy="232" r="11" fill={gold} />
          <circle cx="150" cy="245" r="3" fill={bg} />
          <circle cx="102" cy="212" r="5" fill={accent} />
          <circle cx="198" cy="212" r="5" fill={accent} />
        </g>
      );

    case 'samael':
      return (
        <g>
          {orbitRing}
          {renderAnthropomorphBust({ horns: 'halo', wings: true, eyes: 'serene' })}
          {/* Prosecutor's feathered scale & crimson quill */}
          <path d="M150 212 L150 256 M126 226 L174 226" stroke={gold} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="126" cy="234" r="6" fill={accent} stroke={gold} strokeWidth="1.2" />
          <circle cx="174" cy="234" r="6" fill={gold} />
        </g>
      );

    case 'alastor':
      return (
        <g>
          {orbitRing}
          {renderAnthropomorphBust({ horns: 'ears', eyes: 'wink' })}
          {/* Vintage radio dial rings & broadcast waves */}
          <path d="M82 148 Q72 174 82 200 M218 148 Q228 174 218 200" fill="none" stroke={gold} strokeWidth="2" strokeLinecap="round" />
          <path d="M68 136 Q56 174 68 212 M232 136 Q244 174 232 212" fill="none" stroke={accent} strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="150" cy="236" r="10" fill={accent} stroke={gold} strokeWidth="1.6" />
          <line x1="150" y1="224" x2="150" y2="256" stroke={gold} strokeWidth="2" />
        </g>
      );

    case 'mara':
      return (
        <g>
          {orbitRing}
          {/* Blooming lotus-illusion halo */}
          {[-45, -22, 0, 22, 45].map((deg) => (
            <ellipse
              key={deg}
              cx="150"
              cy="98"
              rx="10"
              ry="24"
              fill={accent}
              fillOpacity="0.65"
              stroke={gold}
              strokeWidth="1.1"
              transform={`rotate(${deg} 150 176)`}
            />
          ))}
          {renderAnthropomorphBust({ horns: 'crown', eyes: 'wink' })}
          <circle cx="150" cy="236" r="12" fill="none" stroke={gold} strokeWidth="1.8" />
          <circle cx="150" cy="236" r="4" fill={gold} />
        </g>
      );

    default:
      return (
        <g>
          {orbitRing}
          {renderAnthropomorphBust({ horns: 'curved', wings: true, eyes: 'serene' })}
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
        <>
          <img
            src={demon.imagePath}
            alt={`${demon.name} — ${demon.epithet}`}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          {/* Wild esoteric gold-leaf sacred-geometry frame overlay uniting all organic portraits */}
          <svg
            viewBox="0 0 300 400"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <rect
              x="9"
              y="9"
              width="282"
              height="382"
              fill="none"
              stroke={demon.palette.gold}
              strokeWidth="1"
              strokeOpacity="0.62"
            />
            <rect
              x="14"
              y="14"
              width="272"
              height="372"
              fill="none"
              stroke={demon.palette.gold}
              strokeWidth="0.6"
              strokeOpacity="0.38"
            />
            {/* Delicate sweeping outer planetary ellipses */}
            <ellipse
              cx="150"
              cy="200"
              rx="144"
              ry="184"
              fill="none"
              stroke={demon.palette.gold}
              strokeWidth="0.65"
              strokeDasharray="3 5"
              strokeOpacity="0.42"
            />
            <ellipse
              cx="150"
              cy="200"
              rx="156"
              ry="96"
              fill="none"
              stroke={demon.palette.gold}
              strokeWidth="0.55"
              strokeOpacity="0.28"
              transform="rotate(-24 150 200)"
            />
            <ellipse
              cx="150"
              cy="200"
              rx="156"
              ry="96"
              fill="none"
              stroke={demon.palette.gold}
              strokeWidth="0.55"
              strokeOpacity="0.24"
              transform="rotate(24 150 200)"
            />
            {/* Corner sacred-geometry quarter arcs & miniature triangle seals */}
            <path d="M14 48 Q48 48 48 14" fill="none" stroke={demon.palette.gold} strokeWidth="0.95" strokeOpacity="0.62" />
            <path d="M286 48 Q252 48 252 14" fill="none" stroke={demon.palette.gold} strokeWidth="0.95" strokeOpacity="0.62" />
            <path d="M14 352 Q48 352 48 386" fill="none" stroke={demon.palette.gold} strokeWidth="0.95" strokeOpacity="0.62" />
            <path d="M286 352 Q252 352 252 386" fill="none" stroke={demon.palette.gold} strokeWidth="0.95" strokeOpacity="0.62" />
            <polygon points="27,22 33,32 21,32" fill="none" stroke={demon.palette.gold} strokeWidth="0.7" strokeOpacity="0.65" />
            <polygon points="273,32 279,22 267,22" fill="none" stroke={demon.palette.gold} strokeWidth="0.7" strokeOpacity="0.65" />
            {/* Corner diamond florets */}
            {[
              [14, 14],
              [286, 14],
              [14, 386],
              [286, 386],
            ].map(([cx, cy]) => (
              <polygon
                key={`img-${cx}-${cy}`}
                points={`${cx},${cy - 4.5} ${cx + 4.5},${cy} ${cx},${cy + 4.5} ${cx - 4.5},${cy}`}
                fill={demon.palette.gold}
                fillOpacity="0.88"
              />
            ))}
            {/* Top celestial star crest */}
            <circle cx="150" cy="14" r="9.5" fill={demon.palette.bgSecondary} fillOpacity="0.78" stroke={demon.palette.gold} strokeWidth="0.95" strokeOpacity="0.8" />
            <path d="M150 7.5 L151.8 12.2 L156.5 14 L151.8 15.8 L150 20.5 L148.2 15.8 L143.5 14 L148.2 12.2 Z" fill={demon.palette.gold} fillOpacity="0.95" />
            {/* Side planetary compass nodes */}
            <line x1="9" y1="200" x2="23" y2="200" stroke={demon.palette.gold} strokeWidth="0.9" strokeOpacity="0.72" />
            <line x1="277" y1="200" x2="291" y2="200" stroke={demon.palette.gold} strokeWidth="0.9" strokeOpacity="0.72" />
            <circle cx="14" cy="200" r="3" fill={demon.palette.bgSecondary} stroke={demon.palette.gold} strokeWidth="0.9" />
            <circle cx="286" cy="200" r="3" fill={demon.palette.bgSecondary} stroke={demon.palette.gold} strokeWidth="0.9" />
            {/* Subtle bottom crescent accent */}
            <path d="M144 386 A7 7 0 1 0 156 386 A5 5 0 1 1 144 386 Z" fill={demon.palette.gold} fillOpacity="0.75" />
          </svg>
        </>
      ) : (
        <div className="relative flex h-full w-full flex-col items-center justify-center p-3">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: `radial-gradient(circle at 50% 42%, ${demon.palette.accent}60 0%, transparent 68%)`,
            }}
          />
          <svg
            viewBox="0 0 300 400"
            className="relative h-full w-full"
            role="img"
            aria-label={`${demon.name} combined character and symbolic illuminated plate`}
          >
            <rect
              x="12"
              y="12"
              width="276"
              height="376"
              fill="none"
              stroke={demon.palette.gold}
              strokeWidth="1.5"
              strokeOpacity="0.72"
            />
            <rect
              x="20"
              y="20"
              width="260"
              height="360"
              fill="none"
              stroke={demon.palette.gold}
              strokeWidth="0.9"
              strokeOpacity="0.45"
            />
            {[
              [20, 20],
              [280, 20],
              [20, 380],
              [280, 380],
            ].map(([cx, cy]) => (
              <polygon
                key={`${cx}-${cy}`}
                points={`${cx},${cy - 6} ${cx + 6},${cy} ${cx},${cy + 6} ${cx - 6},${cy}`}
                fill={demon.palette.gold}
              />
            ))}

            <text
              x="150"
              y="52"
              textAnchor="middle"
              fill={demon.palette.gold}
              fontFamily="IBM Plex Mono, monospace"
              fontSize="10.5"
              letterSpacing="2.8"
            >
              {demon.plateNumber.toUpperCase()}
            </text>

            <path
              d="M64 268 L64 152 Q64 74 150 74 Q236 74 236 152 L236 268 Z"
              fill="none"
              stroke={demon.palette.gold}
              strokeWidth="1"
              strokeOpacity="0.42"
            />

            <SymbolicCharacterEmblem
              kind={demon.id}
              gold={demon.palette.gold}
              accent={demon.palette.accent}
              bg={demon.palette.bgSecondary}
            />

            <line
              x1="64"
              y1="292"
              x2="236"
              y2="292"
              stroke={demon.palette.gold}
              strokeWidth="1"
              strokeOpacity="0.55"
            />

            <text
              x="150"
              y="328"
              textAnchor="middle"
              fill={demon.palette.inkOnBg}
              fontFamily="Cormorant Garamond, Georgia, serif"
              fontSize="30"
              fontWeight="600"
            >
              {demon.name}
            </text>
            <text
              x="150"
              y="352"
              textAnchor="middle"
              fill={demon.palette.gold}
              fontFamily="Cormorant Garamond, Georgia, serif"
              fontStyle="italic"
              fontSize="13.5"
            >
              {demon.tradition}
            </text>
          </svg>
        </div>
      )}

      {showCaptionPlate && useImage && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-4 pb-3.5 pt-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#e5cfa0]">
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
