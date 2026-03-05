'use client';

import { useEffect, useState } from 'react';
import { pedidosService } from '@/services/pedido.service';
import { Pedido } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

const statusMap: Record<number, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
  1: { label: 'Pendente', variant: 'secondary' },
  2: { label: 'Confirmado', variant: 'default' },
  3: { label: 'Cancelado', variant: 'destructive' },
  4: { label: 'Entregue', variant: 'outline' },
};

export default function PedidosPage() {
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function carregar() {
      try {
        const data = await pedidosService.listar();
        setPedidos(data);
      } catch {
        toast.error('Erro ao carregar pedidos');
      } finally {
        setLoading(false);
      }
    }
    carregar();
  }, []);

  if (loading) return <div className="text-gray-500">Carregando...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Pedidos</h1>
        <p className="text-gray-500 mt-1">Histórico de pedidos realizados</p>
      </div>
      {pedidos.length === 0 ? (
        <p className="text-gray-500">Nenhum pedido encontrado.</p>
      ) : (
        <div className="space-y-4">
          {pedidos.map((pedido) => {
            const status = statusMap[pedido.status];
            return (
              <Card key={pedido.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-mono text-gray-500">
                      #{pedido.id}
                    </CardTitle>
                    <Badge variant={status.variant}>{status.label}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-gray-500">
                    {new Date(pedido.criadoEm).toLocaleDateString('pt-BR', {
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                  <div className="space-y-1">
                    {pedido.itens?.map((item) => (
                      <div key={item.produtoId} className="flex justify-between text-sm">
                        <span>{item.nomeProduto} x{item.quantidade}</span>
                        <span>
                          {(item.precoUnitario * item.quantidade).toLocaleString('pt-BR', {
                            style: 'currency',
                            currency: 'BRL',
                          })}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}