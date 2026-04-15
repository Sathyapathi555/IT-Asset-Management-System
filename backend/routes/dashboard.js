import express from 'express';
import { filterAssets } from '../controllers/dashboardController.js';
const router = express.Router();

router.get('/assets', filterAssets);

export default router;
