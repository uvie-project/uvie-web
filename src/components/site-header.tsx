"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { GithubIcon } from "@/components/github-icon";
import type { Dictionary } from "@/lib/i18n";
import { LINKS } from "@/lib/site";

type HeaderProps = {
  nav: Dictionary["nav"];
  langSwitchHref: string;
  langSwitchTo: string;
};

export function SiteHeader({ nav, langSwitchHref, langSwitchTo }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const lang = langSwitchHref.endsWith("/en/") ? "en" : "vi";
  useEffect(() => {
    if (!open) return;
    // WebKit leaves focus on the page when a button is clicked.
    trigger.current?.focus({ preventScroll: true });
    const compact = window.matchMedia("(max-width: 58rem)");
    const close = () => setOpen(false);
    function outside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) close();
    }
    compact.addEventListener("change", close);
    document.addEventListener("pointerdown", outside);
    return () => {
      compact.removeEventListener("change", close);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open]);
  return (
    <header className="masthead" id="top" ref={header}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="frame masthead-line">
        <a href="#top" className="wordmark" onClick={() => setOpen(false)}><Logo size={38} />UVie</a>
        <div className="nav-tools">
          <a className="nav-action" href={langSwitchHref} lang={lang} hrefLang={lang}>
            {lang.toUpperCase()}<span className="sr-only">: {langSwitchTo}</span>
          </a>
          <ThemeToggle label={nav.theme} />
          <a className="repo-link" href={LINKS.githubOrg}><GithubIcon />GitHub</a>
          <button type="button" ref={trigger} className="nav-action menu-trigger"
            aria-label="Menu" aria-expanded={open} aria-controls="sections" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="sections" data-open={open} onClick={() => setOpen(false)}>
          <a href="#features">{nav.features}</a>
          <a href="#platforms">{nav.platforms}</a>
          <a href="#architecture">{nav.architecture}</a>
          <a href="#download">{nav.download}</a>
          <a className="mobile-repo" href={LINKS.githubOrg}>GitHub</a>
        </nav>
      </div>
    </header>
  );
}
