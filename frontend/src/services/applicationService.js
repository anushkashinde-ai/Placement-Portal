import api from './api';

export const applyForJob = async (jobId, coverLetter) => {
    const { data } = await api.post(`/applications/${jobId}`, { coverLetter });
    return data;
};

export const getStudentApplications = async () => {
    const { data } = await api.get('/applications/student');
    return data;
};

export const getJobApplicants = async (jobId) => {
    const { data } = await api.get(`/applications/job/${jobId}`);
    return data;
};

export const updateApplicationStatus = async (id, statusData) => {
    const { data } = await api.put(`/applications/${id}/status`, statusData);
    return data;
};
