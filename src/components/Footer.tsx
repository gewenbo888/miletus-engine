"use client";
import { useT, useLang, bi } from "@/lib/i18n";

export function Footer() {
  const t = useT();
  const { lang } = useLang();
  return (
    <footer className="border-t border-teal/15 mt-28">
      <div className="mx-auto max-w-[1500px] px-4 lg:px-8 py-12 grid md:grid-cols-3 gap-8">
        <div>
          <div className="h-display text-2xl text-parch">{t("brand")}</div>
          <div className="mono text-[10px] tracking-widest uppercase text-teal mt-1">{t("brand_sub")}</div>
        </div>
        <p className="md:col-span-2 text-[13px] leading-relaxed text-ink-dim max-w-prose font-serif">
          {t("footer_note")}
        </p>
      </div>
      <div className="border-t border-teal/10">
        <div className="mx-auto max-w-[1500px] px-4 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-2 mono text-[10px] tracking-widest uppercase text-ink-mute">
          <span>{bi("BUILT 2026 · IONIA → AI", "建于 2026 · 爱奥尼亚 → AI", lang)}</span>
          <span>PART OF THE PSYVERSE · psyverse.fun</span>
        </div>
      </div>
    </footer>
  );
}
