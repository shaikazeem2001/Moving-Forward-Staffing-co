import { Link } from 'react-router-dom';
import Seo from '../../components/common/Seo.jsx';
import StickyCta from '../../components/layout/StickyCta.jsx';
import { ArrowIcon, CaseIcon } from '../../components/common/Icons.jsx';

export default function BusinessPage() {
  return (
    <>
      <Seo
        title="Business Solutions | Moving Forward Solutions Co."
        description="Capacity, HR, operations and staffing for Gulf Coast businesses. Employer Membership, Direct Placement, HR Partner and Operations Partner Pathway."
      />
      <section className="hero" style={{ backgroundImage: 'url(/images/team-celebrating.jpg)' }}>
        <div className="wrap"><div className="copy stack stack-lg">
          <p className="kicker">Business solutions</p>
          <h1 className="h1">More vision than capacity. More work than people.</h1>
          <p className="lede" style={{ color: 'var(--mist-strong)' }}>You built something worth growing. We help you carry it, with the people, systems and partners your business needs to move forward.</p>
          <div className="btns">
            <Link className="btn btn--primary btn--lg" to="/assessment"><span>Take the 3-Minute Assessment</span><ArrowIcon /></Link>
            <a className="btn btn--ghost btn--lg" href="#capacity"><span>I need capacity</span><ArrowIcon /></a>
            <a className="btn btn--ghost btn--lg" href="#people"><span>I need people</span><ArrowIcon /></a>
          </div>
        </div></div>
      </section>

      <section className="paper s-lg" id="capacity" aria-labelledby="cap-h">
        <div className="wrap">
          <div className="split" style={{ marginBottom: 'clamp(40px,6vw,72px)' }}>
            <div className="media"><img src="/images/late-night-office.jpg" alt="A lit office at night with one person still working" width="1600" height="900" loading="lazy" /></div>
            <div className="stack stack-lg">
              <p className="label">Holding it up</p>
              <h2 className="h2" id="cap-h">You can't grow a business you're too busy holding up.</h2>
              <p className="lede soft">When everything runs through you, the business can only move as fast as you can. We step in as your execution partner and give you direction, structure and support, so the work keeps moving without you carrying every piece.</p>
              <ul className="points">
                <li><b>Execution partner</b><span>We take on the heavy lifting.</span></li>
                <li><b>Support &amp; guidance</b><span>Direction, delegation, team communication.</span></li>
              </ul>
            </div>
          </div>
          <ul className="offers">
            <li>
              <div><p className="need">&ldquo;We need more customers, connections, and opportunities to grow.&rdquo;</p><h3>Growth Partner</h3></div>
              <div><p>A dedicated business development partner focused on building meaningful relationships, generating leads, developing strategic partnerships, and creating new business opportunities.</p><p className="price">Custom pricing</p></div>
              <Link className="btn btn--navy" to="/about?topic=Growth&amp;msg=I%20would%20like%20to%20book%20a%20consult%20about%20the%20Growth%20Partner.#contact"><CaseIcon /><span>Book a Consult</span><ArrowIcon /></Link>
            </li>
            <li>
              <div><p className="need">&ldquo;We need better systems and accountability.&rdquo;</p><h3>Operations Partner Pathway</h3></div>
              <div><p>Fractional operations management: workflows, KPIs, accountability and day-to-day oversight. Starts with a required Operations Assessment.</p><p className="price">Custom pricing</p></div>
              <Link className="btn btn--navy" to="/about?topic=Operations&amp;msg=I%20would%20like%20to%20book%20a%20consult%20about%20the%20Operations%20Partner%20Pathway.#contact"><CaseIcon /><span>Book a Consult</span><ArrowIcon /></Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="navy s-lg" id="people" aria-labelledby="ppl-h">
        <div className="wrap">
          <div className="split split--flip" style={{ marginBottom: 'clamp(40px,6vw,72px)' }}>
            <div className="media"><img src="/images/team-highfive.jpg" alt="Colleagues celebrating together with a high five" width="1600" height="1068" loading="lazy" /></div>
            <div className="stack stack-lg">
              <p className="label">Lack of people</p>
              <h2 className="h2" id="ppl-h">Asking for help is how good businesses grow.</h2>
              <p className="lede soft">Knowing what to hand off is hard. Finding the right person to hand it to can be even harder. MFSC specializes in operations and administrative staffing across management, entry-level, and support roles. We source and screen talent based on skills, experience, readiness, and alignment. Then we help establish the onboarding and expectations that give the placement a stronger foundation for success.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="paper s-md" aria-labelledby="roles-h">
        <div className="wrap">
          <h2 className="h3" id="roles-h" style={{ marginBottom: '24px' }}>Roles we staff</h2>
          <ul className="roles"><li><svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter"><rect x="11" y="3" width="10" height="8"/><rect x="2" y="21" width="10" height="8"/><rect x="20" y="21" width="10" height="8"/><path d="M16 11v5M7 21v-5h18v5"/><path className="acc" d="M13 7h6"/></svg><span>Management Roles</span></li><li><svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter"><rect x="6" y="5" width="20" height="24"/><path d="M12 3h8v5h-8z"/><path d="M11 15h10M11 20h10"/><path className="acc" d="M11 25h5"/></svg><span>Administrative Roles</span></li><li><svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter"><path d="M4 9h24M4 16h24M4 23h24"/><path className="acc" d="M20 5v8M10 12v8M22 19v8" strokeWidth="3"/></svg><span>Operations Support</span></li><li><svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter"><path d="M5 29V6h14v23M19 13h8v16M3 29h26"/><path className="acc" d="M10 11h4M10 16h4M10 21h4"/></svg><span>Office &amp; Business Support</span></li><li><svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter"><path d="M3 29h7v-7h7v-7h7V8h5"/><path className="acc" d="M21 3h8v8"/></svg><span>Entry-Level Support Roles</span></li><li><svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter"><path d="M4 5h24v17H14l-7 6v-6H4z"/><path className="acc" d="M10 12h12M10 17h7"/></svg><span>Customer/Client Support</span></li></ul>
        </div>
      </section>

      <section className="paper s-md" style={{ paddingTop: '0' }} aria-labelledby="staff-h">
        <div className="wrap">
          <h2 className="h3" id="staff-h" style={{ marginBottom: '8px' }}>Two ways to staff with MFSC</h2>
          <ul className="offers">
            <li>
              <div><p className="need">&ldquo;It feels like we're always hiring.&rdquo;</p><h3>Employer Membership</h3></div>
              <div><p>Ongoing access to a pipeline of screened candidates, multiple placements, onboarding support and 30-day placement assurance, so you never start from zero.</p><p className="price">Membership options available</p></div>
              <Link className="btn btn--navy" to="/about?topic=People&amp;msg=I%20would%20like%20to%20ask%20about%20Employer%20Membership.#contact"><span>Ask About Membership</span><ArrowIcon /></Link>
            </li>
            <li>
              <div><p className="need">&ldquo;I just need the right person for one role.&rdquo;</p><h3>Direct Placement</h3></div>
              <div><p>Sourcing, screening and matching for one key opening, with no ongoing commitment. Includes onboarding support and 30-day placement assurance.</p><p className="price">$250 flat fee + $2.50 success fee (first 480 hours worked)</p></div>
              <Link className="btn btn--navy" to="/about?topic=People&amp;msg=I%20would%20like%20to%20book%20a%20consult%20about%20a%20Direct%20Placement.#contact"><CaseIcon /><span>Book a Consult</span><ArrowIcon /></Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="cta-band" aria-labelledby="cta-h">
        <div className="wrap">
          <div className="copy stack">
            <h2 className="h2" id="cta-h">Not sure which problem to solve first?</h2>
            <p className="lede">Take the assessment, or book a $25 Clarity Call and we'll help you decide.</p>
          </div>
          <div className="btns"><Link className="btn btn--primary btn--lg" to="/assessment"><span>Take the Assessment</span><ArrowIcon /></Link><Link className="btn btn--ghost btn--lg" to="/about?topic=Growth&amp;msg=I%20would%20like%20to%20book%20a%20%2425%20Clarity%20Call.#contact"><span>Book a Clarity Call</span><ArrowIcon /></Link></div>
        </div>
      </section>
      <StickyCta to="/assessment" label="Take the Free Assessment" />
    </>
  );
}
