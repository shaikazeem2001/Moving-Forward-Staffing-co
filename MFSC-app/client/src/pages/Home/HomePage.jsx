import { Link } from 'react-router-dom';
import Seo from '../../components/common/Seo.jsx';
import StickyCta from '../../components/layout/StickyCta.jsx';
import { ArrowIcon, CaseIcon } from '../../components/common/Icons.jsx';
import Steps from '../../components/common/Steps.jsx';

export default function HomePage() {
  return (
    <>
      <Seo
        title="Moving Forward Solutions Co. | Workforce, HR & Staffing Solutions in Mobile, AL"
        description="MFSC helps Gulf Coast businesses with staffing, HR, operations and business development, and helps job seekers move from surviving to thriving."
      />
      <section className="hero hero--home" style={{ backgroundImage: 'url(/images/team-meeting.jpg)' }}>
        <div className="wrap">
          <div className="copy stack stack-lg">
            <p className="kicker">For Businesses on the Gulf Coast</p>
            <h1 className="h1">What's keeping your business from moving forward?</h1>
            <p className="lede" style={{ color: 'var(--mist-strong)' }}>When there's more work than capacity and more roles than people, MFSC steps in as your execution partner, so you can get back to leading your business.</p>
            <div className="btns">
              <Link className="btn btn--primary btn--lg" to="/assessment"><span>Take the 3-Minute Assessment</span><ArrowIcon /></Link>
              <Link className="btn btn--light btn--lg" to="/about#contact"><CaseIcon /><span>Book a Consult</span><ArrowIcon /></Link>
            </div>
            <p><Link className="link" to="/individuals">Looking for meaningful work and opportunities to grow? Explore Individual Solutions &rarr;</Link></p>
          </div>
        </div>
      </section>

      <section className="paper s-lg" aria-labelledby="familiar">
        <div className="wrap">
          <div className="stack" style={{ maxWidth: '780px', marginBottom: 'clamp(40px,6vw,72px)' }}>
            <p className="label">Sound familiar?</p>
            <h2 className="h2" id="familiar">Most leaders we meet aren't short on vision. They're short on capacity and people.</h2>
          </div>

          <div className="split" style={{ marginBottom: 'clamp(48px,7vw,96px)' }}>
            <div className="media"><img src="/images/late-night-office.jpg" alt="A lit office at night with one person still working" width="1600" height="1067" loading="lazy" /></div>
            <div className="stack stack-lg">
              <p className="label">Lack of capacity</p>
              <p className="quote">&ldquo;If I don't do it, it doesn't get done.&rdquo;</p>
              <ul className="points">
                <li><b>An execution partner</b><span>We become the operational backbone and take the heavy lifting off your shoulders.</span></li>
                <li><b>Support &amp; guidance</b><span>Strategic direction, help delegating, and a team that communicates on the same page.</span></li>
              </ul>
              <Link className="btn btn--navy" to="/business#capacity"><span>Get capacity back</span><ArrowIcon /></Link>
            </div>
          </div>

          <div className="split split--flip">
            <div className="media"><img src="/images/team-laptop.jpg" alt="A team of professionals gathered around a laptop" width="1600" height="1067" loading="lazy" /></div>
            <div className="stack stack-lg">
              <p className="label">Lack of people</p>
              <p className="quote">&ldquo;I hire, I train, they leave. Then I start over.&rdquo;</p>
              <ul className="points">
                <li><b>Delegation &amp; asking for help</b><span>Knowing what to hand off, and having someone ready to take it.</span></li>
                <li><b>Knowledge &amp; systems</b><span>Onboarding and clear expectations, so good people understand the job and choose to stay.</span></li>
              </ul>
              <Link className="btn btn--navy" to="/business#people"><span>Find the right people</span><ArrowIcon /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="navy s-lg" aria-labelledby="how">
        <div className="wrap">
          <div className="stack" style={{ maxWidth: '700px', marginBottom: 'clamp(36px,5vw,56px)' }}>
            <p className="label">How it works</p>
            <h2 className="h2" id="how">Start with the problem. We'll bring the solution.</h2>
          </div>
          <Steps>
            <li><span className="n">1</span><b>Tell us what's in the way</b><span className="t">A short assessment or a quick consult.</span></li>
            <li><span className="n">2</span><b>Get a clear diagnosis</b><span className="t">People, HR, operations or growth.</span></li>
            <li><span className="n">3</span><b>Meet your partner</b><span className="t">The MFSC solution matched to your need.</span></li>
            <li><span className="n">4</span><b>Move forward</b><span className="t">Onboarding, then we carry the load with you.</span></li>
          </Steps>
          <div className="strip" style={{ marginTop: 'clamp(40px,6vw,64px)', background: 'var(--navy-800)', border: '1px solid var(--navy-line)' }}>
            <div><b>Not sure where to start?</b><p>The assessment takes about 3 minutes and ends with a recommended solution.</p></div>
            <Link className="btn btn--primary" to="/assessment"><span>Start the Assessment</span><ArrowIcon /></Link>
          </div>
        </div>
      </section>

      <section className="paper s-lg" aria-labelledby="voices">
        <div className="wrap">
          <div className="stack" style={{ maxWidth: '700px', marginBottom: 'clamp(36px,5vw,56px)' }}>
            <p className="label">What partners say</p>
            <h2 className="h2" id="voices">A partner who shows up.</h2>
          </div>
          <div className="voices">
            <figure className="big" style={{ margin: '0' }}>
              <blockquote>&ldquo;Ebonee’ Wells is a dependable professional who brings structure, organization, and a solutions-oriented mindset to every engagement. Her ability to support operational needs makes her a valuable partner.&rdquo;</blockquote>
              <cite><strong>Irven Ingram</strong>, CEO, Dystopia Consulting</cite>
            </figure>
            <figure className="small" style={{ margin: '0' }}>
              <blockquote>&ldquo;Ebonee is dedicated to her client's 'Total Success.' Her focus is solely on the overall success of the individual as well as the business. She is energetic, goal focused, and divinely appointed.&rdquo;</blockquote>
              <cite><strong>Felicia Thompson</strong>, Lois Grocery</cite>
            </figure>
          </div>
        </div>
      </section>

      <section className="navy-2 s-md" aria-labelledby="seekers">
        <div className="wrap">
          <div className="split">
            <div className="media"><img src="/images/coworking.jpg" alt="People working on laptops and notebooks at a shared table, seen from above" width="1600" height="1066" loading="lazy" /></div>
            <div className="stack stack-lg">
              <p className="label">For job seekers</p>
              <h2 className="h2" id="seekers">Working hard but still in survival mode?</h2>
              <p className="lede soft">Go from surviving to thriving. Build your value, find work with purpose, and grow your income with a Member Success Coach in your corner.</p>
              <Link className="btn btn--light" to="/individuals#membership"><span>See the memberships</span><ArrowIcon /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-band" aria-labelledby="cta-h">
        <div className="wrap">
          <div className="copy stack">
            <h2 className="h2" id="cta-h">What's keeping your business from moving forward?</h2>
            <p className="lede">About 3 minutes. One clear answer: the MFSC solution matched to your biggest challenge.</p>
          </div>
          <div className="btns"><Link className="btn btn--primary btn--lg" to="/assessment"><span>Take the 3-Minute Assessment</span><ArrowIcon /></Link><Link className="btn btn--ghost btn--lg" to="/about#contact"><CaseIcon /><span>Book a Consult</span><ArrowIcon /></Link></div>
        </div>
      </section>
      <StickyCta to="/assessment" label="Take the Free Assessment" />
    </>
  );
}
