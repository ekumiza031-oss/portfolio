// Помощники для текстов, которые редактируются в админке (/admin).

/** Многострочный текст из админки → абзацы. Абзацы разделяются пустой строкой. */
export function paragraphs(text: string): string[] {
  return (text ?? "")
    .split(/\r?\n\s*\r?\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

/** Многострочное поле → строки (перенос строки = <br />). */
export function lines(text: string): string[] {
  return (text ?? "")
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
}

/**
 * Заголовок с акцентами: слова в *звёздочках* выделяются цветом.
 * «Исхожу из *жизненного цикла* продукта» → [["Исхожу из ", false], ["жизненного цикла", true], [" продукта", false]]
 */
export function accents(text: string): [string, boolean][] {
  return (text ?? "")
    .split(/(\*[^*]+\*)/)
    .filter(Boolean)
    .map((part) => (part.startsWith("*") && part.endsWith("*") ? [part.slice(1, -1), true] : [part, false]));
}

/** «4 года» в тегах не разрывается. */
export function keepNumbers(text: string): string {
  return text.replace(/(\d) /g, "$1\u00A0");
}
