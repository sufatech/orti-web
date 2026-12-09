import Image from "next/image";
import { cx } from "@/components/site/cx";
import { SCREEN_H, SCREEN_W } from "@/content/screens";

/** CSS phone frame around one app screenshot. */
export function Phone({ src, alt, priority = false, children }: { src?: string; alt?: string; priority?: boolean; children?: React.ReactNode }) {
  return (
    <div className={cx("phone")}>
      <div className={cx("screen")}>
        {src && <Image unoptimized src={src} alt={alt ?? ""} width={SCREEN_W} height={SCREEN_H} priority={priority} loading={priority ? undefined : "lazy"} />}
        {children}
      </div>
    </div>
  );
}
