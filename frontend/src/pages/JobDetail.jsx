import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { getJob } from '../services/jobService';
import { applyForJob, getStudentApplications } from '../services/applicationService';
import { analyzeResumeMatch, getJobRecommendations } from '../services/recommendationService';
import { useAuth } from '../context/AuthContext';
import { MapPin, Briefcase, DollarSign, Calendar, Clock, ArrowLeft, Send, Target, Sparkles, CheckCircle, X } from 'lucide-react';
import { toast } from 'react-hot-toast';

const JobDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [applying, setApplying] = useState(false);
    const [matchScore, setMatchScore] = useState(0);
    const [recommendations, setRecommendations] = useState([]);
    const [alreadyApplied, setAlreadyApplied] = useState(false);
    const [showApplicationModal, setShowApplicationModal] = useState(false);
    const [coverLetter, setCoverLetter] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);

                const jobRes = await getJob(id);
                const jobData = jobRes?.data;
                setJob(jobData || null);

                if (user?.role === 'student') {
                    try {
                        const [recRes, appRes] = await Promise.all([
                            getJobRecommendations().catch(() => ({ data: [] })),
                            getStudentApplications().catch(() => ({ data: [] }))
                        ]);

                        const recData = recRes?.data || [];
                        setRecommendations(recData.filter(r => r._id !== id).slice(0, 3));

                        if (appRes?.data) {
                            const applied = appRes.data.some(app => {
                                const appId = app.job?._id || app.job;
                                return appId.toString() === id.toString();
                            });
                            setAlreadyApplied(applied);
                        }

                        if (jobData?.skillsRequired) {
                            const score = analyzeResumeMatch(
                                user?.profile?.skills || [],
                                jobData.skillsRequired
                            );
                            setMatchScore(score);
                        }
                    } catch (optError) {
                        console.error('Optional data fetch failed:', optError);
                    }
                }

            } catch (error) {
                console.error('Job fetch failed:', error);
                const msg = error.response?.data?.message || 'Failed to fetch job details';
                toast.error(msg);
                navigate('/jobs');
            } finally {
                setLoading(false);
            }
        };

        if (id) fetchData();
    }, [id, user, navigate]);

    const handleApply = async () => {
        if (!user) {
            toast.error('Please login to apply');
            navigate('/login');
            return;
        }

        if (user.role !== 'student') {
            toast.error('Only students can apply');
            return;
        }
        if (!user.profile?.resume?.url) {
            toast.error('Please upload your resume in your profile before applying');
            navigate('/profile');
            return;
        }

        setShowApplicationModal(true);
    };

    const handleSubmitApplication = async () => {
        try {
            setApplying(true);
            await applyForJob(id, coverLetter);
            setAlreadyApplied(true);
            setShowApplicationModal(false);
            setCoverLetter('');
            toast.success('Application submitted successfully!');
        } catch (error) {
            toast.error(error?.response?.data?.message || 'Failed to apply');
        } finally {
            setApplying(false);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center py-24">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    if (!job) return null;

    return (
        <>
            <div className="max-w-4xl mx-auto px-4 py-8">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center text-gray-600 dark:text-gray-400 hover:text-primary-600 mb-6 transition-colors font-medium"
                >
                    <ArrowLeft className="h-5 w-5 mr-2" />
                    Back to Jobs
                </button>

                <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden">
                    <div className="p-8 md:p-12 border-b border-gray-100 dark:border-gray-700 bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
                            <div className="space-y-6">
                                <div className="inline-flex items-center px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-xs font-bold uppercase tracking-wider">
                                    {job.jobType}
                                </div>
                                <h1 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white leading-tight">
                                    {job.title}
                                </h1>
                                <div className="flex flex-wrap gap-6 text-gray-600 dark:text-gray-400">
                                    <div className="flex items-center">
                                        <Briefcase className="h-5 w-5 mr-2 text-primary-500" />
                                        <span className="font-bold text-gray-800 dark:text-gray-200">{job.companyName}</span>
                                    </div>
                                    <div className="flex items-center">
                                        <MapPin className="h-5 w-5 mr-2 text-primary-500" />
                                        <span>{job.location}</span>
                                    </div>
                                    <div className="flex items-center">
                                        <DollarSign className="h-5 w-5 mr-2 text-primary-500" />
                                        <span className="font-semibold text-green-600 dark:text-green-400">{job.salary}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col gap-4 min-w-[200px]">
                                {user?.role === 'student' && (
                                    <div className="bg-white dark:bg-gray-700 p-4 rounded-2xl shadow-sm flex items-center justify-between border border-gray-100 dark:border-gray-600">
                                        <div className="flex items-center">
                                            <Target className="h-5 w-5 text-primary-600 mr-2" />
                                            <span className="text-sm font-bold text-gray-700 dark:text-gray-300">Match</span>
                                        </div>
                                        <span className={`text-xl font-black ${matchScore > 70 ? 'text-green-600' : matchScore > 40 ? 'text-orange-600' : 'text-red-600'}`}>
                                            {matchScore}%
                                        </span>
                                    </div>
                                )}
                                <button
                                    onClick={handleApply}
                                    disabled={applying || alreadyApplied || (user && user.role !== 'student')}
                                    className={`w-full px-8 py-4 rounded-2xl font-black text-lg shadow-lg transition-all flex items-center justify-center gap-2 ${
                                        alreadyApplied 
                                        ? 'bg-green-100 text-green-700 cursor-default border-2 border-green-200' 
                                        : 'bg-primary-600 text-white hover:bg-primary-700 hover:scale-105 active:scale-95 disabled:opacity-50'
                                    }`}
                                >
                                    {alreadyApplied ? (
                                        <>
                                            <CheckCircle className="h-6 w-6" />
                                            Applied
                                        </>
                                    ) : applying ? (
                                        <>
                                            <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                            Applying...
                                        </>
                                    ) : (
                                        <>
                                            <Send className="h-5 w-5" />
                                            Apply Now
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="p-8 md:p-12 space-y-12">
                        <section>
                            <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-6 flex items-center">
                                <span className="w-2 h-8 bg-primary-600 rounded-full mr-3"></span>
                                Job Description
                            </h2>
                            <div className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg whitespace-pre-wrap font-medium">
                                {job.description}
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-6 flex items-center">
                                <span className="w-2 h-8 bg-primary-600 rounded-full mr-3"></span>
                                Required Skills
                            </h2>
                            <div className="flex flex-wrap gap-3">
                                {(job.skillsRequired || []).map((skill, index) => (
                                    <span
                                        key={index}
                                        className="px-5 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl text-sm font-bold border border-gray-200 dark:border-gray-600"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </section>

                        <div className="grid md:grid-cols-2 gap-8 pt-10 border-t border-gray-100 dark:border-gray-700">
                            <div className="flex items-center p-6 bg-gray-50 dark:bg-gray-900/50 rounded-2xl border border-gray-100 dark:border-gray-800">
                                <Calendar className="h-8 w-8 text-primary-500 mr-5" />
                                <div>
                                    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Deadline</p>
                                    <p className="text-xl font-black text-gray-900 dark:text-white">
                                        {new Date(job.deadline).toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' })}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center p-6 bg-gray-50 dark:bg-gray-900/50 rounded-2xl border border-gray-100 dark:border-gray-800">
                                <Clock className="h-8 w-8 text-primary-500 mr-5" />
                                <div>
                                    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Job Type</p>
                                    <p className="text-xl font-black text-gray-900 dark:text-white">{job.jobType}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {recommendations.length > 0 && (
                    <div className="mt-16 space-y-8">
                        <div className="flex items-center space-x-3">
                            <Sparkles className="h-8 w-8 text-primary-600" />
                            <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Recommended for You</h2>
                        </div>
                        <div className="grid sm:grid-cols-3 gap-6">
                            {recommendations.map((recJob) => (
                                <Link
                                    key={recJob._id}
                                    to={`/jobs/${recJob._id}`}
                                    className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-xl hover:-translate-y-2 hover:border-primary-500 transition-all duration-300 group"
                                >
                                    <h3 className="text-xl font-black text-gray-900 dark:text-white group-hover:text-primary-600 transition-colors mb-3 line-clamp-1">
                                        {recJob.title}
                                    </h3>
                                    <p className="text-sm font-bold text-gray-500 dark:text-gray-400 mb-6">{recJob.companyName}</p>
                                    <div className="flex items-center text-sm font-bold text-gray-400">
                                        <MapPin className="h-4 w-4 mr-2 text-primary-500" />
                                        {recJob.location}
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {showApplicationModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-gray-800 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Apply for {job?.title}</h2>
                            <button 
                                onClick={() => setShowApplicationModal(false)}
                                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
                            >
                                <X className="h-6 w-6 text-gray-500" />
                            </button>
                        </div>
                        <div className="p-6 space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Cover Letter (Optional)</label>
                                <textarea
                                    value={coverLetter}
                                    onChange={(e) => setCoverLetter(e.target.value)}
                                    rows={8}
                                    placeholder="Tell the recruiter why you're a great fit for this position..."
                                    className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-primary-500 resize-none"
                                />
                            </div>
                            <div className="flex gap-4 pt-4">
                                <button
                                    onClick={() => setShowApplicationModal(false)}
                                    className="flex-1 px-6 py-3 rounded-xl border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-bold hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleSubmitApplication}
                                    disabled={applying}
                                    className="flex-1 px-6 py-3 bg-primary-600 text-white rounded-xl font-bold hover:bg-primary-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                                >
                                    {applying ? (
                                        <>
                                            <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                            Applying...
                                        </>
                                    ) : (
                                        <>
                                            <Send className="h-5 w-5" />
                                            Submit Application
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default JobDetail;
