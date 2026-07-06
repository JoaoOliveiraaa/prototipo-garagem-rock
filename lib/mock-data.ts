import type {
  Aluno,
  Anamnese,
  Avaliacao,
  CampanhaWhatsApp,
  CobrancaAutomatica,
  ContaFinanceira,
  Contrato,
  Desafio,
  Equipamento,
  EvolucaoCarga,
  Exercicio,
  FotoEvolucao,
  Indicacao,
  Lancamento,
  Lead,
  Matricula,
  Mensalidade,
  OcupacaoTempoReal,
  Plano,
  Professor,
  ReceitaModalidade,
  RegistroAcesso,
  RegistroPresenca,
  SugestaoIA,
  Treino,
  Usuario,
} from './types'

// =====================================================================
// GymFlow — Dados mockados (Fase 1)
// Serão substituídos por consultas ao Supabase na próxima fase.
// =====================================================================

export const usuarioAtual: Usuario = {
  id: 'usr-1',
  nome: 'Carlos Mendes',
  email: 'carlos@gymflow.com.br',
  papel: 'admin',
  avatarUrl: null,
  criadoEm: '2025-01-10',
}

export const planos: Plano[] = [
  {
    id: 'pln-1',
    nome: 'Mensal',
    valor: 129.9,
    duracaoMeses: 1,
    descricao: 'Acesso ilimitado à musculação e aulas coletivas.',
    status: 'ativo',
    criadoEm: '2025-01-15',
  },
  {
    id: 'pln-2',
    nome: 'Trimestral',
    valor: 349.9,
    duracaoMeses: 3,
    descricao: 'Plano trimestral com 10% de desconto sobre o mensal.',
    status: 'ativo',
    criadoEm: '2025-01-15',
  },
  {
    id: 'pln-3',
    nome: 'Semestral',
    valor: 649.9,
    duracaoMeses: 6,
    descricao: 'Plano semestral com avaliação física inclusa.',
    status: 'ativo',
    criadoEm: '2025-01-15',
  },
  {
    id: 'pln-4',
    nome: 'Anual',
    valor: 1199.9,
    duracaoMeses: 12,
    descricao: 'Melhor custo-benefício. Inclui 2 avaliações físicas.',
    status: 'ativo',
    criadoEm: '2025-01-15',
  },
  {
    id: 'pln-5',
    nome: 'Estudante',
    valor: 99.9,
    duracaoMeses: 1,
    descricao: 'Plano mensal com desconto para estudantes.',
    status: 'inativo',
    criadoEm: '2025-03-02',
  },
]

export const alunos: Aluno[] = [
  {
    id: 'alu-1',
    nome: 'Ana Beatriz Souza',
    cpf: '412.876.590-01',
    telefone: '(11) 98765-4321',
    email: 'ana.souza@email.com',
    dataNascimento: '1996-04-12',
    planoId: 'pln-1',
    status: 'ativo',
    dataMatricula: '2025-09-03',
    responsavelFinanceiro: null,
    observacoes: 'Objetivo: hipertrofia. Sem restrições médicas.',
    fotoUrl: null,
  },
  {
    id: 'alu-2',
    nome: 'Bruno Ferreira Lima',
    cpf: '318.450.221-77',
    telefone: '(11) 97654-3210',
    email: 'bruno.lima@email.com',
    dataNascimento: '1989-11-25',
    planoId: 'pln-3',
    status: 'ativo',
    dataMatricula: '2025-06-18',
    responsavelFinanceiro: null,
    observacoes: 'Lesão antiga no joelho direito. Evitar agachamento livre com carga alta.',
    fotoUrl: null,
  },
  {
    id: 'alu-3',
    nome: 'Camila Rodrigues',
    cpf: '287.913.045-33',
    telefone: '(21) 99876-5432',
    email: 'camila.rodrigues@email.com',
    dataNascimento: '2001-07-08',
    planoId: 'pln-2',
    status: 'ativo',
    dataMatricula: '2026-01-14',
    responsavelFinanceiro: null,
    observacoes: null,
    fotoUrl: null,
  },
  {
    id: 'alu-4',
    nome: 'Diego Martins Alves',
    cpf: '195.628.774-90',
    telefone: '(11) 96543-2109',
    email: 'diego.alves@email.com',
    dataNascimento: '1993-02-19',
    planoId: 'pln-1',
    status: 'pendente',
    dataMatricula: '2026-06-20',
    responsavelFinanceiro: null,
    observacoes: 'Aguardando confirmação do primeiro pagamento.',
    fotoUrl: null,
  },
  {
    id: 'alu-5',
    nome: 'Eduarda Campos',
    cpf: '904.317.582-14',
    telefone: '(31) 98123-4567',
    email: 'eduarda.campos@email.com',
    dataNascimento: '2007-09-30',
    planoId: 'pln-5',
    status: 'ativo',
    dataMatricula: '2025-11-05',
    responsavelFinanceiro: 'Marcos Campos (pai)',
    observacoes: 'Menor de idade. Autorização assinada pelo responsável.',
    fotoUrl: null,
  },
  {
    id: 'alu-6',
    nome: 'Felipe Nogueira',
    cpf: '672.148.309-55',
    telefone: '(11) 95432-1098',
    email: 'felipe.nogueira@email.com',
    dataNascimento: '1985-12-03',
    planoId: 'pln-4',
    status: 'ativo',
    dataMatricula: '2025-03-22',
    responsavelFinanceiro: null,
    observacoes: 'Hipertensão controlada. Liberado pelo cardiologista.',
    fotoUrl: null,
  },
  {
    id: 'alu-7',
    nome: 'Gabriela Pinto Freitas',
    cpf: '530.291.867-42',
    telefone: '(41) 99234-5678',
    email: 'gabriela.freitas@email.com',
    dataNascimento: '1998-06-15',
    planoId: 'pln-2',
    status: 'inativo',
    dataMatricula: '2025-04-10',
    responsavelFinanceiro: null,
    observacoes: 'Matrícula cancelada em maio/2026 por mudança de cidade.',
    fotoUrl: null,
  },
  {
    id: 'alu-8',
    nome: 'Henrique Barros',
    cpf: '448.765.120-88',
    telefone: '(11) 94321-0987',
    email: 'henrique.barros@email.com',
    dataNascimento: '1991-08-27',
    planoId: 'pln-1',
    status: 'ativo',
    dataMatricula: '2026-02-02',
    responsavelFinanceiro: null,
    observacoes: null,
    fotoUrl: null,
  },
  {
    id: 'alu-9',
    nome: 'Isabela Moraes Cunha',
    cpf: '361.502.984-26',
    telefone: '(51) 98765-1234',
    email: 'isabela.cunha@email.com',
    dataNascimento: '2000-01-21',
    planoId: 'pln-3',
    status: 'ativo',
    dataMatricula: '2026-04-08',
    responsavelFinanceiro: null,
    observacoes: 'Objetivo: emagrecimento e condicionamento.',
    fotoUrl: null,
  },
  {
    id: 'alu-10',
    nome: 'João Pedro Cardoso',
    cpf: '289.634.517-09',
    telefone: '(11) 93210-9876',
    email: 'joao.cardoso@email.com',
    dataNascimento: '1995-05-17',
    planoId: 'pln-1',
    status: 'ativo',
    dataMatricula: '2026-06-28',
    responsavelFinanceiro: null,
    observacoes: null,
    fotoUrl: null,
  },
  {
    id: 'alu-11',
    nome: 'Karina Duarte Silva',
    cpf: '715.480.263-31',
    telefone: '(21) 97890-1234',
    email: 'karina.silva@email.com',
    dataNascimento: '1987-10-09',
    planoId: 'pln-4',
    status: 'ativo',
    dataMatricula: '2025-08-14',
    responsavelFinanceiro: null,
    observacoes: null,
    fotoUrl: null,
  },
  {
    id: 'alu-12',
    nome: 'Lucas Vieira Santos',
    cpf: '826.153.490-67',
    telefone: '(11) 92109-8765',
    email: 'lucas.santos@email.com',
    dataNascimento: '2002-03-04',
    planoId: 'pln-5',
    status: 'pendente',
    dataMatricula: '2026-07-01',
    responsavelFinanceiro: null,
    observacoes: 'Comprovante de matrícula na faculdade pendente.',
    fotoUrl: null,
  },
]

