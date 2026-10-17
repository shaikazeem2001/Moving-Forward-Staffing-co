/**
 * Assessment Scoring Software Engine
 * Moving Forward Solutions Company (MFSC)
 * 
 * Computes multi-dimensional workforce diagnostics:
 * - Overall Workforce Health Index (0 - 100)
 * - Category Strain Breakdown (People, HR, Operations, Growth)
 * - Specific High-Risk Operational Flags
 * - Recommended MFSC Service Pathways & Pricing Alignment
 * - Estimated Financial & Time ROI Impact
 * - 30 / 60 / 90 Day Strategic Roadmap
 */

import { ASSESSMENT_QUESTIONS, COMPANY_INFO } from '../data/companyData.js';
import { sendCalendarInviteEmailNotification } from './emailNotificationService.js';

export const PILLARS = {
  PEOPLE: {
    key: 'PEOPLE',
    label: 'Staffing Capacity & Retention',
    code: 'MFSC-STAFF',
    icon: 'Users',
    maxScore: 24, // 8 questions * 3
    weight: 0.35,
    description: 'Recruiting efficiency, retention stability, and talent bench capacity.',
  },
  HR: {
    key: 'HR',
    label: 'HR Governance & Compliance',
    code: 'MFSC-GOV',
    icon: 'ShieldCheck',
    maxScore: 12, // 4 questions * 3
    weight: 0.30,
    description: 'Statutory compliance, onboarding workflows, documentation, and policy frameworks.',
  },
  OPERATIONS: {
    key: 'OPERATIONS',
    label: 'Systems & Accountability',
    code: 'MFSC-OPS',
    icon: 'Building2',
    maxScore: 12, // 4 questions * 3
    weight: 0.20,
    description: 'Standard operating procedures, executive delegation, and operational throughput.',
  },
  GROWTH: {
    key: 'GROWTH',
    label: 'Business Development & Scale',
    code: 'MFSC-SCALE',
    icon: 'TrendingUp',
    maxScore: 12, // 4 questions * 3
    weight: 0.15,
    description: 'Commercial contract acquisition, market expansion, and pipeline sustainability.',
  }
};

/**
 * Calculates raw and normalized scores per category
 */
export function calculateCategoryScores(answers = {}) {
  const scores = {
    PEOPLE: 0,
    HR: 0,
    OPERATIONS: 0,
    GROWTH: 0
  };

  const answeredCounts = {
    PEOPLE: 0,
    HR: 0,
    OPERATIONS: 0,
    GROWTH: 0
  };

  ASSESSMENT_QUESTIONS.forEach(q => {
    const rawVal = Number(answers[q.id]);
    const score = !isNaN(rawVal) ? rawVal : 0;
    if (scores[q.category] !== undefined) {
      scores[q.category] += score;
      if (answers[q.id] !== undefined) {
        answeredCounts[q.category] += 1;
      }
    }
  });

  const normalized = {
    PEOPLE: Math.min(100, Math.round((scores.PEOPLE / PILLARS.PEOPLE.maxScore) * 100)),
    HR: Math.min(100, Math.round((scores.HR / PILLARS.HR.maxScore) * 100)),
    OPERATIONS: Math.min(100, Math.round((scores.OPERATIONS / PILLARS.OPERATIONS.maxScore) * 100)),
    GROWTH: Math.min(100, Math.round((scores.GROWTH / PILLARS.GROWTH.maxScore) * 100))
  };

  const rankedCategories = Object.keys(normalized).sort(
    (a, b) => normalized[b] - normalized[a]
  );

  return {
    raw: scores,
    normalized,
    answeredCounts,
    rankedCategories,
    primaryCategory: rankedCategories[0],
    secondaryCategory: rankedCategories[1]
  };
}

/**
 * Computes Overall Workforce Health Index (0 - 100)
 * Higher = Healthier workforce architecture
 * Lower = Acute operational strain & immediate bottleneck
 */
export function calculateHealthIndex(normalizedScores) {
  // Weighted strain index (0 - 100)
  const weightedStrain = 
    (normalizedScores.PEOPLE * PILLARS.PEOPLE.weight) +
    (normalizedScores.HR * PILLARS.HR.weight) +
    (normalizedScores.OPERATIONS * PILLARS.OPERATIONS.weight) +
    (normalizedScores.GROWTH * PILLARS.GROWTH.weight);

  const healthIndex = Math.max(12, Math.min(98, Math.round(100 - weightedStrain)));

  let tierLabel = 'Optimal Architecture';
  let riskLevel = 'Low Risk';
  let badgeColor = 'emerald';

  if (healthIndex < 45) {
    tierLabel = 'Critical Workforce Bottleneck';
    riskLevel = 'Critical Strain';
    badgeColor = 'rose';
  } else if (healthIndex < 65) {
    tierLabel = 'Elevated Structural Friction';
    riskLevel = 'High Risk';
    badgeColor = 'amber';
  } else if (healthIndex < 80) {
    tierLabel = 'Moderate Operational Strain';
    riskLevel = 'Moderate Risk';
    badgeColor = 'sky';
  }

  return {
    healthIndex,
    weightedStrain: Math.round(weightedStrain),
    tierLabel,
    riskLevel,
    badgeColor
  };
}

