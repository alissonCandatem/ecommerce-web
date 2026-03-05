import api from '@/lib/api';
import { AuthResponse } from '@/types';

export const authService = {
  async login(email: string, senha: string): Promise<AuthResponse> {
    const { data } = await api.post<AuthResponse>('/api/usuario/login', {
      email,
      senha,
    });
    return data;
  },

  async registro(nome: string, email: string, senha: string): Promise<void> {
    await api.post('/api/usuario/registro', {
      nome,
      email,
      senha,
    });
  },
}