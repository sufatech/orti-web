import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuidePage } from "@/components/guides/GuidePage";
import { guideIds } from "@/content/guide-slugs";
import { guideBySlug } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return guideIds.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = guideBySlug("tr", (await params).slug);
  return guide ? pageMetadata(`guide-${guide.id}`, "tr") : {};
}

export default async function Page({ params }: Props) {
  const guide = guideBySlug("tr", (await params).slug);
  if (!guide) notFound();
  return <GuidePage guide={guide} />;
}
