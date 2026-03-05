'use client';

import { useTheme } from '@/hooks/useTheme';
import { Button } from '@/components/ui/button';
import { Sun, Moon } from 'lucide-react';

export function ThemeToggle() {
  const { dark, toggle } = useTheme();

  return (
    <Button variant="ghost" size="icon" onClick={toggle}>
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </Button>
  );
}