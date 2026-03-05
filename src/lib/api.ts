import axios from 'axios';
import { toast } from 'sonner';

const mensagensPorMetodo: Record<string, string> = {
  POST: 'cadastrado com sucesso!',
  PUT: 'atualizado com sucesso!',
  PATCH: 'atualizado com sucesso!',
  DELETE: 'removido com sucesso!',
};

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5100',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => {
    const method = response.config.method?.toUpperCase();
    const isWrite = ['POST', 'PUT', 'PATCH', 'DELETE'].includes(method ?? '');
    const entidade = response.config.headers?.['X-Entidade'] as string;

    if (isWrite && entidade && method) {
      const sufixo = mensagensPorMetodo[method];
      if (sufixo) toast.success(`${entidade} ${sufixo}`);
    }

    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
      return Promise.reject(error);
    }

    const notifications = error.response?.data?.notifications;
    if (notifications?.length > 0) {
      notifications
        .filter((n: { type: string }) => n.type === 'Error' || n.type === 'NotFound')
        .forEach((n: { message: string }) => toast.error(n.message));
    } else {
      toast.error('Ocorreu um erro inesperado');
    }

    return Promise.reject(error);
  }
);

export function criarRepository(entidade: string) {
  return {
    get: <T>(url: string, config = {}) =>
      api.get<T>(url, config),

    post: <T>(url: string, data?: unknown) =>
      api.post<T>(url, data, { headers: { 'X-Entidade': entidade } }),

    put: <T>(url: string, data?: unknown) =>
      api.put<T>(url, data, { headers: { 'X-Entidade': entidade } }),

    patch: <T>(url: string, data?: unknown) =>
      api.patch<T>(url, data, { headers: { 'X-Entidade': entidade } }),

    delete: <T>(url: string) =>
      api.delete<T>(url, { headers: { 'X-Entidade': entidade } }),
  };
}

export default api;