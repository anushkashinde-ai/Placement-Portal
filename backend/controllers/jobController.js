const Job = require('../models/Job');
const User = require('../models/User');

// @desc    Get recommended jobs for student
// @route   GET /api/jobs/recommendations
// @access  Private (Student)
exports.getRecommendations = async (req, res, next) => {
    try {
        const user = await User.findById(req.user._id);
        if (!user || user.role !== 'student') {
            return res.status(400).json({ success: false, message: 'Only students can get recommendations' });
        }

        const userSkills = user.profile.skills || [];
        
        // Find jobs that match at least one user skill
        const jobs = await Job.find({
            skillsRequired: { $in: userSkills }
        }).limit(5);

        res.status(200).json({ success: true, data: jobs });
    } catch (error) {
        next(error);
    }
};

// @desc    Get all jobs
// @route   GET /api/jobs
// @access  Public
exports.getJobs = async (req, res, next) => {
    try {
        const { search, location, jobType, sort, recruiter } = req.query;
        let query = {};

        if (search) {
            query.title = { $regex: search, $options: 'i' };
        }
        if (location) {
            query.location = { $regex: location, $options: 'i' };
        }
        if (jobType) {
            query.jobType = jobType;
        }
        if (recruiter) {
            query.recruiter = recruiter;
        }

        let jobs = Job.find(query);

        // Sorting
        if (sort === 'latest') {
            jobs = jobs.sort('-createdAt');
        } else if (sort === 'oldest') {
            jobs = jobs.sort('createdAt');
        }

        // Pagination
        const page = parseInt(req.query.page, 10) || 1;
        const limit = parseInt(req.query.limit, 10) || 10;
        const skip = (page - 1) * limit;

        const total = await Job.countDocuments(query);
        jobs = await jobs.skip(skip).limit(limit);

        res.status(200).json({
            success: true,
            count: jobs.length,
            total,
            pages: Math.ceil(total / limit),
            data: jobs
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get single job
// @route   GET /api/jobs/:id
// @access  Public
exports.getJob = async (req, res, next) => {
    try {
        const job = await Job.findById(req.params.id).populate('recruiter', 'name company');
        if (!job) {
            return res.status(404).json({ success: false, message: 'Job not found' });
        }
        res.status(200).json({ success: true, data: job });
    } catch (error) {
        next(error);
    }
};

// @desc    Create new job
// @route   POST /api/jobs
// @access  Private (Recruiter)
exports.createJob = async (req, res, next) => {
    try {
        req.body.recruiter = req.user._id;
        const job = await Job.create(req.body);
        res.status(201).json({ success: true, data: job });
    } catch (error) {
        next(error);
    }
};

// @desc    Update job
// @route   PUT /api/jobs/:id
// @access  Private (Recruiter/Admin)
exports.updateJob = async (req, res, next) => {
    try {
        let job = await Job.findById(req.params.id);
        if (!job) {
            return res.status(404).json({ success: false, message: 'Job not found' });
        }

        // Check if user is job recruiter or admin
        if (job.recruiter.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(401).json({ success: false, message: 'Not authorized to update this job' });
        }

        job = await Job.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });

        res.status(200).json({ success: true, data: job });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete job
// @route   DELETE /api/jobs/:id
// @access  Private (Recruiter/Admin)
exports.deleteJob = async (req, res, next) => {
    try {
        const job = await Job.findById(req.params.id);
        if (!job) {
            return res.status(404).json({ success: false, message: 'Job not found' });
        }

        // Check if user is job recruiter or admin
        if (job.recruiter.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(401).json({ success: false, message: 'Not authorized to delete this job' });
        }

        await job.deleteOne();
        res.status(200).json({ success: true, data: {} });
    } catch (error) {
        next(error);
    }
};
