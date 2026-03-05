import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth.store';
import { authService } from '@/services/auth.service';

export function useAuth() {
  const router = useRouter();
  const { setAuth, logout, usuario, isAuthenticated } = useAuthStore();

  async function login(email: string, senha: string) {
  const response = await authService.login(email, senha);
  setAuth(response.accessToken, { id: '', nome: '', email });
  localStorage.setItem('token', response.accessToken);
  document.cookie = `token=${response.accessToken}; path=/`;
  router.push('/dashboard');
}

  async function registro(nome: string, email: string, senha: string) {
    await authService.registro(nome, email, senha);
    await login(email, senha);
  }

  function sair() {
    logout();
    router.push('/login');
  }

  return { login, registro, sair, usuario, isAuthenticated };
}