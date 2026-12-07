import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowIcon } from '../common/Icons.jsx';

// Mobile-only call-to-action bar pinned to the bottom of the screen.
export default function StickyCta({ to, label }) {
  useEffect(() => {
    document.body.classList.add('has-sticky');
    return () => document.body.classList.remove('has-sticky');
  }, []);

  return (
    <div className="sticky-cta">
      <Link className="btn btn--primary" to={to}>
        <span>{label}</span>
        <ArrowIcon />
      </Link>
    </div>
  );
}
