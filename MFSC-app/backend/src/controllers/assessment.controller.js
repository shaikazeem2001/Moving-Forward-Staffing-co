import { SECTIONS } from '../data/assessmentQuestions.js';
import { scoreAssessment } from '../services/assessment.service.js';

export const getQuestions = (_req, res) => {
  res.json({ sections: SECTIONS });
};

export const postScore = (req, res) => {
  res.json(scoreAssessment(req.body.answers));
};
