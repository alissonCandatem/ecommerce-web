export interface Usuario {
  id: string;
  nome: string;
  email: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  expiresAt: string;
}

export interface Produto {
  id: string;
  nome: string;
  descricao: string;
  preco: number;
  estoque: number;
  categoria: string;
  ativo: boolean;
  criadoEm: string;
}

export interface CriarProdutoRequest {
  nome: string,
  descricao: string,
  preco: number,
  estoque: number,
  categoria: string
}

export interface PedidoItem {
  produtoId: string;
  nomeProduto: string;
  precoUnitario: number;
  quantidade: number;
  total: number;
}

export interface Pedido {
  id: string;
  usuarioId: string;
  status: number;
  total: number;
  criadoEm: string;
  itens: PedidoItem[];
}

export interface ConsultaIA {
  pergunta: string;
}

export interface ConsultaIAResponse {
  pergunta: string;
  sqlGerado: string;
  resposta: string;
  dados: Record<string, unknown>[];
}

export interface ApiError {
  message: string;
  errors?: string[];
}