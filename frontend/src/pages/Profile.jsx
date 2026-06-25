import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { User, Mail, Briefcase, MapPin, Upload, Plus, Trash2, Save } from 'lucide-react';
import { toast } from 'react-hot-toast';

const Profile = () => {
    const { user, setUser } = useAuth();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        bio: user?.profile?.bio || '',
        skills: user?.profile?.skills || [],
        education: user?.profile?.education || [],
        company: user?.company || { name: '', description: '', website: '', location: '' }
    });
    const [newSkill, setNewSkill] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name.startsWith('company.')) {
            const field = name.split('.')[1];
            setFormData(prev => ({
                ...prev,
                company: { ...prev.company, [field]: value }
            }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleAddSkill = (e) => {
        e.preventDefault();
        if (newSkill.trim() && !formData.skills.includes(newSkill.trim())) {
            setFormData({ ...formData, skills: [...formData.skills, newSkill.trim()] });
            setNewSkill('');
        }
    };

    const handleRemoveSkill = (skillToRemove) => {
        setFormData({
            ...formData,
            skills: formData.skills.filter(skill => skill !== skillToRemove)
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { data } = await api.put('/users/profile', formData);
            setUser(data.data);
            toast.success('Profile updated successfully');
        } catch (error) {
            const errorMsg = error.response?.data?.message || 'Update failed';
            toast.error(errorMsg);
        } finally {
            setLoading(false);
        }
    };

    const handleFileUpload = async (e, type) => {
        const file = e.target.files[0];
        if (!file) return;

        const uploadFormData = new FormData();
        uploadFormData.append(type, file);

        const loadingToast = toast.loading(`Uploading ${type}...`);
        try {
            const endpoint = type === 'resume' ? '/users/resume' : '/users/profile-image';
            const { data } = await api.put(endpoint, uploadFormData);
            
            // Update local user state
            const updatedUser = { ...user };
            if (type === 'resume') {
                updatedUser.profile.resume = data.data;
            } else {
                updatedUser.profile.profileImage = data.data;
            }
            setUser(updatedUser);
            
            toast.success(`${type} uploaded successfully`, { id: loadingToast });
        } catch (error) {
            const errorMsg = error.response?.data?.message || `Failed to upload ${type}`;
            toast.error(errorMsg, { id: loadingToast });
        }
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Your Profile</h1>

            <div className="grid md:grid-cols-3 gap-8">
                {/* Sidebar */}
                <div className="space-y-6">
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm text-center">
                        <div className="relative inline-block mb-4">
                            <div className="h-32 w-32 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center overflow-hidden border-4 border-white dark:border-gray-800 shadow-md">
                                {user?.profile?.profileImage?.url ? (
                                    <img src={user.profile.profileImage.url} alt="Profile" className="h-full w-full object-cover" />
                                ) : (
                                    <User className="h-16 w-16 text-gray-400" />
                                )}
                            </div>
                            <label className="absolute bottom-0 right-0 p-2 bg-primary-600 text-white rounded-full cursor-pointer hover:bg-primary-700 shadow-lg transition-colors">
                                <Upload className="h-4 w-4" />
                                <input type="file" className="hidden" onChange={(e) => handleFileUpload(e, 'profileImage')} accept="image/*" />
                            </label>
                        </div>
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">{user?.name}</h2>
                        <p className="text-gray-500 dark:text-gray-400 capitalize">{user?.role}</p>
                    </div>

                    {user?.role === 'student' && (
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm">
                            <h3 className="font-bold text-gray-900 dark:text-white mb-4">Resume</h3>
                            {user?.profile?.resume?.url ? (
                                <div className="space-y-4">
                                    <a
                                        href={user.profile.resume.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="block w-full text-center py-2 bg-primary-50 text-primary-600 rounded-lg text-sm font-medium hover:bg-primary-100 transition-colors"
                                    >
                                        View Current Resume
                                    </a>
                                    <label className="block w-full text-center py-2 border-2 border-dashed border-gray-300 dark:border-gray-600 text-gray-500 rounded-lg text-sm font-medium cursor-pointer hover:border-primary-500 hover:text-primary-500 transition-all">
                                        Update Resume
                                        <input type="file" className="hidden" onChange={(e) => handleFileUpload(e, 'resume')} accept=".pdf" />
                                    </label>
                                </div>
                            ) : (
                                <label className="block w-full text-center py-8 border-2 border-dashed border-gray-300 dark:border-gray-600 text-gray-500 rounded-lg text-sm font-medium cursor-pointer hover:border-primary-500 hover:text-primary-500 transition-all">
                                    <Upload className="h-8 w-8 mx-auto mb-2 opacity-50" />
                                    Upload Resume (PDF)
                                    <input type="file" className="hidden" onChange={(e) => handleFileUpload(e, 'resume')} accept=".pdf" />
                                </label>
                            )}
                        </div>
                    )}
                </div>

                {/* Main Content */}
                <div className="md:col-span-2">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm space-y-6">
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white border-b pb-4 dark:border-gray-700">General Information</h3>
                            
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Full Name</label>
                                    <input
                                        name="name"
                                        type="text"
                                        className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-primary-500"
                                        value={formData.name}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Email Address</label>
                                    <input
                                        name="email"
                                        type="email"
                                        className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-primary-500"
                                        value={formData.email}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            {user?.role === 'student' && (
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Bio</label>
                                    <textarea
                                        name="bio"
                                        rows="4"
                                        className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-primary-500"
                                        value={formData.bio}
                                        onChange={handleChange}
                                        placeholder="Tell us about yourself..."
                                    />
                                </div>
                            )}

                            {user?.role === 'recruiter' && (
                                <div className="space-y-4">
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white pt-4">Company Details</h3>
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Company Name</label>
                                            <input
                                                name="company.name"
                                                type="text"
                                                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-primary-500"
                                                value={formData.company.name}
                                                onChange={handleChange}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Location</label>
                                            <input
                                                name="company.location"
                                                type="text"
                                                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-primary-500"
                                                value={formData.company.location}
                                                onChange={handleChange}
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Website URL</label>
                                        <input
                                            name="company.website"
                                            type="url"
                                            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-primary-500"
                                            value={formData.company.website}
                                            onChange={handleChange}
                                            placeholder="https://example.com"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Company Description</label>
                                        <textarea
                                            name="company.description"
                                            rows="4"
                                            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-primary-500"
                                            value={formData.company.description}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                            )}

                            {user?.role === 'student' && (
                                <div className="space-y-4">
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white pt-4">Skills</h3>
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {formData.skills.map((skill, index) => (
                                            <span
                                                key={index}
                                                className="flex items-center space-x-1 px-3 py-1 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 rounded-full text-sm font-medium"
                                            >
                                                <span>{skill}</span>
                                                <button type="button" onClick={() => handleRemoveSkill(skill)} className="hover:text-primary-800">
                                                    <Trash2 className="h-3 w-3" />
                                                </button>
                                            </span>
                                        ))}
                                    </div>
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            placeholder="Add a skill (e.g. React)"
                                            className="flex-1 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-primary-500"
                                            value={newSkill}
                                            onChange={(e) => setNewSkill(e.target.value)}
                                            onKeyPress={(e) => e.key === 'Enter' && handleAddSkill(e)}
                                        />
                                        <button
                                            type="button"
                                            onClick={handleAddSkill}
                                            className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                                        >
                                            <Plus className="h-5 w-5" />
                                        </button>
                                    </div>
                                </div>
                            )}

                            <div className="pt-6 border-t dark:border-gray-700">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full flex items-center justify-center space-x-2 px-8 py-3 bg-primary-600 text-white rounded-xl font-bold hover:bg-primary-700 transition-all disabled:opacity-50"
                                >
                                    {loading ? (
                                        <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                    ) : (
                                        <Save className="h-5 w-5" />
                                    )}
                                    <span>{loading ? 'Saving Changes...' : 'Save Profile'}</span>
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Profile;
