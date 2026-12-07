import { Link } from 'react-router-dom';
import Seo from '../../components/common/Seo.jsx';
import StickyCta from '../../components/layout/StickyCta.jsx';
import { ArrowIcon } from '../../components/common/Icons.jsx';
import Steps from '../../components/common/Steps.jsx';

export default function IndividualsPage() {
  return (
    <>
      <Seo
        title="Individual Solutions & Memberships | Moving Forward Solutions Co."
        description="Go from surviving to thriving. MFSC memberships pair you with a Member Success Coach, development planning and employment opportunities."
      />
      <section className="hero" style={{ backgroundImage: 'url(/images/professional.jpg)' }}>
        <div className="wrap"><div className="copy stack stack-lg">
          <p className="kicker">Individual solutions</p>
          <h1 className="h1">Paying the bills isn't the same as building a life.</h1>
          <p className="lede" style={{ color: 'var(--mist-strong)' }}>Go from surviving to thriving by developing YOU. Your earning potential and your sense of purpose don't grow by accident.</p>
          <div className="btns"><a className="btn btn--primary btn--lg" href="#membership"><span>See the memberships</span><ArrowIcon /></a></div>
        </div></div>
      </section>

      <section className="paper s-lg" aria-labelledby="pain-h">
        <div className="wrap">
          <h2 className="h2" id="pain-h" style={{ maxWidth: '760px', marginBottom: 'clamp(36px,5vw,56px)' }}>Two ways it shows up.</h2>
          <div className="people" style={{ gap: 'clamp(32px,6vw,88px)' }}>
            <div className="stack stack-lg">
              <p className="label">When money is tight</p>
              <p className="quote">&ldquo;I'm working hard, and I'm still just getting by.&rdquo;</p>
              <ul className="points">
                <li><b>From survival to security</b><span>Move past covering the basics toward real financial stability for you and your family.</span></li>
                <li><b>Funding the life you want</b><span>Close the gap between where you are and where you want to be.</span></li>
              </ul>
            </div>
            <div className="stack stack-lg">
              <p className="label">When work feels empty</p>
              <p className="quote">&ldquo;I'm only staying for the health insurance.&rdquo;</p>
              <ul className="points">
                <li><b>Working through real constraints</b><span>Plan your next move around the obstacles you actually face.</span></li>
                <li><b>Knowing who you are</b><span>Define your strengths, your purpose and your professional brand.</span></li>
                <li><b>Room to grow</b><span>Find workplaces that invest in your development.</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="navy s-lg" aria-labelledby="path-h">
        <div className="wrap">
          <div className="stack" style={{ maxWidth: '700px', marginBottom: 'clamp(36px,5vw,56px)' }}>
            <p className="label">The path</p>
            <h2 className="h2" id="path-h">Four steps from surviving to thriving.</h2>
          </div>
          <Steps>
            <li><span className="n">1</span><b>Develop you</b><span className="t">Build skills, confidence and goals.</span></li>
            <li><span className="n">2</span><b>Build your value</b><span className="t">Professional habits, training and support systems.</span></li>
            <li><span className="n">3</span><b>Pursue better opportunities</b><span className="t">Workforce-readiness support and employer partners.</span></li>
            <li><span className="n">4</span><b>Grow your income</b><span className="t">Create a stronger financial future.</span></li>
          </Steps>
        </div>
      </section>

      <section className="paper s-lg" id="membership" aria-labelledby="mem-h">
        <div className="wrap">
          <div className="stack" style={{ maxWidth: '700px', marginBottom: 'clamp(36px,5vw,56px)' }}>
            <p className="label">Membership</p>
            <h2 className="h2" id="mem-h">Choose your membership.</h2>
          </div>
          <div className="tiers">
            <article className="tier ">
              <h3 className="h3">MFSC Membership Basic</h3>
              <p className="price">$49.99<small> / month</small></p>

              <ul><li>Member Success Coach</li><li>Monthly Member Success Check-In</li><li>Annual Individual Development Plan</li><li>Quarterly Progress Review</li><li>Selected Workshops</li><li>Personal &amp; Professional Development</li><li>Workforce &amp; Career Readiness Support</li><li>Eligible Employment Opportunities</li></ul>
              <Link className="btn btn--primary" to="/about?topic=Individual%20membership&amp;msg=I%20would%20like%20to%20join%20MFSC%20Membership%20Basic.#contact"><span>Join Basic</span><ArrowIcon /></Link>
            </article>
            <article className="tier tier--plus">
              <h3 className="h3">MFSC Membership Plus</h3>
              <p className="price">$99.99<small> / month</small></p>
              <p className="inc">Everything in Basic, plus:</p>
              <ul><li>Coworking access</li><li>Premium workshops &amp; events</li><li>Additional development resources &amp; benefits</li></ul>
              <Link className="btn btn--primary" to="/about?topic=Individual%20membership&amp;msg=I%20would%20like%20to%20join%20MFSC%20Membership%20Plus.#contact"><span>Join Plus</span><ArrowIcon /></Link>
            </article>
          </div>
          <p className="soft" style={{ marginTop: '28px', maxWidth: '70ch', fontSize: '16px' }}>Members can become eligible for employment and placement opportunities with MFSC employer partners based on qualifications, readiness, availability and employer needs.</p>
        </div>
      </section>

      <section className="navy-2 s-md" aria-labelledby="coach-h">
        <div className="wrap" style={{ display: 'flex', flexWrap: 'wrap', gap: '24px 48px', alignItems: 'center', justifyContent: 'space-between' }}>
          <div className="stack" style={{ flex: '1 1 460px' }}>
            <h2 className="h2" id="coach-h">Mastered the game? Coach the players.</h2>
            <p className="lede soft">Become an MFSC Member Success Coach and earn while helping others grow.</p>
          </div>
          <Link className="btn btn--light btn--lg" to="/about#join"><span>See the coach role</span><ArrowIcon /></Link>
        </div>
      </section>

      <section className="cta-band" aria-labelledby="cta-h">
        <div className="wrap">
          <div className="copy stack">
            <h2 className="h2" id="cta-h">Not sure which membership fits?</h2>
            <p className="lede">Tell us where you are and what you want next. We'll point you to the right starting place.</p><p style={{ marginTop: '14px' }}><Link className="link" to="/assessment">Run a business? Take the 3-minute assessment.</Link></p>
          </div>
          <div className="btns"><Link className="btn btn--primary btn--lg" to="/about?topic=Individual%20membership&amp;msg=I%20have%20a%20question%20about%20membership.#contact"><span>Talk to MFSC</span><ArrowIcon /></Link></div>
        </div>
      </section>
      <StickyCta to="/about?topic=Individual%20membership&msg=I%20have%20a%20question%20about%20membership.#contact" label="Ask About Membership" />
    </>
  );
}
