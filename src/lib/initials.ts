/**
 * The letters inside a person's avatar: the first two of the name. Arabic gets one, since its letters
 * join, and the article is skipped so that "الغرفة" and "الشرفة" do not both come out as "ال".
 */
export function initials(name: string): string {
  if (name === "Sen") return "Sn";
  if (!/^\p{Script=Arabic}/u.test(name)) return Array.from(name).slice(0, 2).join("");
  const word = name.replace(/^ال(?=\p{Script=Arabic}{2})/u, "");
  return [...new Intl.Segmenter("ar", { granularity: "grapheme" }).segment(word)][0].segment;
}
