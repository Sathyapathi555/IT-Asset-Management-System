import express from 'express';
import { reportMisuse, getCompromisedAssets } from '../controllers/misuseController.js';
import { authenticate } from '../middleware/auth.js';
const router = express.Router();

router.post('/report', authenticate, reportMisuse);
router.get('/compromised', authenticate, getCompromisedAssets);

export default router;
