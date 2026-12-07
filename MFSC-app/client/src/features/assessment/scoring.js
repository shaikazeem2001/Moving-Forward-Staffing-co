import { SECTIONS } from './questions.js';
import { GHL } from '../../config/site.js';

const GATE_FORM_URL = `${GHL.host}/widget/form/${GHL.assessmentGateFormId}`;
const CONSULT = '/about#contact';
export const LEVELS = ['Strong', 'Moderate Priority', 'High Priority'];

const avg = (answers, ids) => ids.reduce((t, id) => t + (answers[id] || 0), 0) / (ids.length * 3);
const pct = (x) => String(Math.round(x * 100));

function diagnose(answers) {
  const direct = avg(answers, ['p1', 'p8']);
  const recurring = avg(answers, ['p2', 'p3', 'p4', 'p5', 'p6', 'p7']);
  const areas = [
    { key: 'PEOPLE', name: 'People', score: Math.max(direct, recurring), service: recurring >= direct ? 'Employer Membership' : 'Direct Placement' },
    { key: 'HR', name: 'HR', score: avg(answers, ['h1', 'h2', 'h3', 'h4']), service: 'HR Partner' },
    { key: 'OPERATIONS', name: 'Operations', score: avg(answers, ['o1', 'o2', 'o3', 'o4']), service: 'Operations Partner Pathway' },
    { key: 'GROWTH', name: 'Growth', score: avg(answers, ['g1', 'g2', 'g3', 'g4']), service: 'Business Solutions Consultation' }
  ];
  areas.forEach((a) => { a.tier = a.score >= 0.6 ? 2 : a.score >= 0.34 ? 1 : 0; });
  return { areas: areas, direct: direct, recurring: recurring };
}

function single(a) {
  if (a.key === 'PEOPLE' && a.service === 'Employer Membership') return { kicker: 'YOUR BIGGEST CHALLENGE IS PEOPLE', headline: 'Your business has an ongoing workforce need.', body: 'Your responses suggest that hiring isn\u2019t an occasional event for your business. Frequent hiring, turnover, growth, or recurring staffing needs may be keeping you in a constant cycle of recruiting and replacing employees.', service: 'MFSC Employer Membership', note: 'Instead of starting your hiring process from zero every time you need someone, MFSC helps keep your talent pipeline working.', cta: 'Explore Employer Membership', href: '/business#people' };
  if (a.key === 'PEOPLE') return { kicker: 'YOUR BIGGEST CHALLENGE IS PEOPLE', headline: 'Your business has a specific hiring need.', body: 'You don\u2019t necessarily need an ongoing recruiting solution. You need help finding the right person for a specific position.', service: 'MFSC Direct Placement', note: 'MFSC sources, screens and matches the right candidate for your opening, with onboarding support and a 30-day placement assurance.', cta: 'Get Started with Direct Placement', href: '/business#people' };
  if (a.key === 'HR') return { kicker: 'YOUR BIGGEST CHALLENGE IS HR', headline: 'You need help managing your people.', body: 'Your responses suggest that HR responsibilities and employee-related matters may be consuming time and attention you could spend leading and growing your business.', service: 'MFSC HR Partner', note: 'Fractional HR support for businesses that need help managing their people.', cta: 'Get Started with HR Partner', href: 'business.html#capacity' };
  if (a.key === 'OPERATIONS') return { kicker: 'YOUR BIGGEST CHALLENGE IS OPERATIONS', headline: 'You need better systems and accountability.', body: 'Your responses suggest that systems, processes, accountability, or day-to-day operational demands may be limiting your ability to lead and grow effectively.', service: 'MFSC Operations Partner Pathway', note: 'Fractional operations support for the systems and day-to-day operations behind your business. MFSC begins by assessing your business before taking on ongoing operational management.', cta: 'Get Started with My Operations Assessment', href: 'business.html#capacity' };
  return { kicker: 'YOUR BIGGEST CHALLENGE IS GROWTH', headline: 'You need more customers and opportunities.', body: 'Your responses suggest your business could benefit from more consistent relationship building and business-development activity.', service: 'MFSC Business Solutions Consultation', note: 'Let\u2019s talk through where your growth is getting stuck and map out the right next step for your business.', cta: 'Schedule My Business Solutions Consultation', href: CONSULT };
}

function result(answers) {
  const d = diagnose(answers);
  const ranked = d.areas.slice().sort(function (x, y) { return y.score - x.score; });
  const highs = ranked.filter(function (a) { return a.tier === 2; });
  let res;
  if (highs.length === 1) {
    res = single(highs[0]); res.ranked = [];
  } else if (highs.length > 1) {
    res = { kicker: 'MULTIPLE PRIORITIES', headline: 'Your business may not have one problem.', body: 'Your solutions shouldn\u2019t have to come from five different places. MFSC can help you determine which issue should be addressed first and build the right combination of solutions around your business.',
      ranked: ranked.filter(function (a) { return a.tier > 0; }).map(function (a, i) { return { label: '#' + (i + 1) + ' Priority: ' + a.key, service: a.service }; }),
      cta: 'Schedule My Business Solutions Consultation', href: CONSULT };
  } else {
    res = { kicker: 'NEEDS FURTHER DIAGNOSIS', headline: 'Your business needs a closer look.', body: 'Your responses don\u2019t point to one dominant challenge, but they do indicate opportunities to strengthen your business. Schedule an MFSC Business Solutions Consultation and we\u2019ll help identify what\u2019s keeping your business from moving forward.', ranked: [], cta: 'Schedule My Business Solutions Consultation', href: CONSULT };
  }
  return { res: res, d: d };
}

// Query parameters sent to the GoHighLevel "results gate" form. In GHL, each hidden field's
// "Query Key" must match a name below. Short values only: URLs have a length limit.
function gateUrl(answers, d, res) {
  const context = SECTIONS[0].items;
  const p = new URLSearchParams();
  p.set('people_score', pct(d.areas[0].score));
  p.set('hr_score', pct(d.areas[1].score));
  p.set('operations_score', pct(d.areas[2].score));
  p.set('growth_score', pct(d.areas[3].score));
  p.set('diagnosis_summary', d.areas.map((a) => `${a.name}: ${LEVELS[a.tier]} (${pct(a.score)}%)`).join(' | '));
  p.set(
    'recommended_solution',
    res.service || res.ranked.map((x) => `${x.label} = ${x.service}`).join(' | ') || res.headline
  );
  p.set('business_size', context[0].opts[answers.c1] || '');
  p.set('contact_role', context[1].opts[answers.c2] || '');
  p.set('business_stage', context[2].opts[answers.c3] || '');
  return `${GATE_FORM_URL}?${p.toString()}`;
}

export function scoreAssessment(answers) {
  const { res, d } = result(answers);
  return {
    areas: d.areas.map(({ key, name, score, tier }) => ({ key, name, score, tier, level: LEVELS[tier] })),
    result: res,
    gateUrl: gateUrl(answers, d, res),
  };
}
