import { ArrowIcon } from '../../../components/common/Icons.jsx';

const pad = (n) => String(n).padStart(2, '0');

export default function QuestionCard({ questions, q, answers, onSelect, onNext, onBack }) {
  const { item } = questions[q];
  const n = q + 1;
  const last = q === questions.length - 1;
  const answered = answers[item.id];

  return (
    <div className="a-stack">
      <div className="a-qcard">
        <div
          className="a-segs"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={questions.length}
          aria-valuenow={n}
          aria-label={`Question ${n} of ${questions.length}`}
        >
          {questions.map(({ item: it }, i) => (
            <span className="seg" key={it.id}>
              <i style={{ width: i < q ? '100%' : '0%' }} />
            </span>
          ))}
        </div>
        <p className="a-qnum">
          QUESTION {pad(n)} <span>OF {questions.length}</span>
        </p>
        <h2 className="a-qh" id="a-qh" tabIndex={-1}>{item.text}</h2>
        <p className="a-pick">SELECT ONLY ONE</p>
        <div className="a-opts" role="radiogroup" aria-labelledby="a-qh">
          {item.opts.map((o, oi) => (
            <button
              type="button"
              className="a-opt"
              role="radio"
              aria-checked={answered === oi}
              key={o.text}
              onClick={() => onSelect(oi)}
            >
              <span className="dot" aria-hidden="true" />
              <span>{o.text}</span>
            </button>
          ))}
        </div>
        <div className="a-nav">
          <button type="button" className="a-back" onClick={onBack}>Back</button>
          <button type="button" className="a-next" id="a-next" disabled={answered === undefined} onClick={onNext}>
            <span>{last ? 'See My Results' : 'Next'}</span>
            <ArrowIcon />
          </button>
        </div>
      </div>
    </div>
  );
}
