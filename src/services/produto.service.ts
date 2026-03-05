import api from '@/lib/api';
import { Produto, CriarProdutoRequest } from '@/types';

export const produtosService = {
  async listar(): Promise<Produto[]> {
    const { data } = await api.get<Produto[]>('/api/produtos');
    return data;
  },

  async obterPorId(id: string): Promise<Produto> {
    const { data } = await api.get<Produto>(`/api/produtos/${id}`);
    return data;
  },

  async criar(produto: CriarProdutoRequest): Promise<void> {
    await api.post('/api/produtos', produto);
  },
};