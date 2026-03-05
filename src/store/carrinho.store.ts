import { create } from 'zustand';
import { Produto } from '@/types';

export interface CarrinhoItem {
  produto: Produto;
  quantidade: number;
}

interface CarrinhoState {
  itens: CarrinhoItem[];
  adicionarItem: (produto: Produto) => void;
  removerItem: (produtoId: string) => void;
  alterarQuantidade: (produtoId: string, quantidade: number) => void;
  limpar: () => void;
  total: () => number;
}

export const useCarrinhoStore = create<CarrinhoState>((set, get) => ({
  itens: [],

  adicionarItem: (produto) => {
    const itens = get().itens;
    const existe = itens.find((i) => i.produto.id === produto.id);

    if (existe) {
      set({
        itens: itens.map((i) =>
          i.produto.id === produto.id
            ? { ...i, quantidade: i.quantidade + 1 }
            : i
        ),
      });
    } else {
      set({ itens: [...itens, { produto, quantidade: 1 }] });
    }
  },

  removerItem: (produtoId) =>
    set({ itens: get().itens.filter((i) => i.produto.id !== produtoId) }),

  alterarQuantidade: (produtoId, quantidade) => {
    if (quantidade <= 0) {
      get().removerItem(produtoId);
      return;
    }
    set({
      itens: get().itens.map((i) =>
        i.produto.id === produtoId ? { ...i, quantidade } : i
      ),
    });
  },

  limpar: () => set({ itens: [] }),

  total: () =>
    get().itens.reduce(
      (acc, item) => acc + item.produto.preco * item.quantidade,
      0
    ),
}));