// Тексты кейса NetLedger. Источник — Career/cases/netledger/case.md (факты — из profile/achievements.md)
// Сами тексты — в netledger.json, их правят через админку (/admin)
import data from "./netledger.json";
import { paragraphs, lines } from "../lib/content";

export const page = data;
export const context = paragraphs(data.context);
export const niche = data.niche;
export const facts: { value: string; caption: string[] }[] = data.facts.map((m) => ({ value: m.value, caption: lines(m.caption) }));
export const task = data.task;
export const problems = data.problems;
export const problemsNote = data.problemsNote;
export const process = data.process;
export const role = paragraphs(data.role);
export const painToSolution = data.painToSolution;
export const results = data.results;
export const next = paragraphs(data.next);
