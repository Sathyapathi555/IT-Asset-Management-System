import express from 'express';
import { createAsset, getAssets } from '../controllers/assetController.js';
import { authenticate } from '../middleware/auth.js';
const router = express.Router();

router.post('/', authenticate, createAsset);
router.get('/', getAssets);

export default router;
