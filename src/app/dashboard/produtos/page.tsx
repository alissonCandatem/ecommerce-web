'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { produtosService } from '@/services/produto.service';
import { Produto } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useCarrinhoStore } from '@/store/carrinho.store';
import { toast } from 'sonner';
import { ShoppingCart, Plus } from 'lucide-react';

export default function ProdutosPage() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [loading, setLoading] = useState(true);
  const { adicionarItem } = useCarrinhoStore();

  useEffect(() => {
    async function carregar() {
      try {
        const data = await produtosService.listar();
        setProdutos(data);
      } catch {
        toast.error('Erro ao carregar produtos');
      } finally {
        setLoading(false);
      }
    }
    carregar();
  }, []);

  function handleAdicionarCarrinho(produto: Produto) {
    if (produto.estoque === 0) {
      toast.error('Produto sem estoque');
      return;
    }
    adicionarItem(produto);
    toast.success(`${produto.nome} adicionado ao carrinho`);
  }

  if (loading) return <div className="text-gray-500">Carregando...</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
            <h1 className="text-3xl font-bold">Produtos</h1>
            <p className="text-gray-500 mt-1">Catálogo de produtos disponíveis</p>
        </div>
        <Link href="/dashboard/produtos/novo">
          <Button>
            <Plus size={16} className="mr-2" />
              Novo Produto
          </Button>
        </Link>
        </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {produtos.map((produto) => (
          <Card key={produto.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <CardTitle className="text-lg">{produto.nome}</CardTitle>
                <Badge variant={produto.ativo ? 'default' : 'secondary'}>
                  {produto.ativo ? 'Ativo' : 'Inativo'}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-gray-500">{produto.descricao}</p>
              <div className="flex justify-between items-center">
                <span className="font-semibold text-lg">
                  {produto.preco.toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL',
                  })}
                </span>
                <span className={`text-sm ${produto.estoque === 0 ? 'text-red-500' : 'text-gray-500'}`}>
                  Estoque: {produto.estoque}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <Badge variant="outline">{produto.categoria}</Badge>
                <Button
                  size="sm"
                  onClick={() => handleAdicionarCarrinho(produto)}
                  disabled={produto.estoque === 0}
                >
                  <ShoppingCart size={14} className="mr-1" />
                  Adicionar
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}