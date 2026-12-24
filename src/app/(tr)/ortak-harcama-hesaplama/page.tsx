import type { Metadata } from "next";
import { ToolPage } from "@/components/tools/ToolPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("tool-split", "tr");

export default function Page() {
  return <ToolPage tool="split" locale="tr" />;
}
