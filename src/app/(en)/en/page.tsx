import { siteMetadata } from "@/lib/site-shell";
import { getDict } from "@/lib/i18n";
import { getReleases } from "@/lib/releases";
import { Landing } from "@/components/landing";

const locale = "en" as const;

export function generateMetadata() {
  return siteMetadata(locale, getDict(locale));
}

export default async function HomeEn() {
  const dict = getDict(locale);
  const releases = await getReleases();
  return <Landing dict={dict} releases={releases} />;
}
