import React, { useState, useEffect } from 'react';
import { getStudentApplications } from '../services/applicationService';
import { Briefcase, Calendar, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { toast } from 'react-hot-toast';

const Applications = () => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchApplications = async () => {
            try {
                const data = await getStudentApplications();
                setApplications(data.data);
            } catch (error) {
                toast.error('Failed to fetch applications');
            } finally {
                setLoading(false);
            }
        };
        fetchApplications();
    }, []);

    const getStatusStyle = (status) => {
        switch (status) {
            case 'Selected':
                return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
            case 'Rejected':
                return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
            case 'Shortlisted':
                return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
            default:
                return 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Selected':
                return <CheckCircle className="h-4 w-4 mr-1" />;
            case 'Rejected':
                return <XCircle className="h-4 w-4 mr-1" />;
            case 'Shortlisted':
                return <AlertCircle className="h-4 w-4 mr-1" />;
            default:
                return <Clock className="h-4 w-4 mr-1" />;
        }
    };

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">My Applications</h1>

            {loading ? (
                <div className="flex justify-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
                </div>
            ) : applications.length > 0 ? (
                <div className="grid gap-6">
                    {applications.map((app) => (
                        <div
                            key={app._id}
                            className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700"
                        >
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                <div className="space-y-2">
                                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                                        {app.job?.title || 'Job Title Not Available'}
                                    </h3>
                                    <div className="flex items-center text-gray-600 dark:text-gray-400">
                                        <Briefcase className="h-4 w-4 mr-2" />
                                        <span>{app.job?.companyName || 'Company Name'}</span>
                                    </div>
                                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                                        <Calendar className="h-4 w-4 mr-2" />
                                        <span>Applied on: {new Date(app.appliedAt).toLocaleDateString()}</span>
                                    </div>
                                </div>

                                <div className="flex flex-col items-end gap-3">
                                    <span className={`flex items-center px-4 py-2 rounded-full text-sm font-bold ${getStatusStyle(app.status)}`}>
                                        {getStatusIcon(app.status)}
                                        {app.status}
                                    </span>
                                    
                                    {app.status === 'Shortlisted' && app.interviewDate && (
                                        <div className="bg-primary-50 dark:bg-primary-900/20 p-4 rounded-xl text-sm border border-primary-100 dark:border-primary-800">
                                            <p className="font-bold text-primary-700 dark:text-primary-300 mb-1">Interview Scheduled</p>
                                            <p className="text-primary-600 dark:text-primary-400">
                                                {new Date(app.interviewDate).toLocaleString()}
                                            </p>
                                            {app.interviewLink && (
                                                <a
                                                    href={app.interviewLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="mt-2 inline-block text-primary-700 dark:text-primary-300 underline font-medium"
                                                >
                                                    Join Interview
                                                </a>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-2xl shadow-sm">
                    <Briefcase className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white">No applications yet</h3>
                    <p className="text-gray-500 dark:text-gray-400">Start applying to jobs to see them here!</p>
                </div>
            )}
        </div>
    );
};

export default Applications;
