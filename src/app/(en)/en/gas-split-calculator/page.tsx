import type { Metadata } from "next";
import { ToolPage } from "@/components/tools/ToolPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("tool-fuel", "en");

export default function Page() {
  return <ToolPage tool="fuel" locale="en" />;
}
