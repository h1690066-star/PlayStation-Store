import React from "react";
import { notFound } from "next/navigation";
import { canonicalUrl, buildMetadata } from "@/services/seo";
import { breadcrumbListJsonLd, videoGameJsonLd } from "@/services/seo/structured-data";
import { getAllUniqueProducts, getProductBySlug } from "@/data/store-data";
import { GameDetailClient } from "@/components/store/GameDetailClient";

export function generateStaticParams() {
  return getAllUniqueProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return buildMetadata({
      path: `/en-us/game/${slug}`,
      title: "Game Not Found",
      description: "PlayStation Store game catalog.",
    });
  }
  return buildMetadata({
    path: `/en-us/game/${product.slug}`,
    title: product.title,
    description: product.description ?? `${product.title} on PlayStation Store.`,
    ogImage: product.image,
  });
}

export default async function GameDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getAllUniqueProducts()
    .filter((p) => p.slug !== product.slug)
    .slice(0, 6);

  const gameLd = videoGameJsonLd(product);
  const crumbLd = breadcrumbListJsonLd([
    { name: "PlayStation Store", url: canonicalUrl("/en-us/pages/latest") },
    { name: product.title, url: canonicalUrl(`/en-us/game/${product.slug}`) },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(gameLd) }}
        suppressHydrationWarning
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbLd) }}
        suppressHydrationWarning
      />
      <GameDetailClient product={product} related={related} />
    </>
  );
}