export const matriculas: Matricula[] = [
  { id: 'mat-1', alunoId: 'alu-1', planoId: 'pln-1', dataInicio: '2026-06-03', dataFim: '2026-07-03', status: 'ativa', valor: 129.9, criadoEm: '2026-06-03' },
  { id: 'mat-2', alunoId: 'alu-2', planoId: 'pln-3', dataInicio: '2026-06-18', dataFim: '2026-12-18', status: 'ativa', valor: 649.9, criadoEm: '2026-06-18' },
  { id: 'mat-3', alunoId: 'alu-3', planoId: 'pln-2', dataInicio: '2026-04-14', dataFim: '2026-07-14', status: 'ativa', valor: 349.9, criadoEm: '2026-04-14' },
  { id: 'mat-4', alunoId: 'alu-4', planoId: 'pln-1', dataInicio: '2026-06-20', dataFim: '2026-07-20', status: 'ativa', valor: 129.9, criadoEm: '2026-06-20' },
  { id: 'mat-5', alunoId: 'alu-5', planoId: 'pln-5', dataInicio: '2026-06-05', dataFim: '2026-07-05', status: 'ativa', valor: 99.9, criadoEm: '2026-06-05' },
  { id: 'mat-6', alunoId: 'alu-6', planoId: 'pln-4', dataInicio: '2026-03-22', dataFim: '2027-03-22', status: 'ativa', valor: 1199.9, criadoEm: '2026-03-22' },
  { id: 'mat-7', alunoId: 'alu-7', planoId: 'pln-2', dataInicio: '2026-02-10', dataFim: '2026-05-10', status: 'cancelada', valor: 349.9, criadoEm: '2026-02-10' },
  { id: 'mat-8', alunoId: 'alu-8', planoId: 'pln-1', dataInicio: '2026-06-02', dataFim: '2026-07-02', status: 'ativa', valor: 129.9, criadoEm: '2026-06-02' },
  { id: 'mat-9', alunoId: 'alu-9', planoId: 'pln-3', dataInicio: '2026-04-08', dataFim: '2026-10-08', status: 'ativa', valor: 649.9, criadoEm: '2026-04-08' },
  { id: 'mat-10', alunoId: 'alu-10', planoId: 'pln-1', dataInicio: '2026-06-28', dataFim: '2026-07-28', status: 'ativa', valor: 129.9, criadoEm: '2026-06-28' },
  { id: 'mat-11', alunoId: 'alu-11', planoId: 'pln-4', dataInicio: '2025-08-14', dataFim: '2026-08-14', status: 'ativa', valor: 1199.9, criadoEm: '2025-08-14' },
  { id: 'mat-12', alunoId: 'alu-12', planoId: 'pln-5', dataInicio: '2026-07-01', dataFim: '2026-08-01', status: 'ativa', valor: 99.9, criadoEm: '2026-07-01' },
  { id: 'mat-13', alunoId: 'alu-1', planoId: 'pln-1', dataInicio: '2026-05-03', dataFim: '2026-06-03', status: 'expirada', valor: 129.9, criadoEm: '2026-05-03' },
  { id: 'mat-14', alunoId: 'alu-8', planoId: 'pln-1', dataInicio: '2026-05-02', dataFim: '2026-06-02', status: 'expirada', valor: 129.9, criadoEm: '2026-05-02' },
]

export const mensalidades: Mensalidade[] = [
  { id: 'men-1', alunoId: 'alu-1', matriculaId: 'mat-1', competencia: '2026-07', valor: 129.9, vencimento: '2026-07-03', status: 'pendente', pagoEm: null, metodoPagamento: null },
  { id: 'men-2', alunoId: 'alu-2', matriculaId: 'mat-2', competencia: '2026-07', valor: 108.32, vencimento: '2026-07-18', status: 'pendente', pagoEm: null, metodoPagamento: null },
  { id: 'men-3', alunoId: 'alu-3', matriculaId: 'mat-3', competencia: '2026-07', valor: 116.63, vencimento: '2026-07-14', status: 'pendente', pagoEm: null, metodoPagamento: null },
  { id: 'men-4', alunoId: 'alu-4', matriculaId: 'mat-4', competencia: '2026-06', valor: 129.9, vencimento: '2026-06-20', status: 'atrasado', pagoEm: null, metodoPagamento: null },
  { id: 'men-5', alunoId: 'alu-5', matriculaId: 'mat-5', competencia: '2026-07', valor: 99.9, vencimento: '2026-07-05', status: 'pendente', pagoEm: null, metodoPagamento: null },
  { id: 'men-6', alunoId: 'alu-6', matriculaId: 'mat-6', competencia: '2026-07', valor: 99.99, vencimento: '2026-07-22', status: 'pago', pagoEm: '2026-07-01', metodoPagamento: 'PIX' },
  { id: 'men-7', alunoId: 'alu-8', matriculaId: 'mat-8', competencia: '2026-07', valor: 129.9, vencimento: '2026-07-02', status: 'pago', pagoEm: '2026-07-02', metodoPagamento: 'Cartão de crédito' },
  { id: 'men-8', alunoId: 'alu-9', matriculaId: 'mat-9', competencia: '2026-07', valor: 108.32, vencimento: '2026-07-08', status: 'pendente', pagoEm: null, metodoPagamento: null },
  { id: 'men-9', alunoId: 'alu-10', matriculaId: 'mat-10', competencia: '2026-07', valor: 129.9, vencimento: '2026-07-28', status: 'pendente', pagoEm: null, metodoPagamento: null },
  { id: 'men-10', alunoId: 'alu-11', matriculaId: 'mat-11', competencia: '2026-07', valor: 99.99, vencimento: '2026-07-14', status: 'pago', pagoEm: '2026-06-30', metodoPagamento: 'PIX' },
  { id: 'men-11', alunoId: 'alu-12', matriculaId: 'mat-12', competencia: '2026-07', valor: 99.9, vencimento: '2026-07-01', status: 'atrasado', pagoEm: null, metodoPagamento: null },
  { id: 'men-12', alunoId: 'alu-1', matriculaId: 'mat-13', competencia: '2026-06', valor: 129.9, vencimento: '2026-06-03', status: 'pago', pagoEm: '2026-06-02', metodoPagamento: 'Boleto' },
  { id: 'men-13', alunoId: 'alu-8', matriculaId: 'mat-14', competencia: '2026-06', valor: 129.9, vencimento: '2026-06-02', status: 'pago', pagoEm: '2026-06-01', metodoPagamento: 'PIX' },
]

