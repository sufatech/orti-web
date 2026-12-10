import Link from "next/link";
import { situationTone } from "@/content/chrome";
import { guidesUi } from "@/content/guides-ui";
import { scenes, spots } from "@/content/illustrations";
import { Icon } from "@/components/site/Icon";
import type { Guide } from "@/lib/guides";

/** A situation's scene (480 x 300). The markup is our own static SVG from content/illustrations. */
export function Scene({ situation }: { situation: string }) {
  return <svg className="il il--scene" viewBox="0 0 480 300" aria-hidden="true" dangerouslySetInnerHTML={{ __html: scenes[situation] }} />;
}

/** A guide's spot illustration (96 x 96), by guide id. */
export function Spot({ id }: { id: string }) {
  return <svg className="il il--spot" viewBox="0 0 96 96" aria-hidden="true" dangerouslySetInnerHTML={{ __html: spots[id] }} />;
}

export const guideKind = (guide: Guide) => `${guidesUi[guide.locale].types[guide.meta.type]} · ${guidesUi[guide.locale].minutes(guide.minutes)}`;

/** Illustrated card for one guide: its question, the short answer, type and reading time. */
export function GuideCard({ guide, index = 0, wide = false }: { guide: Guide; index?: number; wide?: boolean }) {
  return (
    <li className={wide ? "gc gc--wide rv" : "gc rv"} style={{ "--i": index } as React.CSSProperties}>
      <Link href={guide.path}>
        <span className={`gc__art tone--${situationTone[guide.meta.situation]}`}>
          <Spot id={guide.id} />
        </span>
        <span className="gc__body">
          <b>{guide.meta.title}</b>
          <span className="gc__ans">{guide.meta.shortAnswer}</span>
          <span className="gc__meta">
            <span>{guideKind(guide)}</span>
            <Icon id="arrow" />
          </span>
        </span>
      </Link>
    </li>
  );
}
