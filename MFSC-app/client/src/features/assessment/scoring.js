import { QUESTIONS } from './questions.js';
import { GHL } from '../../config/site.js';

const GATE_FORM_URL = `${GHL.host}/widget/form/${GHL.assessmentGateFormId}`;

export const SOLUTIONS = {
  direct: { name: 'Direct Placement', headline: 'You have a specific hiring need.', href: '/business#people' },
  membership: { name: 'Employer Membership', headline: 'You have an ongoing workforce need.', href: '/business#people' },
  operations: { name: 'Operations Partner', headline: 'You need help managing your business operations or bringing a project to life.', href: '/business#capacity' },
  bizdev: { name: 'Business Development Partner', headline: 'You need help growing your business.', href: '/about#contact' },
};

const CLARITY = { name: 'MFSC Clarity Call', href: '/about#contact' };

// "Mostly" = the same solution picked on at least 2 of the 3 questions; otherwise no clear majority.
export function scoreAssessment(answers) {
  const picks = QUESTIONS.map((q) => q.opts[answers[q.id]]?.solution).filter(Boolean);
  const counts = {};
  picks.forEach((s) => { counts[s] = (counts[s] || 0) + 1; });
  const winner = Object.keys(counts).find((s) => counts[s] >= 2);

  const result = winner
    ? { type: 'single', solution: SOLUTIONS[winner], ...SOLUTIONS[winner] }
    : { type: 'multiple', solution: CLARITY, solutions: [...new Set(picks)].map((s) => SOLUTIONS[s]) };

  // Short values only: the gate form receives these as URL query params. In GoHighLevel,
  // each hidden field's "Query Key" must match a name below.
  const p = new URLSearchParams();
  p.set('recommended_solution', winner ? SOLUTIONS[winner].name : CLARITY.name);
  p.set('priorities', [...new Set(picks)].map((s) => SOLUTIONS[s].name).join(' | '));
  QUESTIONS.forEach((q, i) => p.set(`answer_${i + 1}`, SOLUTIONS[picks[i]]?.name || ''));

  return { result, gateUrl: `${GATE_FORM_URL}?${p.toString()}` };
}
