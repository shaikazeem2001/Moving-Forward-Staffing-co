import { SECTIONS } from '../data/assessmentQuestions.js';

const ALL_ITEMS = SECTIONS.flatMap((s) => s.items);

// Every question must be answered with a valid option index.
export function validateScoreRequest(body) {
  const answers = body?.answers;
  if (!answers || typeof answers !== 'object' || Array.isArray(answers)) return ['`answers` must be an object'];

  const problems = [];
  for (const item of ALL_ITEMS) {
    const v = answers[item.id];
    if (!Number.isInteger(v) || v < 0 || v >= item.opts.length) {
      problems.push(`Invalid or missing answer for "${item.id}"`);
    }
  }
  return problems;
}
