import axios from 'axios';

// 1. Creamos la instancia principal apuntando a FastAPI
export const apiClient = axios.create({
  baseURL: 'http://127.0.0.1:8000', 
  headers: {
    'Content-Type': 'application/json',
  },
});

// 2. Configuramos el "Portero" (Interceptor de peticiones)
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    
    // Si encontramos un token, lo inyectamos en la cabecera de Autorización
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    // Si algo falla antes de enviar la petición, lo rechazamos
    return Promise.reject(error);
  }
);