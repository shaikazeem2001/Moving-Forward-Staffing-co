import { Link } from 'react-router-dom';
import { ArrowIcon } from '../../../components/common/Icons.jsx';

export default function Results({ score, onRestart }) {
  const { areas, result: r } = score;
  return (
    <>
      <div className="a-card">
        <p className="a-eyebrow" style={{ marginBottom: '8px' }}>YOUR BUSINESS DIAGNOSIS</p>
        {areas.map((a) => (
          <div className="a-arow" key={a.key}>
            <span className="n">{a.name}</span>
            <span className={`pill t${a.tier}`}>{a.level}</span>
            <div className="meter">
              <div className={`b${a.tier}`} style={{ width: `${Math.max(4, Math.round(a.score * 100))}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="a-res">
        <p className="k">{r.kicker}</p>
        <h2 id="a-rh" tabIndex={-1}>{r.headline}</h2>
        <p className="b">{r.body}</p>
        {r.service && (
          <>
            <p className="k" style={{ letterSpacing: '.08em' }}>THERE’S AN MFSC SOLUTION FOR THAT.</p>
            <div className="a-rec">
              <small>Recommended solution</small>
              <b>{r.service}</b>
              <span>{r.note}</span>
            </div>
          </>
        )}
        {r.ranked.length > 0 && (
          <ol className="a-rank">
            {r.ranked.map((x) => (
              <li key={x.label}>
                <b>{x.label}</b>
                <span>Recommended: {x.service}</span>
              </li>
            ))}
          </ol>
        )}
        <div className="a-row">
          <Link className="btn btn-green" to={r.href}>
            <span>{r.cta}</span>
            <ArrowIcon />
          </Link>
          <button type="button" className="btn btn-white" onClick={onRestart}>Retake the Assessment</button>
        </div>
      </div>
    </>
  );
}
