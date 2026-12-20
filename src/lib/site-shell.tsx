import type { Metadata } from "next";
import "@/lib/fonts";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import type { Dictionary, Locale } from "@/lib/i18n";
import { href, SITE_URL } from "@/lib/site";

export function SiteHtml({
  locale,
  dict,
  children,
}: {
  locale: Locale;
  dict: Dictionary;
  children: React.ReactNode;
}) {
  return (
    <html
      lang={locale}
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(){try{var t=localStorage.getItem("uvie-theme");if(t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches)){document.documentElement.classList.add("dark")}}catch(e){}})();`,
        }}
      />
      <body className="flex min-h-full flex-col">
        <a className="skip" href="#content">{dict.nav.skip}</a>
        <SiteHeader
          nav={dict.nav}
          langSwitchHref={locale === "vi" ? href("/en/") : href("/")}
          langSwitchTo={dict.langSwitchTo}
        />
        <main className="flex-1" id="content">{children}</main>
        <SiteFooter dict={dict} />
      </body>
    </html>
  );
}

export function siteMetadata(locale: Locale, dict: Dictionary): Metadata {
  const siteUrl = `${SITE_URL}${href(locale === "vi" ? "/" : "/en/")}`;
  return {
    metadataBase: new URL(SITE_URL),
    title: dict.meta.title,
    description: dict.meta.description,
    keywords: dict.meta.keywords,
    alternates: {
      canonical: locale === "vi" ? href("/") : href("/en/"),
      languages: {
        vi: href("/"),
        en: href("/en/"),
        "x-default": href("/"),
      },
    },
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      url: siteUrl,
      siteName: "UVie",
      locale: locale === "vi" ? "vi_VN" : "en_US",
      type: "website",
      images: [{ url: href("/icon.png"), width: 512, height: 512, alt: "UVie" }],
    },
    twitter: {
      card: "summary",
      title: dict.meta.title,
      description: dict.meta.description,
      images: [href("/icon.png")],
    },
    icons: { icon: href("/icon.png") },
  };
}
