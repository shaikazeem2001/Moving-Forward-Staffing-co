import GhlEmbed from '../../components/common/GhlEmbed.jsx';
import Seo from '../../components/common/Seo.jsx';
import StickyCta from '../../components/layout/StickyCta.jsx';
import { ArrowIcon } from '../../components/common/Icons.jsx';

export default function AboutPage() {
  return (
    <>
      <Seo
        title="About & Contact | Moving Forward Solutions Co."
        description="Meet the MFSC team, our R.E.A.L. values, and how to work with or join Moving Forward Solutions Co. in Mobile, AL."
      />
      <section className="hero" style={{ backgroundImage: 'url(/images/team-walking.jpg)' }}>
        <div className="wrap"><div className="copy stack stack-lg">
          <p className="kicker">About MFSC</p>
          <h1 className="h1">Driven by purpose. Fueled by excellence.</h1>
          <p className="lede" style={{ color: 'var(--mist-strong)' }}>Our mission is to connect people and organizations with opportunities, resources and workforce solutions that create meaningful work, strengthen businesses and move communities forward.</p>
          <p className="lede" style={{ color: 'var(--mist-strong)' }}>We envision a thriving workforce ecosystem where talent, opportunity, resources and partnerships flow freely, empowering individuals, strengthening organizations and creating lasting impact across the Gulf Coast.</p>
        </div></div>
      </section>

      <section className="paper s-lg" aria-labelledby="real-h">
        <div className="wrap">
          <h2 className="h2" id="real-h" style={{ marginBottom: 'clamp(32px,5vw,56px)' }}>We keep it R.E.A.L.</h2>
          <ul className="real"><li><b className="l" aria-hidden="true">R</b><h3>Reliability</h3><p>Delivering on our promises with consistency and integrity.</p></li><li><b className="l" aria-hidden="true">E</b><h3>Excellence</h3><p>High standards across execution, candidate quality and strategy.</p></li><li><b className="l" aria-hidden="true">A</b><h3>Authenticity</h3><p>Genuine, transparent relationships with clients and job seekers.</p></li><li><b className="l" aria-hidden="true">L</b><h3>Leadership</h3><p>Guiding people toward growth and businesses toward stability.</p></li></ul>
        </div>
      </section>

      <section className="paper s-lg" style={{ background: 'var(--paper-2)' }} aria-labelledby="team-h">
        <div className="wrap">
          <div className="stack" style={{ maxWidth: '700px', marginBottom: 'clamp(36px,5vw,56px)' }}>
            <p className="label">Meet the team</p>
            <h2 className="h2" id="team-h">The people moving you forward.</h2>
          </div>
          <div className="people">
            <article className="person">
              <img src="/images/ebonee-wells.jpg" alt="Ebonee’ Wells" width="800" height="800" loading="lazy" />
              <h3 className="h3">Ebonee’ Wells</h3>
              <p className="role">Operations &amp; Organizational Consultant<span style={{ display: 'block', fontSize: '0.8em', fontWeight: 400, marginTop: '2px' }}>Founder</span></p>
              <p className="bio">Ebonee provides the vision, strategic direction, and high-level oversight that keeps MFSC moving forward. She leads organizational planning, develops the strategy behind MFSC's solutions, and equips on-the-ground teams with the direction, structure, and resources needed to execute effectively and create meaningful impact.</p>
            </article>
            <article className="person">
              <img src="/images/jamiea-porter.jpg" alt="Jamiea Porter" width="800" height="800" loading="lazy" />
              <h3 className="h3">Jamiea Porter</h3>
              <p className="role">Director of Business Development<span style={{ display: 'block', fontSize: '0.8em', fontWeight: 400, marginTop: '2px' }}>Service Implementation Support</span></p>
              <p className="bio">Jamiea builds strategic relationships by identifying gaps and challenges facing individuals and businesses, then connecting them with the MFSC solution that best fits their needs. Her relationship-first approach helps turn real problems into meaningful opportunities, partnerships, and pathways forward.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="navy s-lg" id="join" aria-labelledby="join-h">
        <div className="wrap">
          <div className="stack" style={{ maxWidth: '700px', marginBottom: 'clamp(36px,5vw,56px)' }}>
            <p className="label">Join the ecosystem</p>
            <h2 className="h2" id="join-h">Grow with us.</h2>
          </div>
          <ul className="join">
            <li>
              <span className="tag">Independent Contractor &middot; Per-Member Rate</span>
              <h3 className="h3">Member Success Coach</h3>
              <p>You've mastered the game. Now it's time to coach the players.</p>
              <a className="btn btn--primary" href="https://aflexapp.com/f/CExwlWlY5hkCp63d" target="_blank" rel="noopener"><span>Apply to Coach</span><ArrowIcon /></a>
            </li>
            <li>
              <span className="tag">Independent Contractor &middot; 100% Commission-Based</span>
              <h3 className="h3">Business Development Representative</h3>
              <p>Make money solving problems. Build relationships, identify the need, connect them to solutions, get paid.</p>
              <a className="btn btn--primary" href="https://aflexapp.com/f/t-4TT7Q4uG03hti8" target="_blank" rel="noopener"><span>Apply to Represent</span><ArrowIcon /></a>
            </li>
          </ul>
        </div>
      </section>

      <section className="navy-2 s-lg" id="contact" aria-labelledby="contact-h" style={{ borderTop: '1px solid var(--navy-600)' }}>
        <div className="wrap contact-grid">
          <div className="stack stack-lg">
            <p className="label">Contact</p>
            <h2 className="h2" id="contact-h">Let's find the right solutions.</h2>
            <p className="lede soft">Book a consult and an MFSC team member will follow up. Prefer to talk? Call the office.</p>
            <address>
              <strong>Moving Forward Solutions Company</strong>
              <span>601 Bel-Air Blvd, Suite 400, Mobile, AL 36606</span>
              <span>Located inside Bel-Air Business Solutions</span>
              <a href="tel:2517243079">Office 251-724-3079</a>
              <a href="mailto:admin@mfscsolutions.com">admin@mfscsolutions.com</a>
            </address>
          </div>
          <div className="panel panel--embed"><GhlEmbed formId="HUT7LCXkVDjit8hTLVRu" title="Book a consult" height={640} /></div>
        </div>
      </section>
      <StickyCta to="/assessment" label="Take the Free Assessment" />
    </>
  );
}