export const lancamentos: Lancamento[] = [
  { id: 'lan-1', tipo: 'receita', descricao: 'Mensalidades recebidas', valor: 8420.5, data: '2026-07-01', categoria: 'Mensalidades' },
  { id: 'lan-2', tipo: 'receita', descricao: 'Venda de suplementos', valor: 1230.0, data: '2026-07-02', categoria: 'Loja' },
  { id: 'lan-3', tipo: 'despesa', descricao: 'Aluguel do imóvel', valor: 4500.0, data: '2026-07-01', categoria: 'Fixas' },
  { id: 'lan-4', tipo: 'despesa', descricao: 'Energia elétrica', valor: 1180.35, data: '2026-07-02', categoria: 'Fixas' },
  { id: 'lan-5', tipo: 'despesa', descricao: 'Manutenção de esteiras', valor: 680.0, data: '2026-07-03', categoria: 'Manutenção' },
  { id: 'lan-6', tipo: 'receita', descricao: 'Avaliações físicas avulsas', valor: 450.0, data: '2026-07-03', categoria: 'Serviços' },
  { id: 'lan-7', tipo: 'despesa', descricao: 'Folha de pagamento', valor: 9800.0, data: '2026-07-05', categoria: 'Pessoal' },
  { id: 'lan-8', tipo: 'receita', descricao: 'Matrículas novas', valor: 2340.6, data: '2026-07-04', categoria: 'Matrículas' },
]

export const exercicios: Exercicio[] = [
  { id: 'exe-1', nome: 'Supino reto com barra', grupoMuscular: 'peito', equipamento: 'Barra e banco', instrucoes: 'Deite no banco, pés firmes no chão. Desça a barra até o peito e empurre controladamente.' },
  { id: 'exe-2', nome: 'Supino inclinado com halteres', grupoMuscular: 'peito', equipamento: 'Halteres e banco inclinado', instrucoes: 'Banco a 30-45°. Desça os halteres até a linha do peito e suba em arco.' },
  { id: 'exe-3', nome: 'Crucifixo na máquina', grupoMuscular: 'peito', equipamento: 'Máquina peck deck', instrucoes: 'Cotovelos levemente flexionados, aproxime os braços à frente do corpo.' },
  { id: 'exe-4', nome: 'Puxada frontal', grupoMuscular: 'costas', equipamento: 'Polia alta', instrucoes: 'Pegada aberta, puxe a barra até a parte superior do peito contraindo as escápulas.' },
  { id: 'exe-5', nome: 'Remada curvada', grupoMuscular: 'costas', equipamento: 'Barra', instrucoes: 'Tronco inclinado a 45°, puxe a barra em direção ao abdômen.' },
  { id: 'exe-6', nome: 'Remada baixa sentado', grupoMuscular: 'costas', equipamento: 'Polia baixa', instrucoes: 'Costas retas, puxe o triângulo até o abdômen mantendo os cotovelos próximos ao corpo.' },
  { id: 'exe-7', nome: 'Agachamento livre', grupoMuscular: 'pernas', equipamento: 'Barra', instrucoes: 'Pés na largura dos ombros, desça até as coxas ficarem paralelas ao chão.' },
  { id: 'exe-8', nome: 'Leg press 45°', grupoMuscular: 'pernas', equipamento: 'Máquina leg press', instrucoes: 'Desça a plataforma até 90° de flexão dos joelhos e empurre sem travar os joelhos.' },
  { id: 'exe-9', nome: 'Cadeira extensora', grupoMuscular: 'pernas', equipamento: 'Máquina extensora', instrucoes: 'Estenda os joelhos completamente com movimento controlado.' },
  { id: 'exe-10', nome: 'Mesa flexora', grupoMuscular: 'pernas', equipamento: 'Máquina flexora', instrucoes: 'Flexione os joelhos trazendo os calcanhares em direção aos glúteos.' },
  { id: 'exe-11', nome: 'Desenvolvimento com halteres', grupoMuscular: 'ombros', equipamento: 'Halteres', instrucoes: 'Sentado, empurre os halteres acima da cabeça sem travar os cotovelos.' },
  { id: 'exe-12', nome: 'Elevação lateral', grupoMuscular: 'ombros', equipamento: 'Halteres', instrucoes: 'Eleve os braços lateralmente até a altura dos ombros.' },
  { id: 'exe-13', nome: 'Rosca direta com barra', grupoMuscular: 'biceps', equipamento: 'Barra W', instrucoes: 'Cotovelos fixos ao lado do corpo, flexione os antebraços.' },
  { id: 'exe-14', nome: 'Rosca alternada', grupoMuscular: 'biceps', equipamento: 'Halteres', instrucoes: 'Alterne a flexão dos braços com rotação do punho (supinação).' },
  { id: 'exe-15', nome: 'Tríceps na polia', grupoMuscular: 'triceps', equipamento: 'Polia alta com corda', instrucoes: 'Cotovelos fixos, estenda os antebraços para baixo separando a corda no final.' },
  { id: 'exe-16', nome: 'Tríceps francês', grupoMuscular: 'triceps', equipamento: 'Halter', instrucoes: 'Segure o halter acima da cabeça e flexione os cotovelos atrás da cabeça.' },
  { id: 'exe-17', nome: 'Prancha abdominal', grupoMuscular: 'abdomen', equipamento: 'Peso corporal', instrucoes: 'Apoie antebraços e pontas dos pés, mantenha o corpo alinhado.' },
  { id: 'exe-18', nome: 'Abdominal na máquina', grupoMuscular: 'abdomen', equipamento: 'Máquina abdominal', instrucoes: 'Flexione o tronco contraindo o abdômen, retorne controladamente.' },
  { id: 'exe-19', nome: 'Elevação pélvica', grupoMuscular: 'gluteos', equipamento: 'Barra e banco', instrucoes: 'Apoie as costas no banco, eleve o quadril contraindo os glúteos no topo.' },
  { id: 'exe-20', nome: 'Esteira — corrida intervalada', grupoMuscular: 'cardio', equipamento: 'Esteira', instrucoes: 'Alterne 1 min de corrida intensa com 2 min de caminhada, por 20 minutos.' },
]

