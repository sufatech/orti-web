import type { Metadata } from "next";
import { DeleteAccountPage } from "@/components/site/SmallPages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("delete-account", "en");

export default function Page() {
  return <DeleteAccountPage locale="en" />;
}
