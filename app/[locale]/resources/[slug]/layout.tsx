import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RESOURCES } from "../../../lib/resources-data";
import { getAlternateLanguages } from "../../../lib/seo";

export async function generateStaticParams() {
  const slugs = Object.keys(RESOURCES.en);
  return ["en", "es"].flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string; slug: string };
}): Promise<Metadata> {
  const { locale, slug } = params;
  const l = locale === "es" ? "es" : "en";
  const article = RESOURCES[l]?.[slug];

  if (!article) return notFound();

  const path = `/resources/${slug}`;
  const canonical = `https://bdjunyang.com/${l}${path}`;
  const languages = getAlternateLanguages(path);

  // Keep title tag under 60 chars for search engine display and Semrush compliance
  const shortTitle =
    article.title.includes(":") && article.title.split(":")[0].length >= 20
      ? article.title.split(":")[0].trim()
      : article.title.length > 48
      ? article.title.slice(0, 48).trim().replace(/[,;\-–—]$/, "")
      : article.title;

  return {
    title: {
      absolute: `${shortTitle} | BD Hats`,
    },
    description: article.serpDesc ?? article.metaDesc,
    alternates: { canonical, languages },
    openGraph: {
      type: "article",
      url: canonical,
      siteName: "BD Hats",
      title: `${article.title} | BD Hats`,
      description: article.serpDesc ?? article.metaDesc,
      publishedTime: article.published,
      modifiedTime: article.updated,
    },
  };
}

export default function ResourceSlugLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
