"use client";
import { useLang, bi } from "@/lib/i18n";

// ── Anaximander's suspended Earth: symmetry argument ──
export function SuspendedEarth() {
  const { lang } = useLang();
  return (
    <svg viewBox="0 0 360 360" className="w-full max-w-[420px] mx-auto">
      <defs>
        <radialGradient id="ap" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(95,212,196,0.0)" />
          <stop offset="78%" stopColor="rgba(95,212,196,0.0)" />
          <stop offset="100%" stopColor="rgba(95,212,196,0.16)" />
        </radialGradient>
      </defs>
      <circle cx="180" cy="180" r="170" fill="url(#ap)" />
      {/* rings of fire (sun, moon, stars) */}
      {[150, 110, 70].map((r, i) => (
        <circle key={i} cx="180" cy="180" r={r} fill="none"
          stroke={["#c9a24b","#e6c071","#6fe3f0"][i]} strokeOpacity="0.5" strokeDasharray="2 6" />
      ))}
      {/* equidistant spokes — the symmetry argument */}
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <line key={i} x1="180" y1="180"
          x2={180 + Math.cos(a) * 170} y2={180 + Math.sin(a) * 170}
          stroke="rgba(95,212,196,0.10)" />;
      })}
      {/* the cylindrical Earth at the centre */}
      <ellipse cx="180" cy="180" rx="26" ry="10" fill="#13314f" stroke="#5fd4c4" />
      <rect x="154" y="180" width="52" height="14" fill="#0e2238" stroke="#5fd4c4" />
      <ellipse cx="180" cy="194" rx="26" ry="10" fill="#0a1628" stroke="#5fd4c4" />
      <text x="180" y="225" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono" fill="#aebccd">
        {bi("EARTH · held by symmetry", "大地 · 由对称所持", lang)}
      </text>
      <text x="180" y="28" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono" fill="#5fd4c4" letterSpacing="0.2em">
        {bi("APEIRON — THE BOUNDLESS", "阿派朗 · 无定者", lang)}
      </text>
    </svg>
  );
}

// ── Anaximenes: condensation / rarefaction ladder ──
export function CondensationLadder() {
  const { lang } = useLang();
  const steps = [
    { en: "FIRE", zh: "火", note_en: "most rarefied", note_zh: "最稀散", c: "#c2553f" },
    { en: "AIR", zh: "气", note_en: "the archē", note_zh: "本原", c: "#6fe3f0" },
    { en: "WIND", zh: "风", note_en: "", note_zh: "", c: "#5fd4c4" },
    { en: "CLOUD", zh: "云", note_en: "", note_zh: "", c: "#8a7bd8" },
    { en: "WATER", zh: "水", note_en: "", note_zh: "", c: "#1c4a6e" },
    { en: "EARTH", zh: "土", note_en: "", note_zh: "", c: "#8a6a2f" },
    { en: "STONE", zh: "石", note_en: "most condensed", note_zh: "最凝聚", c: "#3a4a5e" },
  ];
  return (
    <svg viewBox="0 0 360 280" className="w-full max-w-[440px] mx-auto">
      {steps.map((s, i) => {
        const w = 60 + i * 38;
        const x = 180 - w / 2;
        const y = 14 + i * 36;
        return (
          <g key={s.en}>
            <rect x={x} y={y} width={w} height={26} rx={3} fill={s.c} fillOpacity="0.28" stroke={s.c} />
            <text x="180" y={y + 17} textAnchor="middle" fontSize="11" fontFamily="JetBrains Mono" fill="#eaf0f6">
              {lang === "zh" ? s.zh : s.en}
            </text>
            {(lang === "zh" ? s.note_zh : s.note_en) ? (
              <text x={x + w + 8} y={y + 17} fontSize="9" fontFamily="JetBrains Mono" fill="#aebccd">
                {lang === "zh" ? s.note_zh : s.note_en}
              </text>
            ) : null}
          </g>
        );
      })}
      <line x1="22" y1="20" x2="22" y2="262" stroke="#5fd4c4" strokeOpacity="0.4" />
      <text x="14" y="30" fontSize="8" fontFamily="JetBrains Mono" fill="#6fe3f0" transform="rotate(-90 14 30)">
        {bi("RAREFACTION ↑   ↓ CONDENSATION", "稀散 ↑   ↓ 凝聚", lang)}
      </text>
    </svg>
  );
}

