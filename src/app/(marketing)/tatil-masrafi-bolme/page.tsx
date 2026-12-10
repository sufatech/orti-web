import type { Metadata } from "next";
import { SituationPage } from "@/components/guides/SituationPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("situation-tatil", "tr");

export default function Page() {
  return <SituationPage situation="tatil" locale="tr" />;
}
