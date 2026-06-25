const express = require('express');
const { 
    getDashboardAnalytics, 
    approveRecruiter, 
    getAllUsers, 
    deleteUser 
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

// All admin routes are protected and restricted to admin role
router.use(protect);
router.use(authorize('admin'));

router.get('/dashboard', getDashboardAnalytics);
router.put('/approve-recruiter/:id', approveRecruiter);
router.get('/users', getAllUsers);
router.delete('/users/:id', deleteUser);

module.exports = router;