// ── Thales' theorem: angle in a semicircle is right ──
export function ThalesTheorem() {
  const { lang } = useLang();
  return (
    <svg viewBox="0 0 360 240" className="w-full max-w-[420px] mx-auto">
      <line x1="40" y1="170" x2="320" y2="170" stroke="rgba(95,212,196,0.25)" />
      {/* semicircle */}
      <path d="M60,170 A120,120 0 0 1 300,170" fill="none" stroke="#c9a24b" strokeWidth="1.4" />
      <line x1="60" y1="170" x2="300" y2="170" stroke="#c9a24b" strokeOpacity="0.5" strokeDasharray="4 4" />
      {/* point on circle */}
      <line x1="60" y1="170" x2="210" y2="76" stroke="#5fd4c4" strokeWidth="1.4" />
      <line x1="300" y1="170" x2="210" y2="76" stroke="#5fd4c4" strokeWidth="1.4" />
      {/* right-angle marker */}
      <path d="M210,76 l-10,12 l12,10" fill="none" stroke="#e6c071" strokeWidth="1.4" />
      <circle cx="60" cy="170" r="3" fill="#c9a24b" />
      <circle cx="300" cy="170" r="3" fill="#c9a24b" />
      <circle cx="210" cy="76" r="3.5" fill="#5fd4c4" />
      <circle cx="180" cy="170" r="2.5" fill="#aebccd" />
      <text x="180" y="200" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono" fill="#aebccd">
        {bi("any angle in a semicircle = 90°", "半圆上任一圆周角 = 90°", lang)}
      </text>
      <text x="210" y="64" textAnchor="middle" fontSize="11" fontFamily="JetBrains Mono" fill="#e6c071">90°</text>
    </svg>
  );
}

// ── Eclipse geometry ──
export function EclipseDiagram() {
  const { lang } = useLang();
  return (
    <svg viewBox="0 0 420 180" className="w-full max-w-[460px] mx-auto">
      <circle cx="60" cy="90" r="34" fill="#e6c071" />
      <circle cx="60" cy="90" r="44" fill="none" stroke="#c9a24b" strokeOpacity="0.4" />
      {Array.from({ length: 14 }).map((_, i) => {
        const a = (i / 14) * Math.PI * 2;
        return <line key={i} x1={60 + Math.cos(a) * 36} y1={90 + Math.sin(a) * 36}
          x2={60 + Math.cos(a) * 50} y2={90 + Math.sin(a) * 50} stroke="#e6c071" strokeOpacity="0.5" />;
      })}
      <circle cx="250" cy="90" r="14" fill="#0a1628" stroke="#aebccd" />
      <circle cx="360" cy="90" r="22" fill="#13314f" stroke="#5fd4c4" />
      {/* shadow cone */}
      <path d="M94,72 L250,82 L360,72 M94,108 L250,98 L360,108" fill="none" stroke="rgba(95,212,196,0.25)" strokeDasharray="3 4" />
      <path d="M250,82 L360,72 L360,108 L250,98 Z" fill="rgba(7,13,24,0.6)" />
      <text x="60" y="150" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono" fill="#e6c071">{bi("SUN","太阳",lang)}</text>
      <text x="250" y="150" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono" fill="#aebccd">{bi("MOON","月",lang)}</text>
      <text x="360" y="150" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono" fill="#5fd4c4">{bi("EARTH","地",lang)}</text>
    </svg>
  );
}
