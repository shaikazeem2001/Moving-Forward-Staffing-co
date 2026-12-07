import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowIcon, CaseIcon } from '../common/Icons.jsx';
import { NAV_LINKS, SITE } from '../../config/site.js';

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className={`site-header${open ? ' open' : ''}`}>
      <div className="wrap">
        <Link className="brand" to="/" aria-label={`${SITE.name} home`}>
          <img src="/images/mfsc-logo.png" alt={SITE.name} width="112" height="50" />
        </Link>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <svg className="bars" aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 7h18M3 12h18M3 17h18" />
          </svg>
          <svg className="x" aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 5l14 14M19 5L5 19" />
          </svg>
        </button>
        <nav id="site-nav" className="site-nav" aria-label="Main">
          <ul className="menu">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} end={l.end}>
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="actions">
            <Link className="btn btn--primary" to="/assessment">
              <span>Take the Assessment</span>
              <ArrowIcon />
            </Link>
            <Link className="btn btn--ghost" to="/about#contact">
              <CaseIcon />
              <span>Book a Consult</span>
              <ArrowIcon />
            </Link>
            <a className="btn btn--ghost call" href={SITE.phoneHref}>
              Call {SITE.phone}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
