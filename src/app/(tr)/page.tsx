import type { Metadata } from "next";
import { HomeRoute } from "@/components/home/HomeRoute";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("home", "tr");

export default function Page() {
  return <HomeRoute locale="tr" />;
}
