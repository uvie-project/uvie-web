import { ArrowUpRight } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import { LINKS } from "@/lib/site";

export function Performance({ dict }: { dict: Dictionary }) {
  const { benchTitle, bench, benchFootnote } = dict.performance;
  return (
    <div id="performance">
      <table>
        <caption>{benchTitle}</caption>
        <tbody>
          {bench.map(({ scenario, note, time }) => (
            <tr key={scenario}><th scope="row">{scenario}</th><td>{note}</td><td>{time}</td></tr>
          ))}
        </tbody>
      </table>
      <p>{benchFootnote}</p>
      <a className="text-link" href={`${LINKS.repoRs}/blob/v3.1.10/benches/perf.rs`}>
        {dict.performance.source} <ArrowUpRight />
      </a>
    </div>
  );
}
