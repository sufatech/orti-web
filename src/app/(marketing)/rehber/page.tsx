import type { Metadata } from "next";
import { GuidesHub } from "@/components/guides/GuidesHub";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("guides", "tr");

export default function Page() {
  return <GuidesHub locale="tr" />;
}
