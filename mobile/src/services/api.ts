import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

// Use your machine's local IP address when running on physical device or Expo Go
// For production, you would use your actual API domain
const BASE_URL = 'http://192.168.18.44:3001';

const api = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor to add token
api.interceptors.request.use(
    async (config) => {
        const token = await AsyncStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export const authService = {
    login: (data: any) => api.post('/auth/login', data),
    signup: (data: any) => api.post('/auth/signup', data),
};

export const productService = {
    getByBarcode: (barcode: string) => api.get(`/product/${barcode}`),
    create: (data: any) => api.post('/product', data),
    getAlternatives: (id: number) => api.get(`/product/${id}/alternatives`),
};

export const userService = {
    getHistory: () => api.get('/user/history'),
    addToHistory: (productId: number) => api.post('/user/history', { product_id: productId }),
    getFavorites: () => api.get('/user/favorites'),
    addFavorite: (productId: number) => api.post('/user/favorites', { product_id: productId }),
    removeFavorite: (productId: number) => api.delete(`/user/favorites/${productId}`),
};

export default api;
