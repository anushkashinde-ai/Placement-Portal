const express = require('express');
const { 
    applyForJob, 
    getStudentApplications, 
    getJobApplicants, 
    updateApplicationStatus 
} = require('../controllers/applicationController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/:jobId', protect, authorize('student'), applyForJob);
router.get('/student', protect, authorize('student'), getStudentApplications);
router.get('/job/:jobId', protect, authorize('recruiter', 'admin'), getJobApplicants);
router.put('/:id/status', protect, authorize('recruiter', 'admin'), updateApplicationStatus);

module.exports = router;
