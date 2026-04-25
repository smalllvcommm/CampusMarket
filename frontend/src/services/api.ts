import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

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

api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authApi = {
  login: (username: string, password: string) => {
    return api.post('/auth/login', { username, password });
  },
  register: (data: {
    username: string;
    password: string;
    studentId?: string;
    realName?: string;
    phone?: string;
  }) => {
    return api.post('/auth/register', data);
  },
  getCurrentUser: () => {
    return api.get('/auth/me');
  }
};

export const productApi = {
  getProducts: () => {
    return api.get('/goods/list');
  },
  getMyProducts: () => {
    return api.get('/goods/my');
  },
  getProduct: (id: number) => {
    return api.get(`/goods/${id}`);
  },
  addProduct: (data: any) => {
    return api.post('/goods/add', data);
  },
  updateProduct: (id: number, data: any) => {
    return api.put(`/goods/${id}`, data);
  },
  deleteProduct: (id: number) => {
    return api.delete(`/goods/${id}`);
  }
};

export const uploadApi = {
  uploadImage: (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return axios.post('http://localhost:8080/api/upload/image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    }).then(response => response.data);
  }
};

export const orderApi = {
  getOrders: () => {
    return api.get('/orders/list');
  },
  getOrder: (id: number) => {
    return api.get(`/orders/${id}`);
  }
};

export const categoryApi = {
  getCategories: () => {
    return api.get('/categories');
  },
  addCategory: (data: any) => {
    return api.post('/categories', data);
  },
  updateCategory: (id: number, data: any) => {
    return api.put(`/categories/${id}`, data);
  },
  deleteCategory: (id: number) => {
    return api.delete(`/categories/${id}`);
  }
};

export default api;