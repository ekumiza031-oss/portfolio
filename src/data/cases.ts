// Карточки кейсов на главной. Тексты — в home.json, их правят через админку (/admin)
import home from "./home.json";
import { paragraphs, lines } from "../lib/content";

export interface CaseItem {
  slug: string;
  tags: string[];
  title: string[]; // строки заголовка
  description: string[]; // абзацы
  task: string;
  metrics: { value: string; caption: [string, string] }[];
  preview: string;
  href?: string; // нет ссылки — кейс в разработке
}

export const cases: CaseItem[] = home.cases.map((c) => ({
  slug: c.slug,
  tags: c.tags,
  title: lines(c.title),
  description: paragraphs(c.description),
  task: c.task,
  metrics: c.metrics.map((m) => {
    const [a = "", b = ""] = lines(m.caption);
    return { value: m.value, caption: [a, b] as [string, string] };
  }),
  preview: c.preview,
  href: c.href || undefined,
}));
