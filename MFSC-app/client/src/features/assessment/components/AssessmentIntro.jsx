import { ArrowIcon } from '../../../components/common/Icons.jsx';

const AREAS = [
  ['People', 'Hiring & workforce needs'],
  ['HR', 'People management'],
  ['Operations', 'Systems & accountability'],
  ['Growth', 'Business development'],
];

export default function AssessmentIntro({ onStart }) {
  return (
    <div className="a-intro">
      <img src="/images/coworking.jpg" alt="A team working at shared tables, seen from above" />
      <div className="a-intro-text">
        <h2 className="a-h2">Four areas. One clear diagnosis.</h2>
        <p className="a-muted">
          Answer three quick questions about your business, then rate 20 statements. You’ll get a ranked
          diagnosis and the MFSC solution matched to your biggest challenge.
        </p>
        <div className="a-areas">
          {AREAS.map(([name, text]) => (
            <div className="a-area" key={name}>
              <b>{name}</b>
              <span>{text}</span>
            </div>
          ))}
        </div>
        <button type="button" className="btn btn-navy" onClick={onStart}>
          <span>Start My Assessment</span>
          <ArrowIcon />
        </button>
      </div>
    </div>
  );
}
