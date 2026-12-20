import { ArrowDown, Download } from "lucide-react";
import { TypingDemo } from "@/components/typing-demo";
import type { Dictionary } from "@/lib/i18n";

export function Hero({ dict }: { dict: Dictionary }) {
  const h = dict.hero;
  return (
    <section className="frame hero">
      <div className="intro">
        <p className="kicker">{h.edition}</p>
        <h1>{h.title}<br /><em>{h.accent}</em></h1>
        <p className="lede">{h.subtitle}</p>
        <div className="actions">
          <a className="download-cta" href="#download"><Download />{dict.nav.download}</a>
          <a className="text-link" href="#features">{h.hint} <ArrowDown /></a>
        </div>
      </div>
      <TypingDemo replay={h.replay} />
    </section>
  );
}
