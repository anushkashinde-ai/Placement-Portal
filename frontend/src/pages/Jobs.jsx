import React, { useState, useEffect } from 'react';
import { getJobs } from '../services/jobService';
import { Search, MapPin, Briefcase, DollarSign, Filter, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Jobs = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        search: '',
        location: '',
        jobType: '',
        page: 1,
        limit: 10
    });
    const [pagination, setPagination] = useState({
        total: 0,
        pages: 0
    });

    const fetchJobs = async () => {
        setLoading(true);
        try {
            const data = await getJobs(filters);
            setJobs(data.data);
            setPagination({
                total: data.total,
                pages: data.pages
            });
        } catch (error) {
            console.error('Error fetching jobs:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchJobs();
    }, [filters]);

    const handleSearch = (e) => {
        e.preventDefault();
        setFilters({ ...filters, page: 1 });
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Explore Jobs</h1>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">Find the perfect opportunity for your career</p>
                </div>
            </div>

            {/* Filters */}
            <form onSubmit={handleSearch} className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm mb-8 grid md:grid-cols-4 gap-4">
                <div className="relative">
                    <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Job title, skills..."
                        className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-primary-500"
                        value={filters.search}
                        onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                    />
                </div>
                <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Location"
                        className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-primary-500"
                        value={filters.location}
                        onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                    />
                </div>
                <div>
                    <select
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-primary-500"
                        value={filters.jobType}
                        onChange={(e) => setFilters({ ...filters, jobType: e.target.value, page: 1 })}
                    >
                        <option value="">All Job Types</option>
                        <option value="Full-time">Full-time</option>
                        <option value="Part-time">Part-time</option>
                        <option value="Internship">Internship</option>
                        <option value="Contract">Contract</option>
                    </select>
                </div>
                <button
                    type="submit"
                    className="bg-primary-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
                >
                    Search Jobs
                </button>
            </form>

            {/* Job List */}
            {loading ? (
                <div className="flex justify-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
                </div>
            ) : jobs.length > 0 ? (
                <div className="space-y-4">
                    {jobs.map((job) => (
                        <Link
                            key={job._id}
                            to={`/jobs/${job._id}`}
                            className="block bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-transparent hover:border-primary-500 transition-all group"
                        >
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                                <div className="space-y-2">
                                    <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-primary-600 transition-colors">
                                        {job.title}
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-400 font-medium">{job.companyName}</p>
                                    <div className="flex flex-wrap gap-4 mt-4">
                                        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                                            <MapPin className="h-4 w-4 mr-1" />
                                            {job.location}
                                        </div>
                                        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                                            <Briefcase className="h-4 w-4 mr-1" />
                                            {job.jobType}
                                        </div>
                                        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                                            <DollarSign className="h-4 w-4 mr-1" />
                                            {job.salary}
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-4 md:mt-0 flex flex-wrap gap-2">
                                    {job.skillsRequired.slice(0, 3).map((skill, index) => (
                                        <span
                                            key={index}
                                            className="px-3 py-1 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 rounded-full text-xs font-medium"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                    {job.skillsRequired.length > 3 && (
                                        <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full text-xs font-medium">
                                            +{job.skillsRequired.length - 3} more
                                        </span>
                                    )}
                                </div>
                            </div>
                        </Link>
                    ))}

                    {/* Pagination */}
                    {pagination.pages > 1 && (
                        <div className="flex justify-center items-center space-x-4 mt-8">
                            <button
                                disabled={filters.page === 1}
                                onClick={() => setFilters({ ...filters, page: filters.page - 1 })}
                                className="p-2 rounded-lg border border-gray-300 dark:border-gray-600 disabled:opacity-50 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-gray-600 dark:text-gray-400"
                            >
                                <ChevronLeft className="h-5 w-5" />
                            </button>
                            <span className="text-gray-600 dark:text-gray-400 font-medium">
                                Page {filters.page} of {pagination.pages}
                            </span>
                            <button
                                disabled={filters.page === pagination.pages}
                                onClick={() => setFilters({ ...filters, page: filters.page + 1 })}
                                className="p-2 rounded-lg border border-gray-300 dark:border-gray-600 disabled:opacity-50 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-gray-600 dark:text-gray-400"
                            >
                                <ChevronRight className="h-5 w-5" />
                            </button>
                        </div>
                    )}
                </div>
            ) : (
                <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl shadow-sm">
                    <Briefcase className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white">No jobs found</h3>
                    <p className="text-gray-500 dark:text-gray-400">Try adjusting your filters or search terms</p>
                </div>
            )}
        </div>
    );
};

export default Jobs;
