import Link from "next/link";
import { Icon } from "@/components/site/Icon";
import { toolCopy, type Tool } from "@/content/tools";
import type { GuideLocale } from "@/i18n/translations";
import { pathFor } from "@/lib/routes";

/** Links to the calculators, as cards under a heading. */
export function ToolCards({ locale, tools, title = toolCopy[locale].ui.title }: { locale: GuideLocale; tools: readonly Tool[]; title?: string }) {
  const t = toolCopy[locale];
  return (
    <div className="toolcards">
      <h2>{title}</h2>
      <ul className="cards">
        {tools.map((tool) => (
          <li key={tool}>
            <Link href={pathFor(`tool-${tool}`, locale)}>
              <b>{t[tool].name}</b>
              <span>{t[tool].card}</span>
              <Icon id="arrow" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
