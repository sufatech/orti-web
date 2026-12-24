import type { Metadata } from "next";
import { ToolPage } from "@/components/tools/ToolPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("tool-rent", "tr");

export default function Page() {
  return <ToolPage tool="rent" locale="tr" />;
}
