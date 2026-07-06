// =====================================================================
// GymFlow — Tipos do domínio
// Estrutura conceitual das tabelas do Supabase (fase 1: dados mockados).
// Quando o Supabase for conectado, estes tipos mapearão 1:1 as tabelas.
// =====================================================================

// Tabela: usuarios
export type PapelUsuario = 'admin' | 'professor' | 'recepcao'

export interface Usuario {
  id: string
  nome: string
  email: string
  papel: PapelUsuario
  avatarUrl: string | null
  criadoEm: string
}

// Tabela: planos
export type StatusPlano = 'ativo' | 'inativo'

export interface Plano {
  id: string
  nome: string
  valor: number
  duracaoMeses: number
  descricao: string
  status: StatusPlano
  criadoEm: string
}

// Tabela: alunos
export type StatusAluno = 'ativo' | 'inativo' | 'pendente'

export interface Aluno {
  id: string
  nome: string
  cpf: string
  telefone: string
  email: string
  dataNascimento: string
  planoId: string
  status: StatusAluno
  dataMatricula: string
  responsavelFinanceiro: string | null
  observacoes: string | null
  fotoUrl: string | null
}

// Tabela: matriculas
export type StatusMatricula = 'ativa' | 'cancelada' | 'expirada'

export interface Matricula {
  id: string
  alunoId: string
  planoId: string
  dataInicio: string
  dataFim: string
  status: StatusMatricula
  valor: number
  criadoEm: string
}

// Tabela: financeiro (mensalidades / lançamentos)
export type StatusMensalidade = 'pago' | 'pendente' | 'atrasado'
export type TipoLancamento = 'receita' | 'despesa'

export interface Mensalidade {
  id: string
  alunoId: string
  matriculaId: string
  competencia: string // ex: '2026-07'
  valor: number
  vencimento: string
  status: StatusMensalidade
  pagoEm: string | null
  metodoPagamento: string | null
}

export interface Lancamento {
  id: string
  tipo: TipoLancamento
  descricao: string
  valor: number
  data: string
  categoria: string
}

// Tabela: exercicios
export type GrupoMuscular =
  | 'peito'
  | 'costas'
  | 'pernas'
  | 'ombros'
  | 'biceps'
  | 'triceps'
  | 'abdomen'
  | 'gluteos'
  | 'cardio'

export interface Exercicio {
  id: string
  nome: string
  grupoMuscular: GrupoMuscular
  equipamento: string
  instrucoes: string
  videoUrl?: string
  dificuldade?: 'iniciante' | 'intermediario' | 'avancado'
}

// Tabela: treinos
export interface ExercicioTreino {
  exercicioId: string
  series: number
  repeticoes: string // ex: '8-12'
  carga: string | null
  descansoSegundos: number
  ordem: number
}

export interface DivisaoTreino {
  id: string
  nome: string // ex: 'Treino A — Peito e Tríceps'
  gruposMusculares: GrupoMuscular[]
  exercicios: ExercicioTreino[]
}

export interface Treino {
  id: string
  nome: string
  descricao: string
  alunoId: string | null // null = modelo/template
  professorId: string
  divisoes: DivisaoTreino[]
  criadoEm: string
  atualizadoEm: string
}

// Tabela: avaliacoes
export interface Circunferencias {
  torax: number
  cintura: number
  quadril: number
  bracoDireito: number
  bracoEsquerdo: number
  coxaDireita: number
  coxaEsquerda: number
  panturrilhaDireita: number
  panturrilhaEsquerda: number
}

export interface Avaliacao {
  id: string
  alunoId: string
  avaliadorId: string
  data: string
  pesoKg: number
  alturaCm: number
  imc: number
  percentualGordura: number
  massaMagraKg: number
  circunferencias: Circunferencias
  observacoes: string | null
}

// Tabela: professores
export type StatusProfessor = 'ativo' | 'inativo'

export interface Professor {
  id: string
  nome: string
  email: string
  telefone: string
  especialidade: string
  cref: string
  status: StatusProfessor
  fotoUrl: string | null
}

// --- Mocks estendidos (protótipo) ---

export type MetodoPresenca = 'qr_code' | 'biometria' | 'facial'
export type StatusContrato = 'assinado' | 'pendente' | 'expirado'
export type MetodoPagamento = 'pix' | 'cartao' | 'boleto'
export type StatusCobranca = 'enviada' | 'paga' | 'falhou' | 'agendada'
export type MetodoAcesso = 'catraca' | 'facial' | 'qr_code'
export type StatusLead = 'novo' | 'contato' | 'visita' | 'proposta' | 'convertido' | 'perdido'
export type StatusEquipamento = 'operacional' | 'manutencao' | 'inativo'

export interface RegistroPresenca {
  id: string
  alunoId: string
  dataHora: string
  metodo: MetodoPresenca
  local: string
}

export interface Contrato {
  id: string
  alunoId: string
  titulo: string
  status: StatusContrato
  assinadoEm: string | null
  vencimento: string
}

export interface Anamnese {
  alunoId: string
  parqAprovado: boolean
  parqData: string | null
  restricoes: string[]
  medicamentos: string | null
  lesoes: string | null
  objetivo: string
  frequenciaSemanal: number
  pressaoArterial: string | null
}

export interface EvolucaoCarga {
  id: string
  alunoId: string
  exercicioId: string
  data: string
  carga: string
  repeticoes: string
}

export interface FotoEvolucao {
  id: string
  alunoId: string
  data: string
  angulo: 'frente' | 'lateral' | 'costas'
  url: string
}

export interface CobrancaAutomatica {
  id: string
  alunoId: string
  valor: number
  vencimento: string
  metodo: MetodoPagamento
  status: StatusCobranca
  tentativas: number
}

export interface ContaFinanceira {
  id: string
  tipo: 'pagar' | 'receber'
  descricao: string
  valor: number
  vencimento: string
  status: 'pago' | 'pendente' | 'atrasado'
  categoria: string
}

export interface RegistroAcesso {
  id: string
  alunoId: string
  dataHora: string
  metodo: MetodoAcesso
  liberado: boolean
  motivoBloqueio: string | null
}

export interface Lead {
  id: string
  nome: string
  telefone: string
  email: string
  origem: string
  status: StatusLead
  interesse: string
  ultimoContato: string
  proximoFollowUp: string | null
  notas: string | null
}

export interface CampanhaWhatsApp {
  id: string
  nome: string
  status: 'ativa' | 'pausada' | 'concluida'
  enviados: number
  respondidos: number
  convertidos: number
  criadaEm: string
}

export interface Desafio {
  id: string
  titulo: string
  participantes: number
  inicio: string
  fim: string
  premio: string
}

export interface Indicacao {
  id: string
  indicadorId: string
  indicadoNome: string
  status: 'pendente' | 'matriculado' | 'recompensado'
  criadaEm: string
}

export interface Equipamento {
  id: string
  nome: string
  local: string
  status: StatusEquipamento
  ultimaManutencao: string
  proximaManutencao: string
  horasUso: number
}

export interface SugestaoIA {
  id: string
  alunoId: string
  tipo: 'novo_treino' | 'ajuste_carga' | 'descanso'
  titulo: string
  descricao: string
  confianca: number
  criadaEm: string
}

export interface OcupacaoTempoReal {
  hora: string
  ocupacao: number
  capacidade: number
}

export interface ReceitaModalidade {
  modalidade: string
  receita: number
  alunos: number
}
