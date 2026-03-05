'use client';

import { useState } from 'react';
import { produtosService } from '@/services/produto.service';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

export default function NovoProdutoPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    nome: '',
    descricao: '',
    preco: '',
    estoque: '',
    categoria: '',
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSalvar() {
    if (!form.nome || !form.preco || !form.estoque || !form.categoria) {
      toast.error('Preencha todos os campos obrigatórios');
      return;
    }

    try {
      setLoading(true);
      await produtosService.criar({
        nome: form.nome,
        descricao: form.descricao,
        preco: parseFloat(form.preco),
        estoque: parseInt(form.estoque),
        categoria: form.categoria,
      });
      toast.success('Produto cadastrado com sucesso!');
      router.push('/dashboard/produtos');
    } catch {
      toast.error('Erro ao cadastrar produto');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-3xl font-bold">Novo Produto</h1>
        <p className="text-gray-500 mt-1">Cadastre um novo produto no catálogo</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Informações do Produto</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="nome">Nome *</Label>
            <Input
              id="nome"
              name="nome"
              placeholder="Nome do produto"
              value={form.nome}
              onChange={handleChange}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="descricao">Descrição</Label>
            <Input
              id="descricao"
              name="descricao"
              placeholder="Descrição do produto"
              value={form.descricao}
              onChange={handleChange}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="preco">Preço *</Label>
              <Input
                id="preco"
                name="preco"
                type="number"
                placeholder="0.00"
                value={form.preco}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="estoque">Estoque *</Label>
              <Input
                id="estoque"
                name="estoque"
                type="number"
                placeholder="0"
                value={form.estoque}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="categoria">Categoria *</Label>
            <Input
              id="categoria"
              name="categoria"
              placeholder="Ex: Eletrônicos, Roupas..."
              value={form.categoria}
              onChange={handleChange}
            />
          </div>
          <div className="flex gap-3 pt-2">
            <Button onClick={handleSalvar} disabled={loading}>
              {loading ? 'Salvando...' : 'Salvar Produto'}
            </Button>
            <Button
              variant="outline"
              onClick={() => router.push('/dashboard/produtos')}
            >
              Cancelar
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}