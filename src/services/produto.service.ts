import { criarRepository } from '@/lib/api';
import { Produto, CriarProdutoRequest } from '@/types';

const _repository = criarRepository('Produto');

export const produtosService = {
  async listar(): Promise<Produto[]> {
    const { data } = await _repository.get<Produto[]>('/api/produtos');
    return data;
  },

  async obterPorId(id: string): Promise<Produto> {
    const { data } = await _repository.get<Produto>(`/api/produtos/${id}`);
    return data;
  },

  async criar(produto: CriarProdutoRequest): Promise<void> {
    await _repository.post('/api/produtos', produto);
  },
};