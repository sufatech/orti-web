import s from "./site.module.css";

/** Class names from site.module.css by their (kebab-case) names. */
export function cx(...names: (string | false | null | undefined)[]): string {
  return names
    .filter((n): n is string => !!n)
    .map((n) => s[n] ?? n)
    .join(" ");
}
