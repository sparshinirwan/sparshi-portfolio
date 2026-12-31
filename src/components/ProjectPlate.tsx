import type { ProjectItem } from "@/data/site";

interface ProjectPlateProps {
  variant: ProjectItem["plateVariant"];
  compact?: boolean;
}

/**
 * Editorial conceptual diagrams representing each project's system domain.
 * Intentionally labeled as conceptual schematics — never fabricated screenshots
 * or synthetic metrics.
 */
export function ProjectPlate({ variant, compact = false }: ProjectPlateProps) {
  const paddingClass = compact ? "p-5" : "p-6 sm:p-8";

  if (variant === "tactiq") {
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#1E2328] text-[#EDEAE2] ${paddingClass}`}
      >
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#9EA8B2]">
          <span>Conceptual Vision Pipeline</span>
          <span>YOLO · OpenCV</span>
        </div>

        {/* Minimalist football pitch tactical schematic */}
        <div className="my-5 flex items-center justify-center">
          <svg
            viewBox="0 0 600 320"
            className="w-full max-w-[620px] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            role="img"
            aria-label="Conceptual football pitch diagram showing computer vision detection boxes and movement vectors"
          >
            {/* Pitch outline */}
            <rect
              x="24"
              y="24"
              width="552"
              height="272"
              fill="#232B31"
              stroke="rgba(237,234,226,0.28)"
              strokeWidth="1.2"
            />
            {/* Halfway line & center circle */}
            <line
              x1="300"
              y1="24"
              x2="300"
              y2="296"
              stroke="rgba(237,234,226,0.2)"
              strokeWidth="1"
            />
            <circle
              cx="300"
              cy="160"
              r="46"
              fill="none"
              stroke="rgba(237,234,226,0.2)"
              strokeWidth="1"
            />
            <circle cx="300" cy="160" r="2.5" fill="rgba(237,234,226,0.4)" />

            {/* Penalty boxes */}
            <rect
              x="24"
              y="88"
              width="82"
              height="144"
              fill="none"
              stroke="rgba(237,234,226,0.2)"
              strokeWidth="1"
            />
            <rect
              x="494"
              y="88"
              width="82"
              height="144"
              fill="none"
              stroke="rgba(237,234,226,0.2)"
              strokeWidth="1"
            />

            {/* Conceptual passing / spatial linkage lines */}
            <path
              d="M170 112 L255 142 L340 108 L422 162 L352 214 L255 142"
              fill="none"
              stroke="#6D97BC"
              strokeWidth="1.1"
              strokeDasharray="4 4"
              opacity="0.7"
            />

            {/* Detection bounding boxes (conceptual) */}
            {[
              { x: 158, y: 98, color: "#7CA6CC" },
              { x: 243, y: 128, color: "#7CA6CC" },
              { x: 328, y: 94, color: "#EDEAE2" },
              { x: 410, y: 148, color: "#7CA6CC" },
              { x: 340, y: 200, color: "#EDEAE2" },
              { x: 218, y: 218, color: "#7CA6CC" },
              { x: 468, y: 126, color: "#EDEAE2" },
            ].map((node, i) => (
              <g key={i}>
                <rect
                  x={node.x}
                  y={node.y}
                  width="24"
                  height="28"
                  fill="none"
                  stroke={node.color}
                  strokeWidth="1.1"
                  opacity="0.85"
                />
                <circle cx={node.x + 12} cy={node.y + 14} r="3.5" fill={node.color} />
              </g>
            ))}

            {/* Ball marker */}
            <circle cx="304" cy="146" r="5" fill="#F7F4EE" stroke="#3B5B78" strokeWidth="1.5" />

            {/* Subtle coordinate corners */}
            <text x="34" y="42" fill="rgba(237,234,226,0.4)" fontFamily="monospace" fontSize="9">
              FRAME INPUT
            </text>
            <text x="566" y="42" textAnchor="end" fill="rgba(124,166,204,0.85)" fontFamily="monospace" fontSize="9">
              DETECT &amp; TRACK
            </text>
            <text x="34" y="286" fill="rgba(237,234,226,0.38)" fontFamily="monospace" fontSize="9">
              TACTICAL OVERLAY SCHEMATIC
            </text>
          </svg>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-[#9EA8B2]">
          <span>Frames → Detection → Spatial Overlay</span>
          <span>Schematic Diagram</span>
        </div>
      </div>
    );
  }

  if (variant === "tryyonyou") {
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#ECE6DA] text-[#18191A] ${paddingClass}`}
      >
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.15em] text-[#5B564D]">
          <span>Conceptual Flow</span>
          <span>FashionTech SaaS</span>
        </div>

        <div className="my-6 flex items-center justify-center">
          <svg
            viewBox="0 0 420 230"
            className="w-full max-w-[420px] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            role="img"
            aria-label="Conceptual virtual try-on layering diagram"
          >
            {/* Input frame A */}
            <rect x="20" y="34" width="96" height="148" fill="#F7F4EE" stroke="#18191A" strokeWidth="1" opacity="0.85" />
            <circle cx="68" cy="72" r="14" fill="none" stroke="#69665F" strokeWidth="1" />
            <path d="M44 156 C44 114, 92 114, 92 156" fill="none" stroke="#69665F" strokeWidth="1" />
            <text x="68" y="202" textAnchor="middle" fill="#69665F" fontFamily="monospace" fontSize="9">
              SUBJECT
            </text>

            {/* Garment layer B */}
            <rect x="162" y="34" width="96" height="148" fill="#E6EDF3" stroke="#3B5B78" strokeWidth="1" />
            <path
              d="M186 78 L210 66 L234 78 L244 102 L228 108 L224 94 L224 146 L196 146 L196 94 L192 108 L176 102 Z"
              fill="none"
              stroke="#3B5B78"
              strokeWidth="1.2"
            />
            <text x="210" y="202" textAnchor="middle" fill="#3B5B78" fontFamily="monospace" fontSize="9">
              GARMENT
            </text>

            {/* Connectors */}
            <line x1="116" y1="108" x2="162" y2="108" stroke="#BDB4A4" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="258" y1="108" x2="304" y2="108" stroke="#3B5B78" strokeWidth="1" strokeDasharray="3 3" />

            {/* Output frame C */}
            <rect x="304" y="34" width="96" height="148" fill="#1E2328" stroke="#18191A" strokeWidth="1" />
            <circle cx="352" cy="72" r="14" fill="none" stroke="#EDEAE2" strokeWidth="1" opacity="0.7" />
            <path
              d="M332 104 L352 94 L372 104 L376 154 L328 154 Z"
              fill="rgba(124,166,204,0.22)"
              stroke="#7CA6CC"
              strokeWidth="1.1"
            />
            <text x="352" y="202" textAnchor="middle" fill="#18191A" fontFamily="monospace" fontSize="9">
              PREVIEW
            </text>
          </svg>
        </div>

        <div className="flex items-center justify-between border-t border-[#C9C1B3] pt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-[#5B564D]">
          <span>Next.js · Computer Vision</span>
          <span>Schematic Diagram</span>
        </div>
      </div>
    );
  }

  if (variant === "news-bias") {
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#E6EDF3] text-[#18191A] ${paddingClass}`}
      >
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.15em] text-[#35516B]">
          <span>Conceptual Comparison</span>
          <span>NLP &amp; Framing</span>
        </div>

        <div className="my-6 flex items-center justify-center">
          <svg
            viewBox="0 0 420 220"
            className="w-full max-w-[420px] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            role="img"
            aria-label="Conceptual news aggregation diagram mapping multiple sources into comparative framing axis"
          >
            {/* Source cards */}
            {[36, 94, 152].map((y, idx) => (
              <g key={y}>
                <rect x="24" y={y} width="122" height="36" fill="#F7F4EE" stroke="#3B5B78" strokeWidth="0.9" opacity="0.9" />
                <line x1="36" y1={y + 13} x2={98 + idx * 12} y2={y + 13} stroke="#18191A" strokeWidth="1.3" opacity="0.6" />
                <line x1="36" y1={y + 23} x2={126 - idx * 10} y2={y + 23} stroke="#69665F" strokeWidth="1" opacity="0.45" />
                <path
                  d={`M146 ${y + 18} C188 ${y + 18}, 188 112, 224 112`}
                  fill="none"
                  stroke="#3B5B78"
                  strokeWidth="1"
                  opacity="0.6"
                />
              </g>
            ))}

            {/* NLP analysis hub */}
            <circle cx="242" cy="112" r="22" fill="#18191A" />
            <text x="242" y="115" textAnchor="middle" fill="#F7F4EE" fontFamily="monospace" fontSize="8.5">
              NLP
            </text>

            {/* Framing axis */}
            <line x1="286" y1="112" x2="396" y2="112" stroke="#18191A" strokeWidth="1.1" />
            <circle cx="310" cy="112" r="4" fill="#3B5B78" />
            <circle cx="342" cy="112" r="4" fill="#F7F4EE" stroke="#18191A" strokeWidth="1.2" />
            <circle cx="378" cy="112" r="4" fill="#3B5B78" opacity="0.65" />
            <text x="342" y="140" textAnchor="middle" fill="#4E4F52" fontFamily="monospace" fontSize="9">
              COMPARATIVE VIEW
            </text>
            <line x1="264" y1="112" x2="286" y2="112" stroke="#3B5B78" strokeWidth="1" strokeDasharray="3 3" />
          </svg>
        </div>

        <div className="flex items-center justify-between border-t border-[#3B5B78]/25 pt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-[#2C465E]">
          <span>Multi-Source → Analysis</span>
          <span>Schematic Diagram</span>
        </div>
      </div>
    );
  }

  if (variant === "plagiarism") {
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#F1ECE2] text-[#18191A] ${paddingClass}`}
      >
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.15em] text-[#5B564D]">
          <span>Text Similarity</span>
          <span>Python · NLP</span>
        </div>

        <div className="my-5 flex items-center justify-center">
          <svg
            viewBox="0 0 420 190"
            className="w-full max-w-[400px] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            role="img"
            aria-label="Conceptual document similarity comparison diagram"
          >
            {/* Document A */}
            <rect x="28" y="24" width="144" height="142" fill="#F7F4EE" stroke="#BDB4A4" strokeWidth="1" />
            {[48, 66, 84, 102, 120, 138].map((y, i) => (
              <rect
                key={y}
                x="44"
                y={y}
                width={i === 1 || i === 3 ? 110 : 96 - (i % 2) * 14}
                height="6"
                fill={i === 1 || i === 3 ? "#3B5B78" : "#D8D1C4"}
                opacity={i === 1 || i === 3 ? 0.65 : 0.85}
              />
            ))}

            {/* Document B */}
            <rect x="248" y="24" width="144" height="142" fill="#F7F4EE" stroke="#BDB4A4" strokeWidth="1" />
            {[48, 66, 84, 102, 120, 138].map((y, i) => (
              <rect
                key={y}
                x="264"
                y={y}
                width={i === 2 || i === 3 ? 110 : 92}
                height="6"
                fill={i === 2 || i === 3 ? "#3B5B78" : "#D8D1C4"}
                opacity={i === 2 || i === 3 ? 0.65 : 0.85}
              />
            ))}

            {/* Alignment links */}
            <path d="M154 69 C202 69, 202 87, 264 87" fill="none" stroke="#3B5B78" strokeWidth="1.2" strokeDasharray="3 3" />
            <line x1="154" y1="105" x2="264" y2="105" stroke="#3B5B78" strokeWidth="1.2" strokeDasharray="3 3" />
          </svg>
        </div>

        <div className="flex items-center justify-between border-t border-[#C9C1B3] pt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-[#5B564D]">
          <span>Preprocess → Compare Overlap</span>
          <span>Schematic Diagram</span>
        </div>
      </div>
    );
  }

  if (variant === "mental-health") {
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#22282B] text-[#EDEAE2] ${paddingClass}`}
      >
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.15em] text-[#9EA8AD]">
          <span>ICIVC 2025 · Companion Study</span>
          <span>Springer LNNS</span>
        </div>

        <div className="my-5 flex items-center justify-center">
          <svg
            viewBox="0 0 420 190"
            className="w-full max-w-[400px] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            role="img"
            aria-label="Conceptual conversational AI research diagram"
          >
            {/* Concentric calm arcs */}
            <circle cx="210" cy="95" r="72" fill="none" stroke="rgba(237,234,226,0.12)" strokeWidth="1" />
            <circle cx="210" cy="95" r="50" fill="none" stroke="rgba(124,166,204,0.32)" strokeWidth="1" />
            <circle cx="210" cy="95" r="28" fill="rgba(124,166,204,0.15)" stroke="#7CA6CC" strokeWidth="1.1" />

            {/* Dialogue bars */}
            <rect x="44" y="54" width="88" height="22" rx="2" fill="rgba(237,234,226,0.12)" stroke="rgba(237,234,226,0.3)" strokeWidth="0.9" />
            <rect x="288" y="114" width="88" height="22" rx="2" fill="rgba(124,166,204,0.2)" stroke="#7CA6CC" strokeWidth="0.9" />

            <line x1="132" y1="65" x2="182" y2="85" stroke="rgba(237,234,226,0.35)" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="238" y1="105" x2="288" y2="125" stroke="rgba(124,166,204,0.55)" strokeWidth="1" strokeDasharray="3 3" />

            <text x="210" y="98" textAnchor="middle" fill="#EDEAE2" fontFamily="monospace" fontSize="9">
              CONTEXT
            </text>
          </svg>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-[#9EA8AD]">
          <span>Accessibility · Safety · NLP</span>
          <span>Research Schematic</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#EAE6DF] text-[#18191A] ${paddingClass}`}
    >
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.15em] text-[#5B564D]">
        <span>Enterprise Architecture</span>
        <span>Next.js · Supabase</span>
      </div>

      <div className="my-5 flex items-center justify-center">
        <svg
          viewBox="0 0 540 190"
          className="w-full max-w-[520px] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          role="img"
          aria-label="Conceptual enterprise partner dashboard structure diagram"
        >
          {/* Outer frame */}
          <rect x="24" y="18" width="492" height="154" fill="#F7F4EE" stroke="#BDB4A4" strokeWidth="1" />
          {/* Sidebar */}
          <rect x="24" y="18" width="96" height="154" fill="#EFEAE0" stroke="#BDB4A4" strokeWidth="0.8" />
          {[44, 68, 92, 116].map((y) => (
            <rect key={y} x="40" y={y} width="60" height="7" fill="#BDB4A4" opacity="0.65" />
          ))}

          {/* Top structural blocks */}
          <rect x="140" y="38" width="110" height="36" fill="#E6EDF3" stroke="#3B5B78" strokeWidth="0.9" />
          <rect x="264" y="38" width="110" height="36" fill="#EFEAE0" stroke="#D8D1C4" strokeWidth="0.9" />
          <rect x="388" y="38" width="108" height="36" fill="#EFEAE0" stroke="#D8D1C4" strokeWidth="0.9" />

          {/* Structural table ledger rows */}
          {[96, 118, 140].map((y) => (
            <g key={y}>
              <line x1="140" y1={y} x2="496" y2={y} stroke="#D8D1C4" strokeWidth="0.9" />
              <rect x="140" y={y + 7} width="96" height="6" fill="#4E4F52" opacity="0.35" />
              <rect x="268" y={y + 7} width="64" height="6" fill="#3B5B78" opacity="0.35" />
              <rect x="424" y={y + 7} width="52" height="6" fill="#4E4F52" opacity="0.25" />
            </g>
          ))}
        </svg>
      </div>

      <div className="flex items-center justify-between border-t border-[#C9C1B3] pt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-[#5B564D]">
        <span>Profiles · Pipeline · Reporting</span>
        <span>Conceptual Wireframe</span>
      </div>
    </div>
  );
}
