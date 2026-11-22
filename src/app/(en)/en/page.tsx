import { siteMetadata } from "@/lib/site-shell";
import { getDict } from "@/lib/i18n";
import { Hero } from "@/components/landing/hero";
import { Marquee } from "@/components/landing/marquee";
import { Stats } from "@/components/landing/stats";
import { Platforms } from "@/components/landing/platforms";
import { Features } from "@/components/landing/features";
import { Architecture } from "@/components/landing/architecture";
import { Performance } from "@/components/landing/performance";
import { DownloadSection } from "@/components/landing/download";

const locale = "en" as const;

export function generateMetadata() {
  return siteMetadata(locale, getDict(locale));
}

export default function HomeEn() {
  const dict = getDict(locale);
  return (
    <>
      <Hero dict={dict} />
      <Marquee dict={dict} />
      <Stats dict={dict} />
      <Platforms dict={dict} />
      <Features dict={dict} />
      <Architecture dict={dict} />
      <Performance dict={dict} />
      <DownloadSection dict={dict} />
    </>
  );
}