export const professores: Professor[] = [
  { id: 'prof-1', nome: 'Ricardo Almeida', email: 'ricardo@gymflow.com.br', telefone: '(11) 98111-2233', especialidade: 'Musculação e Hipertrofia', cref: '045678-G/SP', status: 'ativo', fotoUrl: null },
  { id: 'prof-2', nome: 'Fernanda Costa', email: 'fernanda@gymflow.com.br', telefone: '(11) 98222-3344', especialidade: 'Treinamento Funcional', cref: '056789-G/SP', status: 'ativo', fotoUrl: null },
  { id: 'prof-3', nome: 'Marcelo Tavares', email: 'marcelo@gymflow.com.br', telefone: '(11) 98333-4455', especialidade: 'Avaliação Física e Reabilitação', cref: '067890-G/SP', status: 'ativo', fotoUrl: null },
  { id: 'prof-4', nome: 'Juliana Ribeiro', email: 'juliana@gymflow.com.br', telefone: '(11) 98444-5566', especialidade: 'Emagrecimento e Condicionamento', cref: '078901-G/SP', status: 'inativo', fotoUrl: null },
]

export const treinos: Treino[] = [
  {
    id: 'tre-1',
    nome: 'Hipertrofia ABC — Ana Beatriz',
    descricao: 'Divisão ABC com foco em hipertrofia. 3x por semana.',
    alunoId: 'alu-1',
    professorId: 'prof-1',
    criadoEm: '2026-06-05',
    atualizadoEm: '2026-06-28',
    divisoes: [
      {
        id: 'div-1',
        nome: 'Treino A — Peito e Tríceps',
        gruposMusculares: ['peito', 'triceps'],
        exercicios: [
          { exercicioId: 'exe-1', series: 4, repeticoes: '8-12', carga: '40 kg', descansoSegundos: 90, ordem: 1 },
          { exercicioId: 'exe-2', series: 3, repeticoes: '10-12', carga: '14 kg', descansoSegundos: 75, ordem: 2 },
          { exercicioId: 'exe-3', series: 3, repeticoes: '12-15', carga: '35 kg', descansoSegundos: 60, ordem: 3 },
          { exercicioId: 'exe-15', series: 4, repeticoes: '10-12', carga: '25 kg', descansoSegundos: 60, ordem: 4 },
          { exercicioId: 'exe-16', series: 3, repeticoes: '12', carga: '10 kg', descansoSegundos: 60, ordem: 5 },
        ],
      },
      {
        id: 'div-2',
        nome: 'Treino B — Costas e Bíceps',
        gruposMusculares: ['costas', 'biceps'],
        exercicios: [
          { exercicioId: 'exe-4', series: 4, repeticoes: '8-12', carga: '45 kg', descansoSegundos: 90, ordem: 1 },
          { exercicioId: 'exe-5', series: 4, repeticoes: '8-10', carga: '30 kg', descansoSegundos: 90, ordem: 2 },
          { exercicioId: 'exe-6', series: 3, repeticoes: '10-12', carga: '40 kg', descansoSegundos: 75, ordem: 3 },
          { exercicioId: 'exe-13', series: 3, repeticoes: '10-12', carga: '20 kg', descansoSegundos: 60, ordem: 4 },
          { exercicioId: 'exe-14', series: 3, repeticoes: '12', carga: '10 kg', descansoSegundos: 60, ordem: 5 },
        ],
      },
      {
        id: 'div-3',
        nome: 'Treino C — Pernas e Abdômen',
        gruposMusculares: ['pernas', 'abdomen'],
        exercicios: [
          { exercicioId: 'exe-7', series: 4, repeticoes: '8-10', carga: '50 kg', descansoSegundos: 120, ordem: 1 },
          { exercicioId: 'exe-8', series: 4, repeticoes: '10-12', carga: '120 kg', descansoSegundos: 90, ordem: 2 },
          { exercicioId: 'exe-9', series: 3, repeticoes: '12-15', carga: '45 kg', descansoSegundos: 60, ordem: 3 },
          { exercicioId: 'exe-10', series: 3, repeticoes: '12-15', carga: '35 kg', descansoSegundos: 60, ordem: 4 },
          { exercicioId: 'exe-17', series: 3, repeticoes: '45s', carga: null, descansoSegundos: 45, ordem: 5 },
        ],
      },
    ],
  },
  {
    id: 'tre-2',
    nome: 'Adaptação — João Pedro',
    descricao: 'Treino full body para adaptação nas primeiras 4 semanas.',
    alunoId: 'alu-10',
    professorId: 'prof-2',
    criadoEm: '2026-06-29',
    atualizadoEm: '2026-06-29',
    divisoes: [
      {
        id: 'div-4',
        nome: 'Full Body',
        gruposMusculares: ['peito', 'costas', 'pernas', 'ombros'],
        exercicios: [
          { exercicioId: 'exe-8', series: 3, repeticoes: '12-15', carga: '60 kg', descansoSegundos: 60, ordem: 1 },
          { exercicioId: 'exe-1', series: 3, repeticoes: '12-15', carga: '20 kg', descansoSegundos: 60, ordem: 2 },
          { exercicioId: 'exe-4', series: 3, repeticoes: '12-15', carga: '30 kg', descansoSegundos: 60, ordem: 3 },
          { exercicioId: 'exe-11', series: 3, repeticoes: '12-15', carga: '8 kg', descansoSegundos: 60, ordem: 4 },
          { exercicioId: 'exe-20', series: 1, repeticoes: '20 min', carga: null, descansoSegundos: 0, ordem: 5 },
        ],
      },
    ],
  },
  {
    id: 'tre-3',
    nome: 'Modelo — Emagrecimento Iniciante',
    descricao: 'Template de treino para alunos com objetivo de emagrecimento.',
    alunoId: null,
    professorId: 'prof-4',
    criadoEm: '2026-05-12',
    atualizadoEm: '2026-05-12',
    divisoes: [
      {
        id: 'div-5',
        nome: 'Circuito + Cardio',
        gruposMusculares: ['pernas', 'abdomen', 'cardio'],
        exercicios: [
          { exercicioId: 'exe-8', series: 3, repeticoes: '15-20', carga: 'leve', descansoSegundos: 45, ordem: 1 },
          { exercicioId: 'exe-9', series: 3, repeticoes: '15-20', carga: 'leve', descansoSegundos: 45, ordem: 2 },
          { exercicioId: 'exe-18', series: 3, repeticoes: '15-20', carga: 'leve', descansoSegundos: 45, ordem: 3 },
          { exercicioId: 'exe-20', series: 1, repeticoes: '20 min', carga: null, descansoSegundos: 0, ordem: 4 },
        ],
      },
    ],
  },
]

