import api from '@/lib/api';
import { Pedido } from '@/types';

interface CriarPedidoItem {
  produtoId: string;
  nomeProduto: string;
  precoUnitario: number;
  quantidade: number;
}

export const pedidosService = {
  async listar(): Promise<Pedido[]> {
    const { data } = await api.get<Pedido[]>('/api/pedidos');
    return data;
  },

  async obterPorId(id: string): Promise<Pedido> {
    const { data } = await api.get<Pedido>(`/api/pedidos/${id}`);
    return data;
  },

  async criar(itens: CriarPedidoItem[]): Promise<void> {
    await api.post('/api/pedidos', { itens });
  },
};