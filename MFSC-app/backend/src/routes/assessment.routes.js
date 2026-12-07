import { Router } from 'express';
import { getQuestions, postScore } from '../controllers/assessment.controller.js';
import { validateBody } from '../middleware/validate.js';
import { validateScoreRequest } from '../validators/assessment.validator.js';

const router = Router();
router.get('/questions', getQuestions);
router.post('/score', validateBody(validateScoreRequest), postScore);

export default router;
