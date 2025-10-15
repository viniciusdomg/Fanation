import axios from 'axios';
import { Navigate } from 'react-router-dom';


const api = axios.create({
  baseURL: 'http://localhost:3001', 
});

/* NAVEGAÇÃO PARA ENDPOINTS DO CONTROLLER DOS RECORTES*/ 

export const getRecortes = (params = {}) => api.get('/recortes', {params});
export const getRecorteById = (id) => api.get(`/recortes/${id}`);
export const createRecorte = (data) => api.post('/recortes', data);
export const updateRecorte = (id, data) => api.put(`/recortes/${id}`, data);
export const deleteRecorte = (id) => api.delete(`/recortes/${id}`);
export const getRecorteCount = () => api.get('/recortes/stats');
export const getRecortesByIds = (ids) => api.get('/recortes/ids', { params: ids });

export const uploadRecorteImage = (id, file) => {
  const formData = new FormData();
  formData.append('imagem', file); 

  return api.patch(`/recortes/${id}/upload`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};


/* NAVEGAÇÃO PARA ENDPOINTS DO CONTROLLER DO USUARIO*/ 

export const register = (dadosUsuario) => api.post('/auth/register', dadosUsuario);
export const login = (email, senha) => api.post('/auth/login', { email, senha });

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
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
    const novoToken = response.headers['authorization'];
    if(novoToken) {
      const token = novoToken.split(' ')[1];
      localStorage.setItem('authToken', token);
    }
    return response;
  },
  (error) => {
    if (
      error.response &&
      error.response.status === 401 &&
      !error.config.url.endsWith('/login') &&  
      !error.config.url.endsWith('/register')
    ) {
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;