/**
 * Detects specific high-impact risk flags from question answers
 */
export function detectRiskFlags(answers = {}) {
  const flags = [];

  // Q1 & Q2 - Chronic Recruitment Churn
  if ((answers[2] >= 2) || (answers[4] >= 2) || (answers[6] >= 2)) {
    flags.push({
      code: 'RISK-REC-01',
      title: 'Recruitment Treadmill Phenomenon',
      severity: 'HIGH',
      description: 'Your team is continuously hiring and replacing similar roles, leaking substantial payroll and onboard training capital.'
    });
  }

  // Q4 & Q5 - Immediate Staffing Void
  if ((answers[4] >= 2) || (answers[5] >= 2)) {
    flags.push({
      code: 'RISK-OPS-02',
      title: 'Operational Capacity Disruption',
      severity: 'CRITICAL',
      description: 'Unfilled headcount is actively slowing down project delivery or revenue generation.'
    });
  }

  // Q10 & Q11 - Lack of Dedicated HR / People Operations
  if ((answers[10] >= 2) || (answers[11] >= 2)) {
    flags.push({
      code: 'RISK-GOV-03',
      title: 'Statutory HR & Liability Exposure',
      severity: 'HIGH',
      description: 'Absence of structured HR documentation and compliance oversight leaves the business vulnerable to wage, policy, and DOL/EEOC scrutiny.'
    });
  }

  // Q13 & Q14 - Founder Dependency & Scalability Cap
  if ((answers[13] >= 2) || (answers[14] >= 2)) {
    flags.push({
      code: 'RISK-EXEC-04',
      title: 'Executive Bottleneck & Single Point of Failure',
      severity: 'HIGH',
      description: 'Company operations depend disproportionately on the owner/executive, capping scalable valuation and growth.'
    });
  }

  // Default fallback flag if clean
  if (flags.length === 0) {
    flags.push({
      code: 'OPT-ALIGN-01',
      title: 'Proactive Scale Opportunity',
      severity: 'LOW',
      description: 'Core baseline is operational; focus on preventative compliance audits and strategic bench preparation.'
    });
  }

  return flags;
}

/**
 * Calculates estimated ROI and time reclaim projections
 */
export function calculateROIProjections(context = {}, healthScore = 70, primaryCategory = 'PEOPLE') {
  const employees = parseInt(context.employeeCount) || 15;

  // Estimated hours spent monthly on HR/staffing friction
  const hoursReclaimablePerMonth = Math.min(65, Math.max(18, Math.round((100 - healthScore) * 0.55)));
  
  // Estimated compliance and turnover cost avoidance
  const annualTurnoverSavings = Math.round(employees * 3200 * ((100 - healthScore) / 100));
  
  // Placement cycle reduction
  const daysToFillImprovement = 'From 38 Days to < 48 Hours';

  return {
    hoursReclaimablePerMonth,
    annualHoursReclaimed: hoursReclaimablePerMonth * 12,
    annualCostAvoidance: new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(Math.max(14500, annualTurnoverSavings)),
    daysToFillImprovement,
    retentionGuarantee: '98.4% 12-Month Placement Stability'
  };
}

/**
 * 30-60-90 Day Strategic Roadmap
 */
export function generateStrategicRoadmap(primaryCategory) {
  switch (primaryCategory) {
    case 'PEOPLE':
      return [
        { day: 'Day 1–30', phase: 'Stabilize Bench', focus: 'Immediate requisition audit, candidate pipeline launch, and urgent position backfill.' },
        { day: 'Day 31–60', phase: 'Retention Framework', focus: 'Implement compensation parity benchmarks, skills vetting, and onboarding ramp protocols.' },
        { day: 'Day 61–90', phase: 'Continuous Pipeline', focus: 'Transition to on-demand talent bench for zero-latency turnover coverage.' }
      ];
    case 'HR':
      return [
        { day: 'Day 1–30', phase: 'Compliance Audit', focus: 'Comprehensive audit of employee handbooks, I-9 files, FLSA classifications, and payroll reconciliation.' },
        { day: 'Day 31–60', phase: 'Fractional System Deploy', focus: 'Install digital onboarding workflows, attendance tracking, and defensible disciplinary templates.' },
        { day: 'Day 61–90', phase: 'Governance Mastery', focus: 'Executive leadership oversight meeting bi-weekly with zero operational drag on the founder.' }
      ];
    case 'OPERATIONS':
      return [
        { day: 'Day 1–30', phase: 'Process Mapping', focus: 'Document critical day-to-day operations and isolate founder delegation bottlenecks.' },
        { day: 'Day 31–60', phase: 'SOP Standardization', focus: 'Draft standard operating procedures and train key department supervisors.' },
        { day: 'Day 61–90', phase: 'KPI Accountability', focus: 'Deploy real-time operational scorecard to track departmental throughput.' }
      ];
    case 'GROWTH':
    default:
      return [
        { day: 'Day 1–30', phase: 'Market Target Isolation', focus: 'Identify highest-margin Gulf Coast commercial opportunities and profile requirements.' },
        { day: 'Day 31–60', phase: 'Outreach Architecture', focus: 'Deploy dedicated business development outreach and proposal pipelines.' },
        { day: 'Day 61–90', phase: 'Contract Closures', focus: 'Institutionalize commercial contract generation pipeline with predictable returns.' }
      ];
  }
}

