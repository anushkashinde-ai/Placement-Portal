const User = require('../models/User');
const cloudinary = require('../config/cloudinary');

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
exports.updateProfile = async (req, res, next) => {
    try {
        console.log('Update profile request:', req.body);
        const { name, email, bio, skills, education, company } = req.body;
        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        user.name = name || user.name;
        user.email = email || user.email;

        if (user.role === 'student') {
            // Initialize profile if it doesn't exist
            if (!user.profile) user.profile = {};
            
            if (bio !== undefined) user.profile.bio = bio;
            if (skills !== undefined) user.profile.skills = skills;
            if (education !== undefined) user.profile.education = education;
        } else if (user.role === 'recruiter') {
            if (company !== undefined) user.company = company;
        }

        // To avoid password validation error on save when password is not selected
        await user.save({ validateBeforeSave: false });

        res.status(200).json({ success: true, data: user });
    } catch (error) {
        console.error('Update Profile Error:', error);
        next(error);
    }
};

// @desc    Upload Resume
// @route   PUT /api/users/resume
// @access  Private (Student)
exports.uploadResume = async (req, res, next) => {
    try {
        console.log('Upload resume request received');
        console.log('req.file:', req.file);
        console.log('req.user:', req.user._id);

        if (!req.file) {
            return res.status(400).json({ success: false, message: 'Please upload a file' });
        }

        // Check if cloudinary credentials are set
        if (!process.env.CLOUDINARY_CLOUD_NAME || process.env.CLOUDINARY_CLOUD_NAME === 'your_cloud_name') {
            return res.status(500).json({ 
                success: false, 
                message: 'Cloudinary credentials not configured. Please update your .env file.' 
            });
        }

        const user = await User.findById(req.user._id);
        console.log('Found user:', user._id);

        // Initialize profile if it doesn't exist
        if (!user.profile) {
            user.profile = {};
        }

        // Delete old resume from cloudinary if exists
        if (user.profile.resume && user.profile.resume.public_id) {
            try {
                await cloudinary.uploader.destroy(user.profile.resume.public_id, {
                    resource_type: 'raw'
                });
            } catch (destroyError) {
                console.error('Error deleting old resume:', destroyError);
            }
        }

        console.log('Uploading to Cloudinary...');
        const result = await cloudinary.uploader.upload(req.file.path, {
            folder: 'placehub/resumes',
            resource_type: 'raw',
        });
        console.log('Cloudinary upload result:', result);

        user.profile.resume = {
            url: result.secure_url,
            public_id: result.public_id,
        };

        await user.save();
        console.log('User saved with resume');

        res.status(200).json({ success: true, data: user.profile.resume });
    } catch (error) {
        console.error('Resume upload error:', error);
        res.status(500).json({ 
            success: false, 
            message: error.message || 'Cloudinary upload failed. Check your credentials.' 
        });
    }
};

// @desc    Upload Profile Image
// @route   PUT /api/users/profile-image
// @access  Private
exports.uploadProfileImage = async (req, res, next) => {
    try {
        console.log('Upload profile image request received');
        console.log('req.file:', req.file);
        console.log('req.user:', req.user._id);

        if (!req.file) {
            return res.status(400).json({ success: false, message: 'Please upload a file' });
        }

        // Check if cloudinary credentials are set
        if (!process.env.CLOUDINARY_CLOUD_NAME || process.env.CLOUDINARY_CLOUD_NAME === 'your_cloud_name') {
            return res.status(500).json({ 
                success: false, 
                message: 'Cloudinary credentials not configured. Please update your .env file.' 
            });
        }

        const user = await User.findById(req.user._id);
        console.log('Found user:', user._id);

        // Initialize profile if it doesn't exist
        if (!user.profile) {
            user.profile = {};
        }

        // Delete old image from cloudinary if exists
        if (user.profile.profileImage && user.profile.profileImage.public_id) {
            try {
                await cloudinary.uploader.destroy(user.profile.profileImage.public_id);
            } catch (destroyError) {
                console.error('Error deleting old profile image:', destroyError);
            }
        }

        console.log('Uploading profile image to Cloudinary...');
        const result = await cloudinary.uploader.upload(req.file.path, {
            folder: 'placehub/profiles',
        });
        console.log('Cloudinary upload result:', result);

        user.profile.profileImage = {
            url: result.secure_url,
            public_id: result.public_id,
        };

        await user.save();
        console.log('User saved with profile image');

        res.status(200).json({ success: true, data: user.profile.profileImage });
    } catch (error) {
        console.error('Profile image upload error:', error);
        res.status(500).json({ 
            success: false, 
            message: error.message || 'Cloudinary upload failed. Check your credentials.' 
        });
    }
};
