import { siteMetadata } from "@/lib/site-shell";
import { getDict } from "@/lib/i18n";
import { getReleases } from "@/lib/releases";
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

export default async function HomeEn() {
  const dict = getDict(locale);
  const releases = await getReleases();
  return (
    <>
      <Hero dict={dict} releases={releases} />
      <Marquee dict={dict} />
      <Stats dict={dict} />
      <Platforms dict={dict} releases={releases} />
      <Features dict={dict} />
      <Architecture dict={dict} releases={releases} />
      <Performance dict={dict} />
      <DownloadSection dict={dict} releases={releases} />
    </>
  );
}
