import { Logo } from "@/components/logo";
import type { Dictionary } from "@/lib/i18n";
import { LINKS } from "@/lib/site";
import { ArrowUp } from "lucide-react";

export function SiteFooter({ dict }: { dict: Dictionary }) {
  return (
    <footer className="frame colophon">
      <a className="wordmark" href="#top"><Logo />UVie <ArrowUp size={16} /></a>
      <a href={LINKS.githubOrg}>GitHub</a>
      <div className="report-links">
        <span>{dict.footer.issues}:</span>
        <a href={`${LINKS.repoMac}/issues`}>macOS</a>
        <a href={`${LINKS.repoWin}/issues`}>Windows</a>
        <a href={`${LINKS.repoLinux}/issues`}>Linux</a>
      </div>
      <span>{dict.footer.license}</span>
    </footer>
  );
}
