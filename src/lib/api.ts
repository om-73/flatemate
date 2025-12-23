import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

// Create axios instance
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor to add JWT token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor for error handling
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Clear token and redirect to login
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// Auth API functions
export const authAPI = {
    login: async (email: string, password: string) => {
        const formData = new URLSearchParams();
        formData.append('username', email); // OAuth2 uses 'username' field
        formData.append('password', password);

        const response = await api.post('/auth/login', formData, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
        });
        return response.data;
    },

    signup: async (userData: {
        name: string;
        email: string;
        password: string;
        phone?: string;
    }) => {
        const response = await api.post('/auth/signup', userData);
        return response.data;
    },

    getCurrentUser: async () => {
        const response = await api.get('/auth/me');
        return response.data;
    },

    updateProfile: async (userData: any) => {
        const response = await api.put('/auth/me', userData);
        return response.data;
    },

    uploadVerification: async (documentUrl: string) => {
        const response = await api.post('/user/verify/upload', { document_url: documentUrl });
        return response.data;
    },

    getVerificationStatus: async () => {
        const response = await api.get('/user/verify/status');
        return response.data;
    },
};

// Flats API
export const flatsAPI = {
    getAll: async (skip = 0, limit = 10) => {
        const response = await api.get(`/flat/all?skip=${skip}&limit=${limit}`);
        return response.data;
    },

    getById: async (id: number) => {
        const response = await api.get(`/flat/${id}`);
        return response.data;
    },

    getMyFlats: async () => {
        const response = await api.get('/flat/my-flats');
        return response.data;
    },

    create: async (flatData: any) => {
        const response = await api.post('/flat/create', flatData);
        return response.data;
    },

    update: async (id: number, flatData: any) => {
        const response = await api.put(`/flat/${id}`, flatData);
        return response.data;
    },

    delete: async (id: number) => {
        await api.delete(`/flat/${id}`);
    },

    getVerified: async (skip = 0, limit = 10) => {
        const response = await api.get(`/flat/verified?skip=${skip}&limit=${limit}`);
        return response.data;
    },
};

// Saved Flats API
export const savedFlatsAPI = {
    save: async (flatId: number) => {
        const response = await api.post(`/save/flat/${flatId}`);
        return response.data;
    },

    remove: async (flatId: number) => {
        const response = await api.delete(`/save/flat/${flatId}`);
        return response.data;
    },

    getAll: async () => {
        const response = await api.get('/save/flats');
        return response.data;
    },
};

// Reviews API
export const reviewsAPI = {
    createFlatReview: async (flatId: number, reviewData: { rating: number; comment?: string }) => {
        const response = await api.post(`/review/flat/${flatId}`, reviewData);
        return response.data;
    },

    getFlatReviews: async (flatId: number) => {
        const response = await api.get(`/review/flat/${flatId}`);
        return response.data;
    },

    createUserReview: async (userId: number, reviewData: { rating: number; comment?: string }) => {
        const response = await api.post(`/review/user/${userId}`, reviewData);
        return response.data;
    },

    getUserReviews: async (userId: number) => {
        const response = await api.get(`/review/user/${userId}`);
        return response.data;
    },
};

// Search API
export const searchAPI = {
    searchFlats: async (filters: {
        location?: string;
        rent_min?: number;
        rent_max?: number;
        sharing_type?: string;
        availability?: boolean;
        verified?: boolean;
        skip?: number;
        limit?: number;
    }) => {
        const params = new URLSearchParams();
        Object.entries(filters).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                params.append(key, value.toString());
            }
        });
        const response = await api.get(`/search/flats?${params.toString()}`);
        return response.data;
    },

    searchFlatmates: async (filters: {
        city?: string;
        budget?: number;
        gender?: string;
        profession?: string;
        pets?: boolean;
        smoking?: boolean;
        food_preference?: string;
        verified?: boolean;
        skip?: number;
        limit?: number;
    }) => {
        const params = new URLSearchParams();
        Object.entries(filters).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                params.append(key, value.toString());
            }
        });
        const response = await api.get(`/search/flatmates?${params.toString()}`);
        return response.data;
    },

    searchMatchedFlatmates: async (preferences: {
        city?: string;
        area?: string;
        budget?: number;
        gender?: string;
        profession?: string;
        food_preference?: string;
        pets?: boolean;
        smoking?: boolean;
        lifestyle_tags?: string;
        min_match?: number;
        skip?: number;
        limit?: number;
    }) => {
        const params = new URLSearchParams();
        Object.entries(preferences).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                params.append(key, value.toString());
            }
        });
        const response = await api.get(`/search/flatmates/matched?${params.toString()}`);
        return response.data;
    },
};

export default api;