export const avaliacoes: Avaliacao[] = [
  {
    id: 'ava-1',
    alunoId: 'alu-1',
    avaliadorId: 'prof-3',
    data: '2026-06-05',
    pesoKg: 62.4,
    alturaCm: 165,
    imc: 22.9,
    percentualGordura: 24.8,
    massaMagraKg: 46.9,
    circunferencias: { torax: 88, cintura: 68, quadril: 96, bracoDireito: 27, bracoEsquerdo: 26.5, coxaDireita: 55, coxaEsquerda: 54.5, panturrilhaDireita: 35, panturrilhaEsquerda: 35 },
    observacoes: 'Primeira avaliação. Objetivo: ganho de massa magra.',
  },
  {
    id: 'ava-2',
    alunoId: 'alu-2',
    avaliadorId: 'prof-3',
    data: '2026-06-20',
    pesoKg: 88.2,
    alturaCm: 180,
    imc: 27.2,
    percentualGordura: 21.5,
    massaMagraKg: 69.2,
    circunferencias: { torax: 104, cintura: 92, quadril: 102, bracoDireito: 36, bracoEsquerdo: 35.5, coxaDireita: 60, coxaEsquerda: 59, panturrilhaDireita: 39, panturrilhaEsquerda: 39 },
    observacoes: 'Boa evolução de força. Reduzir 2% de gordura até a próxima avaliação.',
  },
  {
    id: 'ava-3',
    alunoId: 'alu-9',
    avaliadorId: 'prof-3',
    data: '2026-04-10',
    pesoKg: 74.6,
    alturaCm: 168,
    imc: 26.4,
    percentualGordura: 31.2,
    massaMagraKg: 51.3,
    circunferencias: { torax: 94, cintura: 82, quadril: 104, bracoDireito: 29, bracoEsquerdo: 29, coxaDireita: 58, coxaEsquerda: 57.5, panturrilhaDireita: 37, panturrilhaEsquerda: 36.5 },
    observacoes: 'Avaliação inicial. Foco em déficit calórico e treino de resistência.',
  },
  {
    id: 'ava-4',
    alunoId: 'alu-9',
    avaliadorId: 'prof-3',
    data: '2026-06-12',
    pesoKg: 71.1,
    alturaCm: 168,
    imc: 25.2,
    percentualGordura: 28.4,
    massaMagraKg: 50.9,
    circunferencias: { torax: 92, cintura: 78, quadril: 101, bracoDireito: 29, bracoEsquerdo: 29, coxaDireita: 57, coxaEsquerda: 56.5, panturrilhaDireita: 37, panturrilhaEsquerda: 36.5 },
    observacoes: 'Excelente progresso: -3,5 kg e -2,8% de gordura em 2 meses.',
  },
]

// ---------------------------------------------------------------------
// Séries para gráficos do dashboard
// ---------------------------------------------------------------------

export const evolucaoMatriculas = [
  { mes: 'Jan', matriculas: 18, cancelamentos: 4 },
  { mes: 'Fev', matriculas: 24, cancelamentos: 6 },
  { mes: 'Mar', matriculas: 31, cancelamentos: 5 },
  { mes: 'Abr', matriculas: 22, cancelamentos: 8 },
  { mes: 'Mai', matriculas: 28, cancelamentos: 7 },
  { mes: 'Jun', matriculas: 35, cancelamentos: 5 },
  { mes: 'Jul', matriculas: 12, cancelamentos: 2 },
]

export const receitaMensal = [
  { mes: 'Jan', receita: 28450, despesas: 19200 },
  { mes: 'Fev', receita: 31280, despesas: 19850 },
  { mes: 'Mar', receita: 34120, despesas: 20400 },
  { mes: 'Abr', receita: 32760, despesas: 21100 },
  { mes: 'Mai', receita: 35980, despesas: 20800 },
  { mes: 'Jun', receita: 38440, despesas: 21600 },
  { mes: 'Jul', receita: 12440, despesas: 16160 },
]

export const alunosAtivosSerie = [
  { mes: 'Jan', ativos: 182 },
  { mes: 'Fev', ativos: 196 },
  { mes: 'Mar', ativos: 218 },
  { mes: 'Abr', ativos: 227 },
  { mes: 'Mai', ativos: 241 },
  { mes: 'Jun', ativos: 263 },
  { mes: 'Jul', ativos: 268 },
]

// ---------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------

export function getPlano(planoId: string) {
  return planos.find((p) => p.id === planoId)
}

export function getAluno(alunoId: string) {
  return alunos.find((a) => a.id === alunoId)
}

export function getProfessor(professorId: string) {
  return professores.find((p) => p.id === professorId)
}

export function getExercicio(exercicioId: string) {
  return exercicios.find((e) => e.id === exercicioId)
}

export function formatarMoeda(valor: number) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export function formatarData(data: string) {
  const [ano, mes, dia] = data.split('-')
  return `${dia}/${mes}/${ano}`
}

export const mockMatriculas = [
  {
    id: '1',
    studentId: '1',
    studentName: 'Ana Silva',
    planId: 'gold',
    planName: 'Plano Gold',
    startDate: '2024-01-15',
    endDate: '2025-01-15',
    status: 'active' as const,
    monthlyValue: 120,
  },
  {
    id: '2',
    studentId: '2',
    studentName: 'Bruno Costa',
    planId: 'platinum',
    planName: 'Plano Platinum',
    startDate: '2024-02-20',
    endDate: '2025-02-20',
    status: 'active' as const,
    monthlyValue: 180,
  },
  {
    id: '3',
    studentId: '3',
    studentName: 'Carlos Mendes',
    planId: 'silver',
    planName: 'Plano Silver',
    startDate: '2024-03-10',
    endDate: '2025-03-10',
    status: 'active' as const,
    monthlyValue: 80,
  },
]

