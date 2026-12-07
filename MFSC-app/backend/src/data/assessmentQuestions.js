// Assessment questions. Part 1 is context only (not scored); the rest are scored 0-3.
const SCALE = ['Not at all', 'Sometimes', 'Often', 'Definitely'];
const q = (id, text) => ({ id, text, opts: SCALE, scored: true });

export const SECTIONS = [
  { part: 'PART 1 · TELL US ABOUT YOUR BUSINESS', title: 'A little context first.', intro: 'These help us understand your business. They don\u2019t affect your score.', items: [
    { id: 'c1', text: 'How many employees do you currently have?', opts: ['0', '1\u20135', '6\u201310', '11\u201325', '26\u201350', '51+'] },
    { id: 'c2', text: 'Which best describes your role?', opts: ['Owner / Founder', 'Executive', 'Manager', 'HR', 'Other'] },
    { id: 'c3', text: 'What stage best describes your business?', opts: ['Starting', 'Growing', 'Established', 'Restructuring', 'Scaling'] }
  ]},
  { part: 'PART 2 · PEOPLE', title: 'Hiring & workforce needs', intro: 'How true is each statement for your business?', items: [
    q('p1', 'Do you currently have one or more specific positions you need help filling?'),
    q('p2', 'Do you find yourself hiring for the same or similar positions repeatedly throughout the year?'),
    q('p3', 'Are you frequently replacing employees who leave, resign, or don\u2019t work out?'),
    q('p4', 'Does employee turnover create ongoing gaps in your staffing or disrupt your business operations?'),
    q('p5', 'Do you expect to hire multiple employees over the next 3\u20136 months because of turnover, growth, seasonal demand, or increased workload?'),
    q('p6', 'Does it feel like your business is almost always recruiting, interviewing, onboarding, or replacing someone?'),
    q('p7', 'Would having ongoing access to a pipeline of screened candidates make it easier to keep your business properly staffed?'),
    q('p8', 'Is your hiring need primarily for one specific position rather than an ongoing need for employees?')
  ]},
  { part: 'PART 2 · HR', title: 'People management needs', intro: 'How true is each statement for your business?', items: [
    q('h1', 'Are employee issues taking more of your time than they should?'),
    q('h2', 'Do you need help with onboarding, payroll administration, attendance, PTO, employee records, investigations, or employee relations?'),
    q('h3', 'Does your business lack a dedicated HR professional or department?'),
    q('h4', 'Do you sometimes feel unsure about how employee situations should be documented, communicated, or managed?')
  ]},
  { part: 'PART 2 · OPERATIONS', title: 'Systems & accountability needs', intro: 'How true is each statement for your business?', items: [
    q('o1', 'Does too much of the business depend on you personally to keep things moving?'),
    q('o2', 'Are your processes, responsibilities, or workflows unclear or inconsistent?'),
    q('o3', 'Do things sometimes fall through the cracks because there isn\u2019t enough accountability?'),
    q('o4', 'Do you need better systems, processes, KPIs, or operational oversight?')
  ]},
  { part: 'PART 2 · GROWTH', title: 'Business development needs', intro: 'How true is each statement for your business?', items: [
    q('g1', 'Are you struggling to consistently generate new business opportunities?'),
    q('g2', 'Do you need more customers, clients, contracts, partnerships, or referral relationships?'),
    q('g3', 'Does business development depend primarily on the owner?'),
    q('g4', 'Would your business benefit from someone actively developing relationships and pursuing growth opportunities on your behalf?')
  ]}
];
