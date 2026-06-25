import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getJobApplicants, updateApplicationStatus } from '../services/applicationService';
import { getJob } from '../services/jobService';
import { User, Mail, FileText, ArrowLeft, ExternalLink, Calendar } from 'lucide-react';
import { toast } from 'react-hot-toast';

const JobApplicants = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [applicants, setApplicants] = useState([]);
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [applicantsRes, jobRes] = await Promise.all([
                    getJobApplicants(id),
                    getJob(id)
                ]);

                setApplicants(applicantsRes?.data || []);
                setJob(jobRes?.data || null);

            } catch (error) {
                console.error(error);
                toast.error('Failed to fetch applicant data');
            } finally {
                setLoading(false);
            }
        };

        if (id) fetchData();
    }, [id]);

    const handleStatusUpdate = async (appId, status) => {
        try {
            setUpdating(appId);

            let updateData = { status };

            if (status === 'Shortlisted') {
                const date = prompt('Enter interview date (YYYY-MM-DD HH:MM)');
                if (date) {
                    const parsedDate = new Date(date);
                    if (!isNaN(parsedDate)) {
                        updateData.interviewDate = parsedDate;
                    }
                }

                const link = prompt('Enter interview link (optional)');
                if (link) updateData.interviewLink = link;
            }

            await updateApplicationStatus(appId, updateData);

            // safer update
            setApplicants(prev =>
                prev.map(app =>
                    app._id === appId ? { ...app, ...updateData } : app
                )
            );

            toast.success(`Applicant ${status} successfully`);

        } catch (error) {
            console.error(error);
            toast.error('Failed to update status');
        } finally {
            setUpdating(null);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center py-24">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">

            {/* Back Button */}
            <button
                onClick={() => navigate(-1)}
                className="flex items-center text-gray-600 hover:text-primary-600 mb-6"
            >
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back
            </button>

            {/* Title */}
            <h1 className="text-2xl font-bold mb-4">
                Applicants for {job?.title || "Job"}
            </h1>

            {/* Applicants */}
            {applicants.length > 0 ? (
                applicants.map(app => (
                    <div key={app._id} className="p-4 border rounded-lg mb-4">

                        {/* Basic Info */}
                        <h3 className="font-bold">{app?.student?.name || "No Name"}</h3>
                        <p className="text-sm text-gray-500">
                            {app?.student?.email || "No Email"}
                        </p>

                        {/* Resume */}
                        {app?.resume?.url && (
                            <a href={app.resume.url} target="_blank" rel="noreferrer">
                                View Resume
                            </a>
                        )}

                        {/* Buttons */}
                        <div className="mt-3 space-x-2">

                            {app.status === 'Applied' && (
                                <>
                                    <button
                                        onClick={() => handleStatusUpdate(app._id, 'Shortlisted')}
                                        disabled={updating === app._id}
                                        className="bg-green-600 text-white px-3 py-1 rounded"
                                    >
                                        Shortlist
                                    </button>

                                    <button
                                        onClick={() => handleStatusUpdate(app._id, 'Rejected')}
                                        disabled={updating === app._id}
                                        className="bg-red-600 text-white px-3 py-1 rounded"
                                    >
                                        Reject
                                    </button>
                                </>
                            )}

                            {app.status === 'Shortlisted' && (
                                <button
                                    onClick={() => handleStatusUpdate(app._id, 'Selected')}
                                    disabled={updating === app._id}
                                    className="bg-blue-600 text-white px-3 py-1 rounded"
                                >
                                    Hire
                                </button>
                            )}

                            {app.status !== 'Applied' && (
                                <span className="ml-2 font-semibold">{app.status}</span>
                            )}
                        </div>

                        {/* Interview Info */}
                        {app.status === 'Shortlisted' && app.interviewDate && (
                            <div className="mt-2 text-sm text-gray-600">
                                <Calendar className="inline h-4 w-4 mr-1" />
                                {new Date(app.interviewDate).toLocaleString()}
                            </div>
                        )}

                    </div>
                ))
            ) : (
                <p>No applicants yet</p>
            )}
        </div>
    );
};

export default JobApplicants;