import Typograf from "typograf";

const tp = new Typograf({ locale: ["ru", "en-US"] });

/**
 * Типографика для всех текстов сайта: неразрывные пробелы после коротких слов,
 * кавычки, тире. Плюс два правила, которых нет в Типографе:
 * «4 года» и «10 000» не разрываются.
 */
export function t(text: string): string {
  return tp
    .execute(text)
    .replace(/(\d) (\d{3})/g, "$1\u00A0$2")
    .replace(/(\d) (?=[а-яё])/gi, "$1\u00A0");
}
