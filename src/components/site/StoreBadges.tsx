import { siteConfig } from "@/config/site";
import { cx } from "./cx";
import { Icon } from "./Icon";

export function StoreBadges({ labels, small = false }: { labels: { get: string; appStore: string; googlePlay: string }; small?: boolean }) {
  return (
    <div className={cx("stores", small && "stores-sm")}>
      <a className={cx("store")} href={siteConfig.links.appStore} target="_blank" rel="noopener noreferrer">
        <Icon name="apple" />
        <span><small>{labels.get}</small><b>{labels.appStore}</b></span>
      </a>
      <a className={cx("store")} href={siteConfig.links.googlePlay} target="_blank" rel="noopener noreferrer">
        <Icon name="play" />
        <span><small>{labels.get}</small><b>{labels.googlePlay}</b></span>
      </a>
    </div>
  );
}
