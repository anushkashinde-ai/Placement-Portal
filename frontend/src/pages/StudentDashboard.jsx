import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getStudentApplications } from '../services/applicationService';
import { getJobRecommendations } from '../services/recommendationService';
import { Briefcase, Clock, CheckCircle, XCircle, TrendingUp, Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const StudentDashboard = () => {
    const { user } = useAuth();
    const [applications, setApplications] = useState([]);
    const [recommendations, setRecommendations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [appData, recData] = await Promise.all([
                    getStudentApplications(),
                    getJobRecommendations()
                ]);
                setApplications(appData.data);
                setRecommendations(recData.data.slice(0, 3));
            } catch (error) {
                console.error('Failed to fetch dashboard data');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const stats = {
        total: applications.length,
        shortlisted: applications.filter(a => a.status === 'Shortlisted').length,
        selected: applications.filter(a => a.status === 'Selected').length,
        rejected: applications.filter(a => a.status === 'Rejected').length,
    };

    if (loading) {
        return (
            <div className="flex justify-center py-24">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
            <header>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Welcome back, {user?.name}!</h1>
                <p className="text-gray-600 dark:text-gray-400 mt-1">Here's what's happening with your applications.</p>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <div className="flex items-center justify-between mb-2">
                        <Briefcase className="h-6 w-6 text-blue-500" />
                        <span className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total}</span>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Total Applied</p>
                </div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <div className="flex items-center justify-between mb-2">
                        <TrendingUp className="h-6 w-6 text-orange-500" />
                        <span className="text-2xl font-bold text-gray-900 dark:text-white">{stats.shortlisted}</span>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Shortlisted</p>
                </div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <div className="flex items-center justify-between mb-2">
                        <CheckCircle className="h-6 w-6 text-green-500" />
                        <span className="text-2xl font-bold text-gray-900 dark:text-white">{stats.selected}</span>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Selected</p>
                </div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <div className="flex items-center justify-between mb-2">
                        <XCircle className="h-6 w-6 text-red-500" />
                        <span className="text-2xl font-bold text-gray-900 dark:text-white">{stats.rejected}</span>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Rejected</p>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {/* Recent Applications */}
                <div className="md:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Recent Applications</h2>
                        <Link to="/applications" className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center">
                            View all <ArrowRight className="h-4 w-4 ml-1" />
                        </Link>
                    </div>
                    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                        {applications.length > 0 ? (
                            <div className="divide-y divide-gray-100 dark:divide-gray-700">
                                {applications.slice(0, 5).map((app) => (
                                    <div key={app._id} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors flex items-center justify-between">
                                        <div>
                                            <h3 className="font-bold text-gray-900 dark:text-white">{app.job?.title}</h3>
                                            <p className="text-sm text-gray-500 dark:text-gray-400">{app.job?.companyName}</p>
                                        </div>
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                                            app.status === 'Selected' ? 'bg-green-100 text-green-700' :
                                            app.status === 'Rejected' ? 'bg-red-100 text-red-700' :
                                            app.status === 'Shortlisted' ? 'bg-blue-100 text-blue-700' :
                                            'bg-gray-100 text-gray-700'
                                        }`}>
                                            {app.status}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="p-12 text-center">
                                <Clock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                                <p className="text-gray-500">No applications yet. Start your journey today!</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Recommendations */}
                <div className="space-y-6">
                    <div className="flex items-center space-x-2">
                        <Sparkles className="h-5 w-5 text-primary-600" />
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Recommended Jobs</h2>
                    </div>
                    <div className="space-y-4">
                        {recommendations.map((job) => (
                            <Link
                                key={job._id}
                                to={`/jobs/${job._id}`}
                                className="block bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 hover:border-primary-500 transition-all"
                            >
                                <h3 className="font-bold text-gray-900 dark:text-white text-sm line-clamp-1">{job.title}</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{job.companyName}</p>
                                <div className="flex items-center text-xs text-primary-600 mt-3 font-medium">
                                    Apply now <ArrowRight className="h-3 w-3 ml-1" />
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
