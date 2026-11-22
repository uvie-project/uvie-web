import type { Dictionary } from "@/lib/i18n";

function Row({ pairs, hidden }: { pairs: { raw: string; out: string }[]; hidden?: boolean }) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className="flex w-max shrink-0 items-center gap-3 pr-3"
    >
      {pairs.map((p) => (
        <span
          key={p.raw + (hidden ? "-b" : "")}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm shadow-sm"
        >
          <code className="font-mono text-muted-foreground">{p.raw}</code>
          <span aria-hidden className="text-primary">→</span>
          <code className="font-mono font-bold text-foreground">{p.out}</code>
        </span>
      ))}
    </div>
  );
}

export function Marquee({ dict }: { dict: Dictionary }) {
  return (
    <section
      aria-label="Telex examples"
      className="overflow-hidden border-y border-border bg-muted/40 py-5"
    >
      <div className="flex [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="animate-marquee pause-on-hover flex w-max">
          <Row pairs={dict.marquee.pairs} />
          <Row pairs={dict.marquee.pairs} hidden />
        </div>
      </div>
    </section>
  );
}
