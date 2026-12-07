import { useEffect, useRef } from 'react';
import Seo from '../../components/common/Seo.jsx';
import { STEP, useAssessment } from '../../features/assessment/useAssessment.js';
import AssessmentIntro from '../../features/assessment/components/AssessmentIntro.jsx';
import QuestionCard from '../../features/assessment/components/QuestionCard.jsx';
import ResultsGate from '../../features/assessment/components/ResultsGate.jsx';
import Results from '../../features/assessment/components/Results.jsx';

export default function AssessmentPage() {
  const a = useAssessment();
  const app = useRef(null);
  const firstRender = useRef(true);

  // On every step/question change: scroll the card into view and move focus to its heading.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const card = app.current?.firstElementChild;
    if (card && card.getBoundingClientRect().top < 0) {
      window.scrollTo({ top: card.getBoundingClientRect().top + window.scrollY - 24, behavior: 'smooth' });
    }
    app.current?.querySelector('#a-qh, #a-gh, #a-rh, h2')?.focus({ preventScroll: true });
  }, [a.step, a.q]);

  let body = null;
  if (a.step === STEP.INTRO) {
    body = <AssessmentIntro onStart={a.start} />;
  } else if (a.step === STEP.QUESTIONS) {
    body = (
      <QuestionCard
        sections={a.sections} starts={a.starts} questions={a.questions} q={a.q} answers={a.answers}
        onSelect={a.select} onNext={a.next} onBack={a.back}
      />
    );
  } else if (a.step === STEP.GATE) {
    body = <ResultsGate score={a.score} onShow={a.showResults} onBack={a.back} />;
  } else if (a.score) {
    body = <Results score={a.score} onRestart={a.restart} />;
  }

  return (
    <>
      <Seo
        title="Business Solutions Assessment | Moving Forward Solutions Co."
        description="Find out what is keeping your business from moving forward. A 3-minute assessment across People, HR, Operations and Growth."
      />
      <section className={`a-hero${a.step > 0 ? ' is-compact' : ''}`}>
        <div className="a-hero-in">
          <p className="kicker">MFSC Business Solutions Assessment</p>
          <h1 className="h1">What's keeping your business from moving forward?</h1>
          <p className="a-pillars">People. HR. Operations. Growth.</p>
          <p className="a-lede">
            Every business has challenges. The key is identifying which problems are actually holding you back. This
            quick assessment takes about 3 minutes.
          </p>
          <button type="button" className="btn btn--primary btn--lg" id="a-start-top" onClick={a.start}>
            Start My Assessment
          </button>
        </div>
      </section>
      <section className="a-body">
        <div className="a-wrap" id="a-app" aria-live="polite" ref={app}>{body}</div>
      </section>
    </>
  );
}
