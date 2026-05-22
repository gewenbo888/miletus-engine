"use client";
import { createContext, useContext } from "react";

export type Lang = "en" | "zh";
export type Dict = Record<string, { en: string; zh: string }>;

export const dict: Dict = {
  brand:        { en: "MILETUS ENGINE",                       zh: "米利都引擎" },
  brand_sub:    { en: "The Birth of Rational Thought",        zh: "理性思想的诞生" },

  nav_home:        { en: "MILETUS",        zh: "米利都" },
  nav_rational:    { en: "MYTHOS·LOGOS",   zh: "神话与理性" },
  nav_thales:      { en: "THALES",         zh: "泰勒斯" },
  nav_anaximander: { en: "ANAXIMANDER",    zh: "阿那克西曼德" },
  nav_anaximenes:  { en: "ANAXIMENES",     zh: "阿那克西美尼" },
  nav_technology:  { en: "TECHNOLOGY",     zh: "技术起源" },
  nav_trade:       { en: "TRADE",          zh: "贸易网络" },
  nav_cosmology:   { en: "COSMOLOGY",      zh: "宇宙模型" },
  nav_timeline:    { en: "TIMELINE",       zh: "时间线" },
  nav_ai:          { en: "AI & FUTURE",    zh: "AI 与未来" },

  lang_toggle:  { en: "中文", zh: "EN" },

  // shared labels
  read:         { en: "ENTER",                  zh: "进入" },
  arche:        { en: "ARCHĒ — first principle", zh: "本原 · ἀρχή" },
  scroll:       { en: "SCROLL TO DESCEND",      zh: "向下滚动" },
  thesis_kicker:{ en: "CIVILIZATION-SCALE ARGUMENT", zh: "文明尺度的论题" },

  // disclaimers / footer
  footer_note:  { en: "An interpretive platform on the history and philosophy of science. Reconstructions and figures are scholarly syntheses, not primary records.", zh: "一个关于科学史与科学哲学的诠释性平台。重建与数据为学术综合，非原始记录。" },

  // home hero
  home_thesis_en: { en: "Science began when humans first believed that nature itself was intelligible.", zh: "" },
  home_thesis_zh: { en: "", zh: "当人类第一次相信自然本身可被理解时，科学便开始了。" },
};

export const I18nContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({
  lang: "en", setLang: () => {},
});

export function useT() {
  const { lang } = useContext(I18nContext);
  return (k: keyof typeof dict) => dict[k]?.[lang] ?? String(k);
}
export function useLang() { return useContext(I18nContext); }

export function bi(en: string, zh: string, lang?: Lang) {
  const resolved: Lang =
    lang ?? (typeof document !== "undefined" && document.documentElement.lang === "zh-CN" ? "zh" : "en");
  return resolved === "zh" ? zh : en;
}
