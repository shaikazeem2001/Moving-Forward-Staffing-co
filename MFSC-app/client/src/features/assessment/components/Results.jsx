import { Link } from 'react-router-dom';
import { ArrowIcon } from '../../../components/common/Icons.jsx';

const TAGLINE = 'THERE’S AN MFSC SOLUTION FOR THAT.';

export default function Results({ score, onRestart }) {
  const r = score.result;
  const single = r.type === 'single';
  return (
    <div className="a-res">
      <p className="k">{single ? `YOUR BIGGEST CHALLENGE · ${r.name.toUpperCase()}` : 'MULTIPLE PRIORITIES'}</p>
      <h2 id="a-rh" tabIndex={-1}>{single ? r.headline : 'Your business has more than one priority.'}</h2>
      {single ? (
        <p className="b">Based on your answers, the MFSC solution designed to help you move forward is {r.name}.</p>
      ) : (
        <>
          <p className="b">
            Your responses indicate that multiple areas may be keeping your business from moving forward. When
            multiple challenges are competing for your attention, knowing where to start makes all the difference.
          </p>
          <ol className="a-rank">
            {r.solutions.map((s) => (
              <li key={s.name}><b>{s.name}</b></li>
            ))}
          </ol>
        </>
      )}
      <p className="k" style={{ letterSpacing: '.08em' }}>{TAGLINE}</p>
      {single ? (
        <div className="a-rec">
          <small>Recommended solution</small>
          <b>{r.name}</b>
        </div>
      ) : (
        <p className="b">
          Book a $50 MFSC Clarity Call to review your results, establish your priorities, and identify the right
          solution for your business.
        </p>
      )}
      <div className="a-row">
        <Link className="btn btn-green" to={r.solution.href}>
          <span>{single ? 'View My Solution & Get Started' : 'Book My $50 Clarity Call'}</span>
          <ArrowIcon />
        </Link>
        <button type="button" className="btn btn-white" onClick={onRestart}>Retake the Assessment</button>
      </div>
    </div>
  );
}
