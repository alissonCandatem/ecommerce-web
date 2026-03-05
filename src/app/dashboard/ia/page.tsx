'use client';

import { useState } from 'react';
import { iaService } from '@/services/ia.service';
import { ConsultaIAResponse } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { Bot, Send } from 'lucide-react';

export default function IAPage() {
  const [pergunta, setPergunta] = useState('');
  const [resultado, setResultado] = useState<ConsultaIAResponse | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleConsultar() {
    if (!pergunta.trim()) return;

    try {
      setLoading(true);
      const data = await iaService.consultar({ pergunta });
      setResultado(data);
    } catch {
      toast.error('Erro ao consultar o assistente');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Assistente IA</h1>
        <p className="text-gray-500 mt-1">
          Consulte dados em linguagem natural
        </p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-3">
            <Input
              placeholder="Ex: quais produtos foram mais vendidos?"
              value={pergunta}
              onChange={(e) => setPergunta(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleConsultar()}
              disabled={loading}
            />
            <Button onClick={handleConsultar} disabled={loading || !pergunta.trim()}>
              {loading ? '...' : <Send size={18} />}
            </Button>
          </div>
        </CardContent>
      </Card>

      {loading && (
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 text-gray-500">
              <Bot size={20} className="animate-pulse" />
              <span>Processando sua consulta...</span>
            </div>
          </CardContent>
        </Card>
      )}

      {resultado && !loading && (
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Bot size={20} />
                Resposta
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">{resultado.resposta}</p>
            </CardContent>
          </Card>

          {resultado.dados.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Dados</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b">
                        {Object.keys(resultado.dados[0]).map((col) => (
                          <th key={col} className="text-left py-2 px-3 font-semibold text-gray-600">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {resultado.dados.map((row, i) => (
                        <tr key={i} className="border-b hover:bg-gray-50">
                          {Object.values(row).map((val, j) => (
                            <td key={j} className="py-2 px-3 text-gray-700">
                              {String(val ?? '-')}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle className="text-sm text-gray-500">SQL Gerado</CardTitle>
            </CardHeader>
            <CardContent>
              <pre className="text-xs bg-gray-50 p-3 rounded-lg overflow-x-auto text-gray-700">
                {resultado.sqlGerado}
              </pre>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}