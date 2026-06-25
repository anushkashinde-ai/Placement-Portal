const express = require('express');
const { 
    updateProfile, 
    uploadResume, 
    uploadProfileImage 
} = require('../controllers/userController');
const { protect, authorize } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

const router = express.Router();

router.use(protect);

router.put('/profile', updateProfile);
router.put('/resume', authorize('student'), upload.single('resume'), uploadResume);
router.put('/profile-image', upload.single('profileImage'), uploadProfileImage);

module.exports = router;
