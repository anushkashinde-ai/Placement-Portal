const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
    recipient: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true,
    },
    sender: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
    },
    message: {
        type: String,
        required: true,
    },
    type: {
        type: String,
        enum: ['application_status', 'new_job', 'interview_scheduled', 'system'],
        default: 'system',
    },
    isRead: {
        type: Boolean,
        default: false,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Notification', notificationSchema);