export const gruposMuscularesLabel: Record<string, string> = {
  peito: 'Peito',
  costas: 'Costas',
  pernas: 'Pernas',
  ombros: 'Ombros',
  biceps: 'Bíceps',
  triceps: 'Tríceps',
  abdomen: 'Abdômen',
  gluteos: 'Glúteos',
  cardio: 'Cardio',
}

// ---------------------------------------------------------------------
// Dados mockados estendidos (protótipo — Fase 2)
// ---------------------------------------------------------------------

export const anamneses: Anamnese[] = [
  { alunoId: 'alu-1', parqAprovado: true, parqData: '2025-09-03', restricoes: [], medicamentos: null, lesoes: null, objetivo: 'Hipertrofia', frequenciaSemanal: 4, pressaoArterial: '118/76' },
  { alunoId: 'alu-2', parqAprovado: true, parqData: '2025-06-18', restricoes: ['Evitar impacto no joelho direito'], medicamentos: null, lesoes: 'Lesão antiga no joelho (2019)', objetivo: 'Força e condicionamento', frequenciaSemanal: 3, pressaoArterial: '125/82' },
  { alunoId: 'alu-4', parqAprovado: false, parqData: null, restricoes: [], medicamentos: null, lesoes: null, objetivo: 'Emagrecimento', frequenciaSemanal: 3, pressaoArterial: null },
  { alunoId: 'alu-6', parqAprovado: true, parqData: '2025-03-22', restricoes: ['Monitorar pressão arterial'], medicamentos: 'Losartana 50mg', lesoes: null, objetivo: 'Saúde cardiovascular', frequenciaSemanal: 4, pressaoArterial: '138/88' },
  { alunoId: 'alu-9', parqAprovado: true, parqData: '2026-04-08', restricoes: [], medicamentos: null, lesoes: null, objetivo: 'Emagrecimento', frequenciaSemanal: 5, pressaoArterial: '112/74' },
  { alunoId: 'alu-10', parqAprovado: true, parqData: '2026-06-28', restricoes: [], medicamentos: null, lesoes: null, objetivo: 'Condicionamento inicial', frequenciaSemanal: 3, pressaoArterial: '120/78' },
]

export const contratos: Contrato[] = [
  { id: 'ctr-1', alunoId: 'alu-1', titulo: 'Contrato de prestação de serviços', status: 'assinado', assinadoEm: '2025-09-03', vencimento: '2026-09-03' },
  { id: 'ctr-2', alunoId: 'alu-2', titulo: 'Contrato de prestação de serviços', status: 'assinado', assinadoEm: '2025-06-18', vencimento: '2026-06-18' },
  { id: 'ctr-3', alunoId: 'alu-4', titulo: 'Contrato de prestação de serviços', status: 'pendente', assinadoEm: null, vencimento: '2026-07-20' },
  { id: 'ctr-4', alunoId: 'alu-5', titulo: 'Termo de responsabilidade (menor)', status: 'assinado', assinadoEm: '2025-11-05', vencimento: '2026-11-05' },
  { id: 'ctr-5', alunoId: 'alu-12', titulo: 'Contrato de prestação de serviços', status: 'pendente', assinadoEm: null, vencimento: '2026-08-01' },
]

export const presencas: RegistroPresenca[] = [
  { id: 'pre-1', alunoId: 'alu-1', dataHora: '2026-07-06T07:12:00', metodo: 'facial', local: 'Entrada principal' },
  { id: 'pre-2', alunoId: 'alu-2', dataHora: '2026-07-06T06:45:00', metodo: 'biometria', local: 'Entrada principal' },
  { id: 'pre-3', alunoId: 'alu-8', dataHora: '2026-07-06T18:30:00', metodo: 'qr_code', local: 'Entrada principal' },
  { id: 'pre-4', alunoId: 'alu-9', dataHora: '2026-07-05T19:15:00', metodo: 'facial', local: 'Entrada principal' },
  { id: 'pre-5', alunoId: 'alu-6', dataHora: '2026-07-05T07:00:00', metodo: 'biometria', local: 'Entrada principal' },
  { id: 'pre-6', alunoId: 'alu-11', dataHora: '2026-07-04T12:20:00', metodo: 'qr_code', local: 'Entrada principal' },
  { id: 'pre-7', alunoId: 'alu-1', dataHora: '2026-07-04T07:05:00', metodo: 'facial', local: 'Entrada principal' },
  { id: 'pre-8', alunoId: 'alu-10', dataHora: '2026-07-03T18:45:00', metodo: 'qr_code', local: 'Entrada principal' },
]

export const evolucaoCargas: EvolucaoCarga[] = [
  { id: 'evc-1', alunoId: 'alu-1', exercicioId: 'exe-1', data: '2026-05-10', carga: '35 kg', repeticoes: '10' },
  { id: 'evc-2', alunoId: 'alu-1', exercicioId: 'exe-1', data: '2026-06-05', carga: '38 kg', repeticoes: '10' },
  { id: 'evc-3', alunoId: 'alu-1', exercicioId: 'exe-1', data: '2026-06-28', carga: '40 kg', repeticoes: '9' },
  { id: 'evc-4', alunoId: 'alu-1', exercicioId: 'exe-7', data: '2026-05-10', carga: '40 kg', repeticoes: '10' },
  { id: 'evc-5', alunoId: 'alu-1', exercicioId: 'exe-7', data: '2026-06-28', carga: '50 kg', repeticoes: '8' },
  { id: 'evc-6', alunoId: 'alu-2', exercicioId: 'exe-8', data: '2026-06-01', carga: '100 kg', repeticoes: '12' },
  { id: 'evc-7', alunoId: 'alu-2', exercicioId: 'exe-8', data: '2026-06-20', carga: '110 kg', repeticoes: '12' },
  { id: 'evc-8', alunoId: 'alu-9', exercicioId: 'exe-8', data: '2026-04-10', carga: '50 kg', repeticoes: '15' },
  { id: 'evc-9', alunoId: 'alu-9', exercicioId: 'exe-8', data: '2026-06-12', carga: '65 kg', repeticoes: '15' },
]

