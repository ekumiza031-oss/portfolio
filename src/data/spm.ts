// Тексты кейса SPM — общие для страницы кейса и презентации.
// Сами тексты — в spm.json, их правят через админку (/admin)
import data from "./spm.json";
import { paragraphs, lines } from "../lib/content";

export const page = data;
export const context = paragraphs(data.context);
export const results = data.results;
export const metrics: { value: string; caption: string[] }[] = data.metrics.map((m) => ({ value: m.value, caption: lines(m.caption) }));
export const task = data.task;
export const problems = data.problems;
export const process = data.process;
export const role = paragraphs(data.role);
export const hypotheses = data.hypotheses;
