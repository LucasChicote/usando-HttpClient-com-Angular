export interface Poder {
  id: number;
  nome: string;
  descricao: string;
  nivelVergonha: number;
}

export interface PoderResponse {
  _embedded: {
    superPoders: Poder[];
  }
}
