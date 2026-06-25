const User = require('../models/User');
const Job = require('../models/Job');
const Application = require('../models/Application');

// @desc    Get dashboard analytics
// @route   GET /api/admin/dashboard
// @access  Private (Admin)
exports.getDashboardAnalytics = async (req, res, next) => {
    try {
        const totalUsers = await User.countDocuments();
        const totalStudents = await User.countDocuments({ role: 'student' });
        const totalRecruiters = await User.countDocuments({ role: 'recruiter' });
        const totalJobs = await Job.countDocuments();
        const totalApplications = await Application.countDocuments();

        const pendingRecruiters = await User.find({ role: 'recruiter', isApproved: false });

        res.status(200).json({
            success: true,
            analytics: {
                totalUsers,
                totalStudents,
                totalRecruiters,
                totalJobs,
                totalApplications
            },
            pendingRecruiters
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Approve or reject recruiter
// @route   PUT /api/admin/approve-recruiter/:id
// @access  Private (Admin)
exports.approveRecruiter = async (req, res, next) => {
    try {
        const { isApproved } = req.body;
        const user = await User.findById(req.params.id);

        if (!user || user.role !== 'recruiter') {
            return res.status(404).json({ success: false, message: 'Recruiter not found' });
        }

        user.isApproved = isApproved;
        await user.save();

        res.status(200).json({ success: true, message: `Recruiter ${isApproved ? 'approved' : 'rejected'}` });
    } catch (error) {
        next(error);
    }
};

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private (Admin)
exports.getAllUsers = async (req, res, next) => {
    try {
        const users = await User.find();
        res.status(200).json({ success: true, count: users.length, data: users });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete user
// @route   DELETE /api/admin/users/:id
// @access  Private (Admin)
exports.deleteUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        await user.deleteOne();
        res.status(200).json({ success: true, message: 'User deleted' });
    } catch (error) {
        next(error);
    }
};