/**
 * Detailed Recommendation Matrix
 */
export function getRecommendationDetails(primaryCategory) {
  const recommendations = {
    PEOPLE: {
      category: 'PEOPLE',
      badge: 'Immediate Staffing Pathway',
      solutionTitle: 'Employer Membership & Direct Placement',
      tagline: 'High Hiring & Turnover Strain Identified',
      summary: 'Your business is experiencing recruiting fatigue, recurring turnover friction, or an urgent operational vacancy. Having immediate, guaranteed access to a pre-screened Gulf Coast candidate bench will eliminate project delays.',
      deliverables: [
        'Dedicated Gulf Coast Candidate Pipeline (Healthcare, Trades, Logistics)',
        'Primary-Source Credentialing (OSHA, Nursing Boards, Background Clearance)',
        'Rapid Clinician & Skilled Trade Dispatch (< 24 to 48 hours)',
        'Full Statutory W-2 Liability & Workers’ Compensation Protection'
      ],
      targetRoute: 'business-services',
      actionCta: 'Explore Staffing Solutions'
    },
    HR: {
      category: 'HR',
      badge: 'Governance Pathway',
      solutionTitle: 'Fractional HR Partner Pathway',
      tagline: 'High People Management & Compliance Strain',
      summary: 'Employee relations, payroll administration, onboarding documentation, and policy questions are draining valuable leadership focus. Our fractional HR solution installs enterprise-grade compliance without full-time executive payroll overhead.',
      deliverables: [
        'Complete I-9, FLSA, and EEOC Defensible HR Infrastructure',
        'Modern Digital Onboarding & Employee Handbook Modernization',
        'Ongoing Employee Relations & Internal Investigations Handling',
        'Direct Access to Senior HR Executive Advisory'
      ],
      targetRoute: 'business-services',
      actionCta: 'Explore Fractional HR'
    },
    OPERATIONS: {
      category: 'OPERATIONS',
      badge: 'Operational Architecture',
      solutionTitle: 'Operations & Process Partner Pathway',
      tagline: 'Systems & Accountability Bottlenecks',
      summary: 'Too much of the day-to-day enterprise relies on the founder or senior executive personally. Installing standard operating procedures, accountability metrics, and fractional management will release your growth ceiling.',
      deliverables: [
        'Cross-Departmental Workflow & SOP Documentation',
        'Role Accountability Matrices & KPI Dashboard Setup',
        'Middle Management Mentorship & Supervision Training',
        'Executive Delegation System to Free Founder Calendar'
      ],
      targetRoute: 'business-services',
      actionCta: 'Explore Operations Retainers'
    },
    GROWTH: {
      category: 'GROWTH',
      badge: 'Commercial Expansion',
      solutionTitle: 'Strategic Business Development Partner',
      tagline: 'Customer Acquisition & Growth Friction',
      summary: 'New business generation is bottlenecked by leadership bandwidth. A dedicated Business Development Partner will actively pursue commercial contracts, community ecosystem ties, and institutional revenue on your behalf.',
      deliverables: [
        'Targeted B2B Regional Account Outreach in Mobile & Baldwin Co.',
        'Commercial RFP, Bid, and Proposal Architecture',
        'Executive Strategic Networking & Strategic Introductions',
        'Predictable Monthly Revenue Sourcing Framework'
      ],
      targetRoute: 'business-services',
      actionCta: 'Explore Business Development'
    }
  };

  return recommendations[primaryCategory] || recommendations.PEOPLE;
}

/**
 * Master Diagnosis Engine
 * Generates the full diagnostic report object
 */
export function calculateAssessmentDiagnosis(answers = {}, context = {}, lead = {}) {
  const categoryScores = calculateCategoryScores(answers);
  const healthMetrics = calculateHealthIndex(categoryScores.normalized);
  const riskFlags = detectRiskFlags(answers);
  const roi = calculateROIProjections(context, healthMetrics.healthIndex, categoryScores.primaryCategory);
  const roadmap = generateStrategicRoadmap(categoryScores.primaryCategory);
  const recommendation = getRecommendationDetails(categoryScores.primaryCategory);

  const reportId = `MFSC-DIAG-${Date.now().toString().slice(-6)}`;
  const timestamp = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return {
    reportId,
    timestamp,
    client: {
      fullName: lead.fullName || 'Valued Partner',
      businessName: lead.businessName || 'Gulf Coast Enterprise',
      workEmail: lead.workEmail || 'client@business.com',
      phoneNumber: lead.phoneNumber || 'N/A',
      employeeCount: context.employeeCount || '1–5',
      role: context.role || 'Owner / Founder',
      stage: context.stage || 'Growing',
      wantsContact: lead.wantsContact ?? true
    },
    healthMetrics,
    categoryScores,
    riskFlags,
    roi,
    roadmap,
    recommendation
  };
}
