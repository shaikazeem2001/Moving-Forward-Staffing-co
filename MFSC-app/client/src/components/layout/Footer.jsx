import { Link } from 'react-router-dom';
import GhlEmbed from '../common/GhlEmbed.jsx';
import { FOOTER_LINKS, GHL, SITE } from '../../config/site.js';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap foot">
        <div className="contact">
          <img src="/images/mfsc-lettermark.png" alt="MFSC" width="94" height="44" style={{ height: '44px', width: 'auto', marginBottom: '14px' }} />
          <p className="soft" style={{ marginBottom: '14px' }}>{SITE.tagline}</p>
          <address>
            <span>
              {SITE.address.map((line, i) => (
                <span key={line}>
                  {i > 0 && <br />}
                  {line}
                </span>
              ))}
            </span>
            <a href={SITE.phoneHref}>{SITE.phone}</a>
            <a className="mail" href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </address>
        </div>
        <nav aria-label="Footer">
          <h2>Explore</h2>
          <ul>
            {FOOTER_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="news">
          <h2>Be the first to know about new job listings and events.</h2>
          <p className="soft">Workshops, hiring events and openings from MFSC employer partners, straight to your inbox.</p>
          <div className="embed">
            <GhlEmbed formId={GHL.newsletterFormId} title="Mailing list sign-up" height={360} />
          </div>
        </div>
      </div>
      <div className="wrap">
        <p className="copyright">{SITE.copyright}</p>
      </div>
    </footer>
  );
}