export const fotosEvolucao: FotoEvolucao[] = [
  { id: 'fot-1', alunoId: 'alu-9', data: '2026-04-10', angulo: 'frente', url: '/placeholder.jpg' },
  { id: 'fot-2', alunoId: 'alu-9', data: '2026-06-12', angulo: 'frente', url: '/placeholder.jpg' },
  { id: 'fot-3', alunoId: 'alu-9', data: '2026-04-10', angulo: 'lateral', url: '/placeholder.jpg' },
  { id: 'fot-4', alunoId: 'alu-9', data: '2026-06-12', angulo: 'lateral', url: '/placeholder.jpg' },
  { id: 'fot-5', alunoId: 'alu-1', data: '2026-06-05', angulo: 'frente', url: '/placeholder.jpg' },
  { id: 'fot-6', alunoId: 'alu-2', data: '2026-06-20', angulo: 'frente', url: '/placeholder.jpg' },
]

export const cobrancasAutomaticas: CobrancaAutomatica[] = [
  { id: 'cob-1', alunoId: 'alu-1', valor: 129.9, vencimento: '2026-07-03', metodo: 'pix', status: 'agendada', tentativas: 0 },
  { id: 'cob-2', alunoId: 'alu-4', valor: 129.9, vencimento: '2026-06-20', metodo: 'boleto', status: 'falhou', tentativas: 3 },
  { id: 'cob-3', alunoId: 'alu-6', valor: 99.99, vencimento: '2026-07-22', metodo: 'cartao', status: 'paga', tentativas: 1 },
  { id: 'cob-4', alunoId: 'alu-8', valor: 129.9, vencimento: '2026-07-02', metodo: 'pix', status: 'paga', tentativas: 1 },
  { id: 'cob-5', alunoId: 'alu-12', valor: 99.9, vencimento: '2026-07-01', metodo: 'pix', status: 'falhou', tentativas: 2 },
  { id: 'cob-6', alunoId: 'alu-3', valor: 116.63, vencimento: '2026-07-14', metodo: 'cartao', status: 'enviada', tentativas: 1 },
]

export const contasFinanceiras: ContaFinanceira[] = [
  { id: 'ctf-1', tipo: 'pagar', descricao: 'Aluguel — julho', valor: 4500, vencimento: '2026-07-05', status: 'pago', categoria: 'Fixas' },
  { id: 'ctf-2', tipo: 'pagar', descricao: 'Energia elétrica', valor: 1180.35, vencimento: '2026-07-10', status: 'pendente', categoria: 'Fixas' },
  { id: 'ctf-3', tipo: 'pagar', descricao: 'Folha de pagamento', valor: 9800, vencimento: '2026-07-05', status: 'pago', categoria: 'Pessoal' },
  { id: 'ctf-4', tipo: 'pagar', descricao: 'Manutenção esteiras', valor: 680, vencimento: '2026-07-15', status: 'pendente', categoria: 'Manutenção' },
  { id: 'ctf-5', tipo: 'receber', descricao: 'Parceria suplementos', valor: 2500, vencimento: '2026-07-20', status: 'pendente', categoria: 'Parcerias' },
  { id: 'ctf-6', tipo: 'receber', descricao: 'Aulas particulares — Ricardo', valor: 800, vencimento: '2026-07-08', status: 'pago', categoria: 'Serviços' },
]

export const registrosAcesso: RegistroAcesso[] = [
  { id: 'ace-1', alunoId: 'alu-1', dataHora: '2026-07-06T07:12:00', metodo: 'facial', liberado: true, motivoBloqueio: null },
  { id: 'ace-2', alunoId: 'alu-4', dataHora: '2026-07-06T08:00:00', metodo: 'catraca', liberado: false, motivoBloqueio: 'Mensalidade em atraso' },
  { id: 'ace-3', alunoId: 'alu-12', dataHora: '2026-07-06T09:30:00', metodo: 'qr_code', liberado: false, motivoBloqueio: 'Mensalidade em atraso' },
  { id: 'ace-4', alunoId: 'alu-2', dataHora: '2026-07-06T06:45:00', metodo: 'facial', liberado: true, motivoBloqueio: null },
  { id: 'ace-5', alunoId: 'alu-8', dataHora: '2026-07-05T18:30:00', metodo: 'catraca', liberado: true, motivoBloqueio: null },
  { id: 'ace-6', alunoId: 'alu-6', dataHora: '2026-07-05T07:00:00', metodo: 'biometria', liberado: true, motivoBloqueio: null },
]

export const leads: Lead[] = [
  { id: 'led-1', nome: 'Mariana Costa', telefone: '(11) 99123-4567', email: 'mariana@email.com', origem: 'Instagram', status: 'visita', interesse: 'Musculação', ultimoContato: '2026-07-04', proximoFollowUp: '2026-07-07', notas: 'Visitou sábado, gostou do ambiente.' },
  { id: 'led-2', nome: 'Pedro Henrique', telefone: '(11) 98234-5678', email: 'pedro.h@email.com', origem: 'Indicação', status: 'proposta', interesse: 'Plano anual', ultimoContato: '2026-07-05', proximoFollowUp: '2026-07-08', notas: 'Aguardando resposta sobre desconto.' },
  { id: 'led-3', nome: 'Larissa Mendes', telefone: '(21) 97345-6789', email: 'larissa@email.com', origem: 'Google', status: 'contato', interesse: 'Funcional', ultimoContato: '2026-07-03', proximoFollowUp: '2026-07-06', notas: null },
  { id: 'led-4', nome: 'Rafael Oliveira', telefone: '(11) 96456-7890', email: 'rafael@email.com', origem: 'WhatsApp', status: 'novo', interesse: 'Musculação', ultimoContato: '2026-07-06', proximoFollowUp: '2026-07-07', notas: 'Perguntou sobre horários.' },
  { id: 'led-5', nome: 'Carla Dias', telefone: '(31) 95567-8901', email: 'carla@email.com', origem: 'Passagem', status: 'convertido', interesse: 'Trimestral', ultimoContato: '2026-07-01', proximoFollowUp: null, notas: 'Matriculada como alu-3.' },
  { id: 'led-6', nome: 'Thiago Nunes', telefone: '(11) 94678-9012', email: 'thiago@email.com', origem: 'Facebook', status: 'perdido', interesse: 'Mensal', ultimoContato: '2026-06-20', proximoFollowUp: null, notas: 'Optou por outra academia.' },
]

export const campanhasWhatsApp: CampanhaWhatsApp[] = [
  { id: 'cam-1', nome: 'Reativação — ex-alunos', status: 'ativa', enviados: 45, respondidos: 12, convertidos: 3, criadaEm: '2026-06-15' },
  { id: 'cam-2', nome: 'Promoção plano anual', status: 'concluida', enviados: 120, respondidos: 38, convertidos: 8, criadaEm: '2026-05-01' },
  { id: 'cam-3', nome: 'Cobrança amigável — inadimplentes', status: 'ativa', enviados: 18, respondidos: 9, convertidos: 4, criadaEm: '2026-07-01' },
]

