import Image from "next/image";
import { siteLocale, type GuideLocale } from "@/i18n/translations";

/** An app screenshot: public/images/app/<tr|en>/<name>.webp, all 660 x 1429. Languages other than Turkish get the English screens. */
export function Screen({ name, locale, alt, eager = false, className }: { name: string; locale: GuideLocale; alt: string; eager?: boolean; className?: string }) {
  return (
    <Image
      unoptimized
      className={className}
      src={`/images/app/${siteLocale(locale)}/${name}.webp`}
      width={660}
      height={1429}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
    />
  );
}

/** CSS phone frame around one screenshot (or around several stacked screens, as children). */
export function Phone({ children }: { children: React.ReactNode }) {
  return (
    <div className="phone">
      <div className="phone__screen">{children}</div>
    </div>
  );
}
