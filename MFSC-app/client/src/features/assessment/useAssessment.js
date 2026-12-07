import { useEffect, useMemo, useRef, useState } from 'react';
import { SECTIONS } from './questions.js';
import { scoreAssessment } from './scoring.js';

export const STEP = { INTRO: 0, QUESTIONS: 1, GATE: 2, RESULTS: 3 };
const AUTO_ADVANCE_MS = 320;

// Flat list of every question plus where each section starts (for the progress bar).
const questions = [];
const starts = [];
SECTIONS.forEach((sec, si) => {
  starts[si] = questions.length;
  sec.items.forEach((item) => questions.push({ sectionIndex: si, item }));
});

export function useAssessment() {
  const [step, setStep] = useState(STEP.INTRO);
  const [q, setQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  // { areas, result, gateUrl } — only needed once every question is answered.
  const score = useMemo(
    () => (step >= STEP.GATE ? scoreAssessment(answers) : null),
    [step, answers]
  );

  const go = (nextStep, nextQ) => {
    clearTimeout(timer.current);
    setStep(nextStep);
    if (nextQ !== undefined) setQ(nextQ);
  };

  const advance = () => (q < questions.length - 1 ? go(STEP.QUESTIONS, q + 1) : go(STEP.GATE));

  const back = () => {
    if (step === STEP.GATE) go(STEP.QUESTIONS, questions.length - 1);
    else if (step === STEP.QUESTIONS) (q > 0 ? go(STEP.QUESTIONS, q - 1) : go(STEP.INTRO));
  };

  // Picking an answer moves on by itself; Next/Back still work.
  const select = (optionIndex) => {
    setAnswers((prev) => ({ ...prev, [questions[q].item.id]: optionIndex }));
    clearTimeout(timer.current);
    timer.current = setTimeout(advance, AUTO_ADVANCE_MS);
  };

  const restart = () => {
    setAnswers({});
    go(STEP.INTRO, 0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return {
    sections: SECTIONS, questions, starts,
    step, q, answers, score,
    start: () => go(STEP.QUESTIONS, 0),
    select,
    next: () => answers[questions[q].item.id] !== undefined && advance(),
    back, showResults: () => go(STEP.RESULTS), restart,
  };
}
