export interface Tarefa{
  id: number;
  titulo: string;
  descricao: string;
  categoria: string;
  prioridade: String;
  concluida: boolean;
  dataCriacao: Date;
  dataConclusao?: Date;
}

export const CATEGORIAS = [
  "Trabalho",
  "Pessoal",
  "Estudos",
  "Outros"
];

export const PRIORIDADES = [
  "Alta",
  "Media",
  "Baixa"
];
