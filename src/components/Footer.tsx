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
        <div className="mx-auto max-w-[1500px] px-4 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-3 mono text-[10px] tracking-widest uppercase text-ink-mute">
          <span>{bi("BUILT 2026 · IONIA → AI", "建于 2026 · 爱奥尼亚 → AI", lang)}</span>
          <div className="flex flex-wrap gap-4">
            <a href="https://psyverse.fun/pay?src=miletus-engine&sku=master" target="_blank" rel="noopener noreferrer" className="hover:text-goldlt">{bi("Reality Sovereignty ($29/$49)", "《现实主权》(¥99/¥199)", lang)}</a>
            <a href="https://sovereign-ai.psyverse.fun/?src=miletus-engine&tier=starter#bundle-checkout" target="_blank" rel="noopener noreferrer" className="hover:text-goldlt">{bi("$9 Top-5 Starter", "$9 核心 5 件套", lang)}</a>
            <a href="https://psyverse.fun/pay?src=miletus-engine&sku=sovereign-ai#arsenal" target="_blank" rel="noopener noreferrer" className="hover:text-teal">{bi("All-106-Kit ($59)", "106 套 AI 源码 ($59)", lang)}</a>
            <a href="https://ai-for-money.psyverse.fun/?src=miletus-engine" target="_blank" rel="noopener noreferrer" className="hover:text-teal">{bi("AI for Money", "AI 搞钱配方", lang)}</a>
            <a href="https://psyverse.fun/payment?src=miletus-engine" target="_blank" rel="noopener noreferrer" className="hover:text-teal">{bi("Payment", "统一收款", lang)}</a>
          </div>
          <span>PART OF THE PSYVERSE · psyverse.fun</span>
        </div>
      </div>
    </footer>
  );
}
