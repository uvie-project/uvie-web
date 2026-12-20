import type { Dictionary } from "@/lib/i18n";
import { KeyText } from "./key-text";
import { SectionHeading } from "./section-heading";
import { Tones } from "./tones";

export function Features({ dict }: { dict: Dictionary }) {
  return (
    <section id="features" className="frame spread">
      <SectionHeading eyebrow={dict.nav.features} title={dict.writing.title} subtitle={dict.writing.intro} />
      <Tones copy={dict.writing} label={dict.hero.methods} />
      <dl className="notes">
        {dict.writing.notes.map(([title, note]) => (
          <div key={title}>
            <dt>{title}</dt>
            <dd><KeyText>{note}</KeyText></dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
