import type { Viewport } from "next";
import "./site.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Sprite } from "@/components/site/Icon";
import { Reveals } from "@/components/site/Reveals";

export const viewport: Viewport = {
  themeColor: "#FFFAF2",
};

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="site">
      <Sprite />
      <Navbar />
      {children}
      <Footer />
      <Reveals />
    </div>
  );
}
