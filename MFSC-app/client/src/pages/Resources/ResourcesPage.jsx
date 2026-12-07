import Seo from '../../components/common/Seo.jsx';
import StickyCta from '../../components/layout/StickyCta.jsx';
import { ArrowIcon } from '../../components/common/Icons.jsx';

export default function ResourcesPage() {
  return (
    <>
      <Seo
        title="Resources | Moving Forward Solutions Co."
        description="Community resources and partners across Mobile and the Gulf Coast: work, family, health, education and small business support."
      />
      <section className="hero" style={{ backgroundImage: 'url(/images/conference-room.jpg)' }}>
        <div className="wrap"><div className="copy stack stack-lg">
          <p className="kicker">Resources</p>
          <h1 className="h1">Community resources &amp; partners.</h1>
          <p className="lede" style={{ color: 'var(--mist-strong)' }}>Empowering our community through knowledge, networking and collaborative partnerships. Find local support for work, family and business, all in one place.</p>
          <div className="btns">
            <a className="btn btn--primary btn--lg" href="#community"><span>Browse Resources</span><ArrowIcon /></a>
            <a className="btn btn--ghost btn--lg" href="#partners"><span>Our Partners</span><ArrowIcon /></a>
          </div>
        </div></div>
      </section>

      <section className="paper s-lg" id="community" aria-labelledby="comm-h">
        <div className="wrap">
          <div className="stack stack-lg" style={{ maxWidth: '760px', marginBottom: 'clamp(36px,5vw,56px)' }}>
            <p className="label">Community resources</p>
            <h2 className="h2" id="comm-h">Help that's already in your community.</h2>
            <p className="lede soft">Trusted organizations across Mobile and the Gulf Coast that can help with the things that hold people and businesses back. We're building this directory with local organizations. Know one that belongs on it?</p>
            <div><a className="btn btn--navy" href="https://aflexapp.com/f/wSg89rIWXVvhXAIR" target="_blank" rel="noopener"><span>Suggest a Resource</span><ArrowIcon /></a></div>
          </div>
          {/* To add a listing, copy one <li> inside the matching category, and give it a name, a one-line description and a real link:
               <li><a href="https://example.org"><b>Organization name</b></a> What they help with.</li> */}
          <ul className="res-cats"><li><h3>Employment &amp; Job Training</h3><p>Job placement, training programs and career centers.</p></li><li><h3>Financial &amp; Housing Assistance</h3><p>Help with rent, utilities, budgeting and housing stability.</p></li><li><h3>Childcare &amp; Family Support</h3><p>Care and support that keep parents able to work.</p></li><li><h3>Health &amp; Wellness</h3><p>Medical, mental health and wellness services.</p></li><li><h3>Education &amp; Certifications</h3><p>Classes, GED programs and credentials that raise earning power.</p></li><li><h3>Small Business Support</h3><p>Funding, mentoring and technical help for business owners.</p></li></ul>
        </div>
      </section>

      <section className="navy s-lg" id="partners" aria-labelledby="part-h">
        <div className="wrap" style={{ display: 'flex', flexWrap: 'wrap', gap: '28px 64px', alignItems: 'center', justifyContent: 'space-between' }}>
          <div className="stack stack-lg" style={{ flex: '1 1 520px', maxWidth: '720px' }}>
            <p className="label">Employer &amp; ecosystem partners</p>
            <h2 className="h2" id="part-h">The organizations moving forward with us.</h2>
            <p className="lede soft">Employers and community organizations working with MFSC to create jobs, open opportunities and make a lasting impact on the Gulf Coast.</p>
            <p>Hiring on the Gulf Coast, or serving the same community we do? Let's work together.</p>
          </div>
          <a className="btn btn--primary btn--lg" href="https://aflexapp.com/f/wSg89rIWXVvhXAIR" target="_blank" rel="noopener"><span>Partner with MFSC</span><ArrowIcon /></a>
        </div>
      </section>
      <StickyCta to="/assessment" label="Take the Free Assessment" />
    </>
  );
}
