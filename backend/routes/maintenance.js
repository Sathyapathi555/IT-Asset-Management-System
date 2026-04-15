import express from 'express';
import { requestMaintenance, updateMaintenance, getMaintenance, clearMaintenance } from '../controllers/maintenanceController.js';
import { authenticate, authorizeRoles } from '../middleware/auth.js';
import upload from '../middleware/upload.js';
const router = express.Router();

router.post('/', authenticate, upload.single('image'), requestMaintenance);
router.put('/:id', authenticate, authorizeRoles('asset_manager', 'admin'), updateMaintenance);
router.patch('/:id/clear', authenticate, clearMaintenance);
router.get('/', authenticate, getMaintenance);

export default router;
