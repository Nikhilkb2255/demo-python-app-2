import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
});

export const getHealth = () => api.get('/health/');
export const getTestInfo = () => api.get('/test/');
export const getProducts = (params) => api.get('/v1/products/', { params });
export const getCategories = () => api.get('/v1/categories/');
export const getBlogPosts = () => api.get('/v1/blog-posts/');

export default api;
