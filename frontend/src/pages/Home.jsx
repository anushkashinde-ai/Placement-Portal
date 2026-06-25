import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Users, Search, Award, CheckCircle } from 'lucide-react';

const Home = () => {
    return (
        <div className="space-y-16 py-8">
            {/* Hero Section */}
            <section className="text-center space-y-8 px-4">
                <h1 className="text-4xl sm:text-6xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                    Connecting Talent with <span className="text-primary-600">Opportunity</span>
                </h1>
                <p className="max-w-2xl mx-auto text-xl text-gray-600 dark:text-gray-400">
                    The ultimate platform for students to find their dream jobs and recruiters to find the best talent.
                </p>
                <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
                    <Link to="/jobs" className="w-full sm:w-auto px-8 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg">
                        Browse Jobs
                    </Link>
                    <Link to="/register" className="w-full sm:w-auto px-8 py-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors shadow-sm">
                        Get Started
                    </Link>
                </div>
            </section>

            {/* Features Section */}
            <section className="grid md:grid-cols-3 gap-8 px-4">
                <div className="p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-6">
                        <Search className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <h3 className="text-xl font-bold mb-4 dark:text-white">Smart Search</h3>
                    <p className="text-gray-600 dark:text-gray-400">
                        Find jobs that match your skills and interests with our advanced filtering system.
                    </p>
                </div>
                <div className="p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center mb-6">
                        <Users className="h-6 w-6 text-green-600 dark:text-green-400" />
                    </div>
                    <h3 className="text-xl font-bold mb-4 dark:text-white">Recruiter Tools</h3>
                    <p className="text-gray-600 dark:text-gray-400">
                        Powerful dashboard for recruiters to manage postings and track applicants seamlessly.
                    </p>
                </div>
                <div className="p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mb-6">
                        <Award className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                    </div>
                    <h3 className="text-xl font-bold mb-4 dark:text-white">Career Growth</h3>
                    <p className="text-gray-600 dark:text-gray-400">
                        Build your profile, upload your resume, and track your applications all in one place.
                    </p>
                </div>
            </section>

            {/* Stats Section */}
            <section className="bg-primary-600 rounded-3xl p-12 text-white mx-4">
                <div className="grid md:grid-cols-4 gap-8 text-center">
                    <div>
                        <div className="text-4xl font-bold mb-2">5000+</div>
                        <div className="text-primary-100">Jobs Posted</div>
                    </div>
                    <div>
                        <div className="text-4xl font-bold mb-2">10k+</div>
                        <div className="text-primary-100">Students</div>
                    </div>
                    <div>
                        <div className="text-4xl font-bold mb-2">200+</div>
                        <div className="text-primary-100">Companies</div>
                    </div>
                    <div>
                        <div className="text-4xl font-bold mb-2">1500+</div>
                        <div className="text-primary-100">Hired</div>
                    </div>
                </div>
            </section>

            {/* Trust Section */}
            <section className="text-center space-y-12 px-4">
                <h2 className="text-3xl font-bold dark:text-white">Why Choose PlaceHub?</h2>
                <div className="flex flex-wrap justify-center gap-8">
                    <div className="flex items-center space-x-2">
                        <CheckCircle className="text-green-500" />
                        <span className="dark:text-gray-300">Verified Companies</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <CheckCircle className="text-green-500" />
                        <span className="dark:text-gray-300">Real-time Notifications</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <CheckCircle className="text-green-500" />
                        <span className="dark:text-gray-300">Secure Data</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <CheckCircle className="text-green-500" />
                        <span className="dark:text-gray-300">Expert Support</span>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