export const desafios: Desafio[] = [
  { id: 'des-1', titulo: 'Desafio 30 dias — Consistência', participantes: 34, inicio: '2026-07-01', fim: '2026-07-31', premio: '1 mês grátis' },
  { id: 'des-2', titulo: 'Ranking de frequência — Junho', participantes: 89, inicio: '2026-06-01', fim: '2026-06-30', premio: 'Kit suplementos' },
  { id: 'des-3', titulo: 'Desafio de carga — Supino', participantes: 22, inicio: '2026-06-15', fim: '2026-07-15', premio: 'Sessão com personal' },
]

export const indicacoes: Indicacao[] = [
  { id: 'ind-1', indicadorId: 'alu-1', indicadoNome: 'Patrícia Souza', status: 'matriculado', criadaEm: '2026-05-10' },
  { id: 'ind-2', indicadorId: 'alu-6', indicadoNome: 'Roberto Nogueira', status: 'recompensado', criadaEm: '2026-04-22' },
  { id: 'ind-3', indicadorId: 'alu-11', indicadoNome: 'Amanda Duarte', status: 'pendente', criadaEm: '2026-07-02' },
]

export const equipamentos: Equipamento[] = [
  { id: 'eqp-1', nome: 'Esteira #1', local: 'Cardio', status: 'operacional', ultimaManutencao: '2026-06-01', proximaManutencao: '2026-09-01', horasUso: 1240 },
  { id: 'eqp-2', nome: 'Esteira #2', local: 'Cardio', status: 'manutencao', ultimaManutencao: '2026-07-03', proximaManutencao: '2026-07-10', horasUso: 1580 },
  { id: 'eqp-3', nome: 'Leg Press', local: 'Musculação', status: 'operacional', ultimaManutencao: '2026-05-15', proximaManutencao: '2026-08-15', horasUso: 890 },
  { id: 'eqp-4', nome: 'Smith Machine', local: 'Musculação', status: 'operacional', ultimaManutencao: '2026-04-20', proximaManutencao: '2026-07-20', horasUso: 720 },
  { id: 'eqp-5', nome: 'Bicicleta ergométrica #3', local: 'Cardio', status: 'inativo', ultimaManutencao: '2026-03-10', proximaManutencao: '2026-07-15', horasUso: 2100 },
]

export const sugestoesIA: SugestaoIA[] = [
  { id: 'sia-1', alunoId: 'alu-1', tipo: 'ajuste_carga', titulo: 'Aumentar carga no supino', descricao: 'Com base na evolução das últimas 3 semanas, sugerimos +2,5 kg no supino reto.', confianca: 87, criadaEm: '2026-07-05' },
  { id: 'sia-2', alunoId: 'alu-9', tipo: 'novo_treino', titulo: 'Novo ciclo de emagrecimento', descricao: 'Após 8 semanas no mesmo programa, recomendamos trocar para circuito metabólico.', confianca: 92, criadaEm: '2026-07-04' },
  { id: 'sia-3', alunoId: 'alu-2', tipo: 'descanso', titulo: 'Semana de deload', descricao: 'Volume acumulado alto nas últimas 6 semanas. Sugerir redução de 40% na carga.', confianca: 78, criadaEm: '2026-07-03' },
  { id: 'sia-4', alunoId: 'alu-10', tipo: 'novo_treino', titulo: 'Progredir para divisão AB', descricao: 'Aluno completou fase de adaptação. Pronto para treino dividido em 2 dias.', confianca: 85, criadaEm: '2026-07-06' },
]

export const ocupacaoTempoReal: OcupacaoTempoReal[] = [
  { hora: '06h', ocupacao: 28, capacidade: 80 },
  { hora: '07h', ocupacao: 52, capacidade: 80 },
  { hora: '08h', ocupacao: 38, capacidade: 80 },
  { hora: '12h', ocupacao: 45, capacidade: 80 },
  { hora: '18h', ocupacao: 71, capacidade: 80 },
  { hora: '19h', ocupacao: 68, capacidade: 80 },
  { hora: '20h', ocupacao: 42, capacidade: 80 },
]

export const receitaPorModalidade: ReceitaModalidade[] = [
  { modalidade: 'Musculação', receita: 28450, alunos: 198 },
  { modalidade: 'Funcional', receita: 6200, alunos: 42 },
  { modalidade: 'Aulas coletivas', receita: 3800, alunos: 65 },
  { modalidade: 'Personal', receita: 5400, alunos: 18 },
  { modalidade: 'Avaliação física', receita: 1200, alunos: 12 },
]

export const horariosPico = [
  { dia: 'Seg', hora: '07h', acessos: 48 },
  { dia: 'Seg', hora: '18h', acessos: 62 },
  { dia: 'Ter', hora: '07h', acessos: 52 },
  { dia: 'Ter', hora: '19h', acessos: 58 },
  { dia: 'Qua', hora: '12h', acessos: 35 },
  { dia: 'Qua', hora: '18h', acessos: 71 },
  { dia: 'Qui', hora: '07h', acessos: 45 },
  { dia: 'Qui', hora: '18h', acessos: 65 },
  { dia: 'Sex', hora: '07h', acessos: 40 },
  { dia: 'Sex', hora: '17h', acessos: 55 },
  { dia: 'Sáb', hora: '09h', acessos: 72 },
  { dia: 'Sáb', hora: '10h', acessos: 68 },
]

export const metricasRelatorio = {
  novosAlunos: 12,
  cancelamentos: 2,
  taxaRetencao: 94.2,
  ticketMedio: 142.5,
  alunosAtivos: 268,
  receitaTotal: 45050,
}

export function getAnamnese(alunoId: string) {
  return anamneses.find((a) => a.alunoId === alunoId)
}

export function getContratosAluno(alunoId: string) {
  return contratos.filter((c) => c.alunoId === alunoId)
}

export function getPresencasAluno(alunoId: string) {
  return presencas.filter((p) => p.alunoId === alunoId)
}

export function getTreinosAluno(alunoId: string) {
  return treinos.filter((t) => t.alunoId === alunoId)
}

export function getEvolucaoAluno(alunoId: string) {
  return evolucaoCargas.filter((e) => e.alunoId === alunoId)
}

export function getFotosAluno(alunoId: string) {
  return fotosEvolucao.filter((f) => f.alunoId === alunoId)
}

export function getAvaliacoesAluno(alunoId: string) {
  return avaliacoes.filter((a) => a.alunoId === alunoId)
}
