export interface Treino {


  id: number,
  nomeTreino: String,
  categoria: String,
  descricao: String,

  diasTreino: Array<{

    diaSemana: string;

    grupoMuscular: string;

  }>;

}