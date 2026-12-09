// Three questions. Each option maps to one MFSC solution (see SOLUTIONS in scoring.js).
const opt = (text, solution) => ({ text, solution });

export const QUESTIONS = [
  {
    id: 'q1',
    text: 'What’s your biggest challenge right now?',
    opts: [
      opt('I need help filling a specific position in my business.', 'direct'),
      opt('We hire frequently, experience turnover, or need an ongoing pipeline of qualified candidates.', 'membership'),
      opt('I need help managing business operations, improving systems and accountability, or overseeing a new project or business initiative.', 'operations'),
      opt('We need more customers, contracts, partnerships, referrals, or consistent business-development activity.', 'bizdev'),
    ],
  },
  {
    id: 'q2',
    text: 'Which statement sounds most like your business?',
    opts: [
      opt('“Hiring isn’t an ongoing problem. I just need the right person for a specific role.”', 'direct'),
      opt('“It feels like we’re always hiring, replacing someone, or preparing for our next staffing need.”', 'membership'),
      opt('“I need someone who can manage business operations or take ownership of a project from planning through execution without me having to hire a full-time manager.”', 'operations'),
      opt('“We have something valuable to offer, but we need someone consistently building relationships and creating new business opportunities.”', 'bizdev'),
    ],
  },
  {
    id: 'q3',
    text: 'If MFSC could take ONE responsibility off your plate, which would make the biggest difference?',
    opts: [
      opt('Finding the right person for a current opening.', 'direct'),
      opt('Maintaining access to qualified candidates for recurring hiring needs.', 'membership'),
      opt('Managing business operations or taking the lead on a project, expansion, or new business initiative.', 'operations'),
      opt('Developing relationships and generating new business opportunities.', 'bizdev'),
    ],
  },
];
