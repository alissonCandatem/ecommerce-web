import { criarRepository } from '@/lib/api';
import { Pedido } from '@/types';

interface CriarPedidoItem {
  produtoId: string;
  nomeProduto: string;
  precoUnitario: number;
  quantidade: number;
}

const _repository = criarRepository('Pedido');

export const pedidosService = {
  async listar(): Promise<Pedido[]> {
    const { data } = await _repository.get<Pedido[]>('/api/pedidos');
    return data;
  },

  async obterPorId(id: string): Promise<Pedido> {
    const { data } = await _repository.get<Pedido>(`/api/pedidos/${id}`);
    return data;
  },

  async criar(itens: CriarPedidoItem[]): Promise<void> {
    await _repository.post('/api/pedidos', { itens });
  },
};