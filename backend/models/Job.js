const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please add a job title'],
        trim: true,
    },
    companyName: {
        type: String,
        required: [true, 'Please add a company name'],
    },
    recruiter: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true,
    },
    description: {
        type: String,
        required: [true, 'Please add a description'],
    },
    salary: {
        type: String,
        required: [true, 'Please add salary information'],
    },
    location: {
        type: String,
        required: [true, 'Please add a location'],
    },
    skillsRequired: {
        type: [String],
        required: [true, 'Please add required skills'],
    },
    jobType: {
        type: String,
        enum: ['Full-time', 'Part-time', 'Internship', 'Contract'],
        default: 'Full-time',
    },
    experienceLevel: {
        type: String,
        enum: ['Entry Level', 'Mid Level', 'Senior Level'],
        default: 'Entry Level',
    },
    deadline: {
        type: Date,
        required: [true, 'Please add an application deadline'],
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Job', jobSchema);
