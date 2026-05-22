"use client";
import { useLang } from "@/lib/i18n";
import { NODES, ROUTES, TradeNode } from "@/data/trade";
import { useState } from "react";

const KIND_COLOR: Record<TradeNode["kind"], string> = {
  miletus: "#e6c071",
  greek: "#5fd4c4",
  phoenician: "#c2553f",
  egyptian: "#c9a24b",
  babylonian: "#8a7bd8",
  persian: "#6fe3f0",
};

export function MediterraneanMap() {
  const { lang } = useLang();
  const [active, setActive] = useState<string | null>("miletus");
  const byId = (id: string) => NODES.find((n) => n.id === id)!;
  const sel = active ? byId(active) : null;

  return (
    <div>
      <svg viewBox="0 0 1000 520" className="w-full">
        <defs>
          <radialGradient id="sea-glow" cx="59%" cy="38%" r="60%">
            <stop offset="0%" stopColor="rgba(28,74,110,0.5)" />
            <stop offset="100%" stopColor="rgba(7,13,24,0)" />
          </radialGradient>
          <filter id="soft"><feGaussianBlur stdDeviation="2.4" /></filter>
        </defs>

        {/* sea field */}
        <rect width="1000" height="520" fill="url(#sea-glow)" />
        {/* stylised coastlines — abstract, not cartographic */}
        <path d="M0,150 Q220,120 360,170 T620,150 Q720,120 820,150 L1000,130"
          fill="none" stroke="rgba(95,212,196,0.18)" strokeWidth="1.2" />
        <path d="M460,210 Q560,250 640,300 T760,470"
          fill="none" stroke="rgba(95,212,196,0.14)" strokeWidth="1.2" />
        <path d="M820,180 Q900,240 940,360"
          fill="none" stroke="rgba(95,212,196,0.14)" strokeWidth="1.2" />

        {/* meridian grid */}
        {Array.from({ length: 10 }).map((_, i) => (
          <line key={`v${i}`} x1={i * 110 + 30} y1={0} x2={i * 110 + 30} y2={520}
            stroke="rgba(95,212,196,0.05)" />
        ))}
        {Array.from({ length: 5 }).map((_, i) => (
          <line key={`h${i}`} x1={0} y1={i * 110 + 40} x2={1000} y2={i * 110 + 40}
            stroke="rgba(95,212,196,0.05)" />
        ))}

        {/* routes */}
        {ROUTES.map((r, i) => {
          const a = byId(r.from), b = byId(r.to);
          const isActive = active === r.from || active === r.to;
          const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2 - 28;
          return (
            <path key={i} d={`M${a.x},${a.y} Q${mx},${my} ${b.x},${b.y}`}
              fill="none"
              stroke={isActive ? "rgba(230,192,113,0.6)" : "rgba(95,212,196,0.22)"}
              strokeWidth={isActive ? 1.6 : 1}
              strokeDasharray="3 4" />
          );
        })}

        {/* a sailing dot animating Miletus → Babylon */}
        <circle r="2.5" fill="#e6c071">
          <animateMotion dur="9s" repeatCount="indefinite"
            path="M590,196 Q737,118 884,300" />
        </circle>

        {/* nodes */}
        {NODES.map((n) => {
          const isM = n.kind === "miletus";
          const on = active === n.id;
          return (
            <g key={n.id} onMouseEnter={() => setActive(n.id)} className="cursor-pointer">
              {on && <circle cx={n.x} cy={n.y} r={isM ? 18 : 13} fill={KIND_COLOR[n.kind]} opacity="0.18" filter="url(#soft)" />}
              <circle cx={n.x} cy={n.y} r={isM ? 6 : 4}
                fill={KIND_COLOR[n.kind]} stroke="#070d18" strokeWidth="1" />
              {isM && <circle cx={n.x} cy={n.y} r="11" fill="none" stroke="#e6c071" strokeWidth="1" opacity="0.6" />}
              <text x={n.x + (n.x > 850 ? -8 : 9)} y={n.y + 3}
                textAnchor={n.x > 850 ? "end" : "start"}
                fontSize="11" fontFamily="JetBrains Mono"
                fill={on ? "#eaf0f6" : "#aebccd"}>
                {lang === "zh" ? n.name_zh : n.name_en}
              </text>
            </g>
          );
        })}
      </svg>

      {sel && (
        <div className="mt-3 panel rounded-md p-3 flex items-start gap-3">
          <span className="h-3 w-3 rounded-full mt-1 shrink-0" style={{ background: KIND_COLOR[sel.kind] }} />
          <div>
            <div className="h-display text-lg text-parch">{lang === "zh" ? sel.name_zh : sel.name_en}</div>
            <div className="text-[13px] text-ink-dim font-serif leading-relaxed">{lang === "zh" ? sel.gift_zh : sel.gift_en}</div>
          </div>
        </div>
      )}
    </div>
  );
}
