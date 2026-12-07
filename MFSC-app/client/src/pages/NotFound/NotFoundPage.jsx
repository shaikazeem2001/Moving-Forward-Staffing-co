import { Link } from 'react-router-dom';
import Seo from '../../components/common/Seo.jsx';

export default function NotFoundPage() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '24px' }}>
      <Seo title="Page not found | Moving Forward Solutions Co." description="The page you're looking for doesn't exist or has moved." />
      <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '18px', maxWidth: '520px' }}>
        <img src="/images/mfsc-logo.png" alt="Moving Forward Solutions Co." style={{ height: '64px', width: 'auto' }} />
        <h1 className="h2">This page didn't move forward.</h1>
        <p className="soft">The page you're looking for doesn't exist or has moved.</p>
        <Link className="btn btn--primary btn--lg" to="/">Back to Home</Link>
      </main>
    </div>
  );
}
