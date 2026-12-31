import express from 'express';
import {
  applyForJob,
  getMyApplications,
  getRecruiterApplications,
  updateApplicationStatus,
} from '../controllers/applicationController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, authorize('student'), applyForJob);
router.get('/mine', protect, authorize('student'), getMyApplications);
router.get('/recruiter', protect, authorize('recruiter'), getRecruiterApplications);
router.patch('/:id/status', protect, authorize('recruiter'), updateApplicationStatus);

export default router;
