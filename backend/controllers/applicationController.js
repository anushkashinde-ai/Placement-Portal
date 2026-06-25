const Application = require('../models/Application');
const Job = require('../models/Job');
const Notification = require('../models/Notification');

// @desc    Apply for a job
// @route   POST /api/applications/:jobId
// @access  Private (Student)
exports.applyForJob = async (req, res, next) => {
    try {
        const jobId = req.params.jobId;
        const studentId = req.user._id;
        const { coverLetter } = req.body;

        console.log(`Student ${studentId} applying for job ${jobId}`);

        // Check if job exists
        const job = await Job.findById(jobId);
        if (!job) {
            return res.status(404).json({ success: false, message: 'Job not found' });
        }

        // Check if already applied
        const alreadyApplied = await Application.findOne({ job: jobId, student: studentId });
        if (alreadyApplied) {
            return res.status(400).json({ success: false, message: 'You have already applied for this job' });
        }

        // Check if user has profile and resume
        if (!req.user.profile || !req.user.profile.resume) {
            return res.status(400).json({ success: false, message: 'Please upload your resume in your profile before applying' });
        }

        const application = await Application.create({
            job: jobId,
            student: studentId,
            resume: req.user.profile.resume,
            coverLetter: coverLetter || null
        });

        console.log('Application created:', application._id);

        // Notify Recruiter
        const notification = await Notification.create({
            recipient: job.recruiter,
            sender: studentId,
            message: `New application for ${job.title}`,
            type: 'system'
        });

        // Emit socket event
        const io = req.app.get('socketio');
        io.to(job.recruiter.toString()).emit('notification', notification);

        res.status(201).json({ success: true, data: application });
    } catch (error) {
        next(error);
    }
};

// @desc    Get all applications for a student
// @route   GET /api/applications/student
// @access  Private (Student)
exports.getStudentApplications = async (req, res, next) => {
    try {
        console.log(`Fetching applications for student: ${req.user._id}`);
        const applications = await Application.find({ student: req.user._id })
            .populate({
                path: 'job',
                select: 'title companyName salary location'
            });

        console.log(`Found ${applications.length} applications`);
        res.status(200).json({ success: true, count: applications.length, data: applications });
    } catch (error) {
        next(error);
    }
};

// @desc    Get all applicants for a job
// @route   GET /api/applications/job/:jobId
// @access  Private (Recruiter)
exports.getJobApplicants = async (req, res, next) => {
    try {
        const job = await Job.findById(req.params.jobId);
        if (!job) {
            return res.status(404).json({ success: false, message: 'Job not found' });
        }

        if (job.recruiter.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(401).json({ success: false, message: 'Not authorized' });
        }

        const applications = await Application.find({ job: req.params.jobId })
            .populate('student', 'name email profile');

        res.status(200).json({ success: true, count: applications.length, data: applications });
    } catch (error) {
        next(error);
    }
};

// @desc    Update application status
// @route   PUT /api/applications/:id/status
// @access  Private (Recruiter)
exports.updateApplicationStatus = async (req, res, next) => {
    try {
        const { status, interviewDate, interviewLink } = req.body;
        let application = await Application.findById(req.params.id).populate('job');

        if (!application) {
            return res.status(404).json({ success: false, message: 'Application not found' });
        }

        // Check if user is the recruiter for this job
        if (application.job.recruiter.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(401).json({ success: false, message: 'Not authorized' });
        }

        application.status = status || application.status;
        if (interviewDate) application.interviewDate = interviewDate;
        if (interviewLink) application.interviewLink = interviewLink;

        await application.save();

        // Notify Student
        const notification = await Notification.create({
            recipient: application.student,
            sender: req.user._id,
            message: `Your application status for ${application.job.title} has been updated to ${application.status}`,
            type: 'application_status'
        });

        // Emit socket event
        const io = req.app.get('socketio');
        io.to(application.student.toString()).emit('notification', notification);

        res.status(200).json({ success: true, data: application });
    } catch (error) {
        next(error);
    }
};
