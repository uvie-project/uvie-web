import { Logo } from "@/components/logo";
import type { Dictionary } from "@/lib/i18n";
import { LINKS } from "@/lib/site";
import { ArrowUp } from "lucide-react";

export function SiteFooter({ dict }: { dict: Dictionary }) {
  return (
    <footer className="frame colophon">
      <a className="wordmark" href="#top"><Logo />UVie <ArrowUp size={16} /></a>
      <span>{dict.footer.rights}</span>
      <a href={LINKS.githubOrg}>GitHub</a>
      <a href={LINKS.issues}>{dict.footer.issues}</a>
      <span>{dict.footer.license}</span>
    </footer>
  );
}
