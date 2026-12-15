import type { Metadata } from "next";
import Script from "next/script";
import { I18nProvider } from "../lib/i18n";
import { notFound } from "next/navigation";
import { locales } from "../../i18n";
import { Analytics } from "@vercel/analytics/react";
import { WhatsAppFloat } from "../components/WhatsAppFloat";
import { LanguageNotice } from "../components/LanguageNotice";
import { InquiryModal } from "../components/InquiryModal";
import { AiReferralTracker } from "../components/AiReferralTracker";
import "../globals.css";

// Static rendering restored (2026-11-20): force-dynamic forced every request
// through Serverless re-computation, causing TTFB variance, cold starts and the
// 2 GSC 5xx records. generateStaticParams below pre-renders all locale shells.
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = await params;
  const messages = (await import(`../../messages/${locale}.json`)).default;

  return {
    metadataBase: new URL("https://bdjunyang.com"),
    title: {
      default: messages.meta.homeTitle,
      template: `%s | BD Hats`,
    },
    description: messages.meta.homeDesc,
    authors: [{ name: "Baoding Junyang Import and Export Trade Co., Ltd." }],
    creator: "Baoding Junyang",
    publisher: "Baoding Junyang Import and Export Trade Co., Ltd.",
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    // Search-engine ownership verification (renders meta tags in <head>).
    // Google Search Console uses the HTML-tag method because the domain's DNS
    // is hosted at 263idc, not Cloudflare, so a DNS TXT record is not reachable
    // from our tooling.
    verification: {
      google: "XmVZsIBtBeqdgk7Hmx3uynqmGi6iKkwcREBVvAcM-DY",
      other: {
        "msvalidate.01": "0C0819B838A5F09CD440EC95C58C945B",
      },
    },
    alternates: {
      canonical: `https://bdjunyang.com/${locale}`,
      // de/fr are retired (301 to /en as of 2026-11-24) — omitted here.
      // ja/pt/it homepages are indexed with localized UI — kept.
      languages: {
        en: "https://bdjunyang.com/en",
        es: "https://bdjunyang.com/es",
        pt: "https://bdjunyang.com/pt",
        it: "https://bdjunyang.com/it",
        ja: "https://bdjunyang.com/ja",
        "x-default": "https://bdjunyang.com/en",
      },
    },
    openGraph: {
      type: "website",
      locale:
        locale === "es"
          ? "es_ES"
          : locale === "de"
          ? "de_DE"
          : locale === "fr"
          ? "fr_FR"
          : locale === "pt"
          ? "pt_PT"
          : locale === "it"
          ? "it_IT"
          : locale === "ja"
          ? "ja_JP"
          : "en_US",
      url: `https://bdjunyang.com/${locale}`,
      siteName: "BD Hats Sourcing & Quality Partner",
      title: messages.meta?.homeTitle || "BD Hats | Custom Hat Sourcing Partner",
      description: messages.meta?.homeDesc || "B2B headwear sourcing partner since 2014.",
      images: [
        {
          url: "/images/products/structured-multi-color-baseball-cap.webp",
          width: 960,
          height: 960,
          alt: "BD Hats - Custom Embroidery Baseball Caps",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "BD Hats | Custom Hat Sourcing Partner",
      description: "B2B headwear sourcing partner since 2014. MOQ 200pcs · 7-Day Samples · Global Shipping.",
      images: ["/images/products/structured-multi-color-baseball-cap.webp"],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const { locale } = await params;

  if (!locales.includes(locale as typeof locales[number])) {
    notFound();
  }

  const messages = (await import(`../../messages/${locale}.json`)).default;

  // Entity graph — sameAs + stable identifiers are what AI systems use to
  // confirm the company is a real, verifiable entity (not a content farm).
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://bdjunyang.com/#organization",
    name: "Baoding Junyang Import and Export Trade Co., Ltd.",
    legalName: "Baoding Junyang Import and Export Trade Co., Ltd.",
    alternateName: ["BD Hats", "Junyang Headwear", "保定骏阳进出口贸易有限公司", "Baoding Junyang Import & Export Trading Co., Ltd."],
    url: "https://bdjunyang.com",
    logo: "/images/brand/junyang-logo.png",
    description: "Quality-first headwear sourcing & quality partner in Baoding, China. Premium custom embroidery, baseball caps, beanies, and trucker hats since 2014.",
    foundingDate: "2014",
    telephone: "+86-15933930830",
    email: "admin@bdjunyang.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Baoding",
      addressRegion: "Hebei",
      addressCountry: "CN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: "admin@bdjunyang.com",
      telephone: "+86-15933930830",
      availableLanguage: ["en", "es", "de", "fr", "pt", "it", "ja", "zh"],
    },
    sameAs: [
      "https://bdjunyang.en.alibaba.com/",
      "https://www.facebook.com/p/Baoding-Junyang-Import-And-Export-Trade-Co-Ltd-100079978783412/",
      "https://www.linkedin.com/company/146738106/",
    ],
    knowsAbout: [
      "Custom baseball caps",
      "3D puff embroidery",
      "OEM hat manufacturing",
      "Wholesale snapback hats",
      "Custom trucker hats",
      "Custom dad hats",
      "Custom beanies",
      "Custom bucket hats",
      "Private label headwear",
      "Bulk hat production",
    ],
  };

  return (
    <html lang={locale} className="scroll-smooth overflow-x-hidden">
      <head>
        {/* All imagery is self-hosted under /public/images now, so the old
            preconnects to the Alibaba CDN and Unsplash only bought a wasted DNS
            lookup and TLS handshake on every page load. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
      </head>
      <body className="overflow-x-hidden">
        <I18nProvider locale={locale} messages={messages}>
          {children}
          {/* Floating WhatsApp button — appears on every page.
              IMPORTANT: these two must stay INSIDE I18nProvider. Outside it,
              useT() finds an empty messages object and returns raw keys such as
              "chat.cta" / "popup.heading", which is what visitors would read. */}
          <WhatsAppFloat />
          <LanguageNotice />
          <InquiryModal />
          <AiReferralTracker />
        </I18nProvider>
        {/* Vercel Analytics — zero-config traffic & pageview tracking */}
        <Analytics />
        {/* GA4 — enabled when NEXT_PUBLIC_GA4_ID is set in Vercel env */}
        {process.env.NEXT_PUBLIC_GA4_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA4_ID}`}
              strategy="lazyOnload"
            />
            <Script id="google-analytics" strategy="lazyOnload">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${process.env.NEXT_PUBLIC_GA4_ID}');`}
            </Script>
          </>
        )}
        {/* Microsoft Clarity — enabled when NEXT_PUBLIC_CLARITY_ID is set in Vercel env */}
        {process.env.NEXT_PUBLIC_CLARITY_ID && (
          <Script id="microsoft-clarity" strategy="lazyOnload">
            {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src='https://www.clarity.ms/tag/'+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,'clarity','script','${process.env.NEXT_PUBLIC_CLARITY_ID}');`}
          </Script>
        )}
      </body>
    </html>
  );
}
