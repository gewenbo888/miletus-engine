"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang, useT } from "@/lib/i18n";
import { clsx } from "clsx";

const ITEMS: { href: string; key: any }[] = [
  { href: "/",             key: "nav_home" },
  { href: "/rational",     key: "nav_rational" },
  { href: "/thales",       key: "nav_thales" },
  { href: "/anaximander",  key: "nav_anaximander" },
  { href: "/anaximenes",   key: "nav_anaximenes" },
  { href: "/technology",   key: "nav_technology" },
  { href: "/trade",        key: "nav_trade" },
  { href: "/cosmology",    key: "nav_cosmology" },
  { href: "/timeline",     key: "nav_timeline" },
  { href: "/ai",           key: "nav_ai" },
];

export function Nav() {
  const t = useT();
  const { lang, setLang } = useLang();
  const path = usePathname();
  return (
    <header className="sticky top-0 z-40">
      <div className="border-b border-teal/15 bg-abyss/75 backdrop-blur-md">
        <div className="mx-auto max-w-[1500px] flex items-center gap-5 px-4 lg:px-8 py-3">
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            <span className="relative h-7 w-7 rounded-full ring-1 ring-gold/60 grid place-items-center">
              <span className="absolute inset-1 rounded-full border border-teal/40 animate-pulse2" />
              <span className="h-1.5 w-1.5 rounded-full bg-goldlt" />
            </span>
            <span className="h-display text-[17px] tracking-tight text-parch group-hover:text-goldlt transition-colors">
              {t("brand")}
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-0.5 overflow-x-auto ml-auto">
            {ITEMS.map((it) => {
              const active = path === it.href;
              return (
                <Link key={it.href} href={it.href}
                  className={clsx(
                    "px-2.5 py-1.5 mono text-[10px] tracking-[0.14em] uppercase rounded-sm whitespace-nowrap transition-colors",
                    active ? "text-teal" : "text-ink-mute hover:text-ink-dim",
                  )}>
                  {t(it.key)}
                </Link>
              );
            })}
          </nav>

          <button
            onClick={() => setLang(lang === "en" ? "zh" : "en")}
            className="ml-auto lg:ml-2 mono text-[11px] tracking-widest uppercase border border-teal/30 rounded-sm px-2.5 py-1.5 text-ink-dim hover:text-teal hover:border-teal/60 transition-colors"
          >
            {t("lang_toggle")}
          </button>
        </div>
      </div>

      {/* mobile scroll nav */}
      <div className="lg:hidden border-b border-teal/15 bg-sea/70 overflow-x-auto">
        <div className="flex gap-1 px-4 py-2 min-w-max">
          {ITEMS.map((it) => {
            const active = path === it.href;
            return (
              <Link key={it.href} href={it.href}
                className={clsx(
                  "px-2.5 py-1.5 mono text-[10px] tracking-widest uppercase rounded-sm shrink-0",
                  active ? "text-teal border border-teal/40" : "text-ink-mute border border-transparent",
                )}>
                {t(it.key)}
              </Link>
            );
          })}
        </div>
      </div>
    </header>
  );
}
