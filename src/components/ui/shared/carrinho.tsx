'use client';

import { useCarrinhoStore, CarrinhoItem } from '@/store/carrinho.store';
import { pedidosService } from '@/services/pedido.service';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { ShoppingCart, Minus, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { useState } from 'react';

export function Carrinho() {
  const { itens, removerItem, alterarQuantidade, limpar, total } = useCarrinhoStore();
  const [loading, setLoading] = useState(false);

  async function handleFinalizar() {
    try {
      setLoading(true);
      await pedidosService.criar(
        itens.map((item: CarrinhoItem) => ({
          produtoId: item.produto.id,
          nomeProduto: item.produto.nome,
          precoUnitario: item.produto.preco,
          quantidade: item.quantidade,
        }))
      );
      limpar();
      toast.success('Pedido realizado com sucesso!');
    } catch {
      toast.error('Erro ao finalizar pedido');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" className="relative">
          <ShoppingCart size={18} />
          {itens.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {itens.length}
            </span>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Carrinho</SheetTitle>
        </SheetHeader>
        <div className="flex flex-col h-full pb-8">
          {itens.length === 0 ? (
            <p className="text-gray-500 text-sm mt-6">Carrinho vazio</p>
          ) : (
            <>
              <div className="flex-1 overflow-auto space-y-4 mt-6">
                {itens.map((item) => (
                  <div key={item.produto.id} className="flex items-center gap-3 border-b pb-4">
                    <div className="flex-1">
                      <p className="font-medium text-sm">{item.produto.nome}</p>
                      <p className="text-gray-500 text-sm">
                        {item.produto.preco.toLocaleString('pt-BR', {
                          style: 'currency',
                          currency: 'BRL',
                        })}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => alterarQuantidade(item.produto.id, item.quantidade - 1)}
                      >
                        <Minus size={12} />
                      </Button>
                      <span className="text-sm w-4 text-center">{item.quantidade}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => alterarQuantidade(item.produto.id, item.quantidade + 1)}
                      >
                        <Plus size={12} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-red-500"
                        onClick={() => removerItem(item.produto.id)}
                      >
                        <Trash2 size={12} />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="space-y-4 mt-4">
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span>
                    {total().toLocaleString('pt-BR', {
                      style: 'currency',
                      currency: 'BRL',
                    })}
                  </span>
                </div>
                <Button
                  className="w-full"
                  onClick={handleFinalizar}
                  disabled={loading}
                >
                  {loading ? 'Finalizando...' : 'Finalizar Pedido'}
                </Button>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}