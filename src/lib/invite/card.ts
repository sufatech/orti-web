const MAX_CHARS = 60;

/** Group name as drawn on the share card: cut at 60 characters, smaller type for longer names. */
export function cardName(name: string): { text: string; fontSize: number } {
  const chars = Array.from(name.trim());
  const text = chars.length > MAX_CHARS ? `${chars.slice(0, MAX_CHARS).join("").trimEnd()}…` : chars.join("");
  const length = Math.min(chars.length, MAX_CHARS);
  return { text, fontSize: length <= 18 ? 92 : length <= 26 ? 68 : length <= 40 ? 56 : 48 };
}
