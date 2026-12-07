import GhlEmbed from '../../../components/common/GhlEmbed.jsx';
import { ArrowIcon } from '../../../components/common/Icons.jsx';

// Step 3: the visitor leaves their details in a GoHighLevel form (scores are passed as URL params).
export default function ResultsGate({ score, onShow, onBack }) {
  return (
    <div className="a-gate">
      <img src="/images/team-celebrating.jpg" alt="A team celebrating together in an office" />
      <div className="a-gate-r">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <h2 className="a-h2" id="a-gh" tabIndex={-1}>Your results are ready.</h2>
          <p className="a-muted">
            Enter your information to receive your MFSC Business Solutions Diagnosis and recommended next steps.
          </p>
        </div>
        <GhlEmbed src={score.gateUrl} title="Get your assessment results" height={520} className="a-embed" waiting />
        <div className="a-row">
          <button type="button" className="btn btn-green" onClick={onShow}>
            <span>Show My Results</span>
            <ArrowIcon />
          </button>
          <button type="button" className="btn btn-outline" onClick={onBack}>
            <ArrowIcon left />
            <span>Back</span>
          </button>
        </div>
      </div>
    </div>
  );
}
