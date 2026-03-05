'use client';

import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Carrinho } from '@/components/ui/shared/carrinho';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Bot,
  LogOut
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from '@/components/ui/shared/themeToggle';

const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/produtos', label: 'Produtos', icon: Package },
  { href: '/dashboard/pedidos', label: 'Pedidos', icon: ShoppingCart },
  { href: '/dashboard/ia', label: 'Assistente IA', icon: Bot },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { sair, usuario } = useAuth();
  const pathname = usePathname();

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-950">
      <aside className="w-64 bg-white dark:bg-gray-900 border-r dark:border-gray-800 flex flex-col">
        <div className="p-6 border-b dark:border-gray-800 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold dark:text-white">ECommerce</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{usuario?.nome}</p>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Carrinho />
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const ativo = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                  ativo
                    ? 'bg-gray-900 text-white dark:bg-gray-700'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t dark:border-gray-800">
          <Button
            variant="ghost"
            className="w-full justify-start gap-3 text-gray-600 dark:text-gray-300"
            onClick={sair}
          >
            <LogOut size={18} />
            Sair
          </Button>
        </div>
      </aside>
      <main className="flex-1 overflow-auto p-8 dark:bg-gray-950 dark:text-white">
        {children}
      </main>
    </div>
  );
}