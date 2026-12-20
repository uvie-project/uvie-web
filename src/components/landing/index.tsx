import type { Dictionary } from "@/lib/i18n";
import type { Releases } from "@/lib/releases";
import { Architecture } from "./architecture";
import { DownloadSection } from "./download";
import { Features } from "./features";
import { Hero } from "./hero";
import { Platforms } from "./platforms";

export function Landing({ dict, releases }: { dict: Dictionary; releases: Releases }) {
  return (
    <>
      <Hero dict={dict} />
      <DownloadSection dict={dict} releases={releases} />
      <Features dict={dict} />
      <Platforms dict={dict} releases={releases} />
      <Architecture dict={dict} releases={releases} />
    </>
  );
}
