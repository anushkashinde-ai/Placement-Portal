import api from './api';

export const getAdminDashboard = async () => {
    const { data } = await api.get('/admin/dashboard');
    return data;
};

export const approveRecruiter = async (id, isApproved) => {
    const { data } = await api.put(`/admin/approve-recruiter/${id}`, { isApproved });
    return data;
};

export const getAllUsers = async () => {
    const { data } = await api.get('/admin/users');
    return data;
};

export const deleteUser = async (id) => {
    const { data } = await api.delete(`/admin/users/${id}`);
    return data;
};
