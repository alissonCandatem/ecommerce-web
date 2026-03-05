'use client';

import { useAuth } from '@/hooks/useAuth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Package, ShoppingCart, Bot } from 'lucide-react';
import Link from 'next/link';

const cards = [
  {
    href: '/dashboard/produtos',
    title: 'Produtos',
    descricao: 'Gerencie o catálogo de produtos',
    icon: Package,
  },
  {
    href: '/dashboard/pedidos',
    title: 'Pedidos',
    descricao: 'Acompanhe os pedidos realizados',
    icon: ShoppingCart,
  },
  {
    href: '/dashboard/ia',
    title: 'Assistente IA',
    descricao: 'Consulte dados em linguagem natural',
    icon: Bot,
  },
];

export default function DashboardPage() {
  const { usuario } = useAuth();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Olá, {usuario?.nome}!</h1>
        <p className="text-gray-500 mt-1">Bem-vindo ao painel de controle.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link key={card.href} href={card.href}>
              <Card className="hover:shadow-md transition-shadow cursor-pointer">
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="p-2 bg-gray-100 rounded-lg">
                    <Icon size={24} />
                  </div>
                  <CardTitle>{card.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-500 text-sm">{card.descricao}</p>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}