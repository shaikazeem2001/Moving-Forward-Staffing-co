import { ArrowIcon } from '../../../components/common/Icons.jsx';

const AREAS = [
  ['People', 'Direct Placement & Employer Membership'],
  ['Operations', 'Operations Partner'],
  ['Growth', 'Business Development Partner'],
];

export default function AssessmentIntro({ onStart }) {
  return (
    <div className="a-intro">
      <img src="/images/coworking.jpg" alt="A team working at shared tables, seen from above" />
      <div className="a-intro-text">
        <h2 className="a-h2">Three questions. One clear solution.</h2>
        <p className="a-muted">
          Answer three quick questions to identify your biggest business challenge and get the MFSC solution matched to it.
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
