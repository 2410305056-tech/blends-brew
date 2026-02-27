import axios from 'axios';

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

API.interceptors.request.use((config) => {
    const token = localStorage.getItem('bb_token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

export const authAPI = {
    register: (data) => API.post('/auth/register', data),
    login: (data) => API.post('/auth/login', data),
    getProfile: () => API.get('/auth/profile'),
};

export const menuAPI = {
    getAll: (params) => API.get('/menu', { params }),
    getById: (id) => API.get(`/menu/${id}`),
    create: (data) => API.post('/menu', data),
    update: (id, data) => API.put(`/menu/${id}`, data),
    remove: (id) => API.delete(`/menu/${id}`),
};

export const orderAPI = {
    create: (data) => API.post('/orders', data),
    getMine: () => API.get('/orders/mine'),
    getAll: () => API.get('/orders/all'),
    updateStatus: (id, status) => API.put(`/orders/${id}/status`, { status }),
    getAnalytics: () => API.get('/orders/analytics'),
};

export const couponAPI = {
    getWheelSegments: () => API.get('/coupons/wheel'),
    spin: () => API.post('/coupons/spin'),
    validate: (code) => API.post('/coupons/validate', { code }),
    getAll: () => API.get('/coupons/all'),
    toggle: (id) => API.put(`/coupons/${id}/toggle`),
};

export const reviewAPI = {
    getAll: () => API.get('/reviews'),
    create: (data) => API.post('/reviews', data),
};

export const favoriteAPI = {
    getMine: () => API.get('/favorites'),
    toggle: (menuItemId) => API.post('/favorites/toggle', { menuItemId }),
};

export const newsletterAPI = {
    subscribe: (email) => API.post('/newsletter', { email }),
};

export default API;
