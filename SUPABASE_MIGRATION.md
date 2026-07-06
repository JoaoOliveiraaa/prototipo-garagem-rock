# Guia de Migração para Supabase — Fase 2

Este documento descreve como migrar o GymFlow do estágio Fase 1 (dados mockados) para Fase 2 (integrado com Supabase).

## 📋 Pré-requisitos

- Conta Supabase (gratuita em supabase.com)
- CLI Supabase instalado (`npm i -g supabase`)
- Projeto Next.js rodando localmente

## 🗄️ Estrutura das Tabelas

Execute os scripts SQL abaixo no Supabase para criar as tabelas:

### 1. Tabela `usuarios`

```sql
CREATE TABLE usuarios (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  senha_hash VARCHAR(255) NOT NULL,
  nome VARCHAR(255) NOT NULL,
  papel VARCHAR(50) NOT NULL CHECK (papel IN ('admin', 'professor', 'recepcao')),
  avatar_url VARCHAR(255),
  criado_em TIMESTAMP DEFAULT now(),
  atualizado_em TIMESTAMP DEFAULT now(),
  FOREIGN KEY (id) REFERENCES auth.users(id) ON DELETE CASCADE
);
```

### 2. Tabela `planos`

```sql
CREATE TABLE planos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome VARCHAR(100) NOT NULL,
  valor DECIMAL(10, 2) NOT NULL,
  duracao_meses INT NOT NULL,
  descricao TEXT,
  status VARCHAR(20) DEFAULT 'ativo' CHECK (status IN ('ativo', 'inativo')),
  criado_em TIMESTAMP DEFAULT now(),
  atualizado_em TIMESTAMP DEFAULT now()
);
```

### 3. Tabela `alunos`

```sql
CREATE TABLE alunos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome VARCHAR(255) NOT NULL,
  cpf VARCHAR(14) UNIQUE,
  telefone VARCHAR(20),
  email VARCHAR(255) UNIQUE NOT NULL,
  data_nascimento DATE,
  plano_id UUID NOT NULL,
  status VARCHAR(20) DEFAULT 'ativo' CHECK (status IN ('ativo', 'inativo', 'pendente')),
  data_matricula DATE NOT NULL,
  responsavel_financeiro VARCHAR(255),
  observacoes TEXT,
  foto_url VARCHAR(255),
  criado_em TIMESTAMP DEFAULT now(),
  atualizado_em TIMESTAMP DEFAULT now(),
  FOREIGN KEY (plano_id) REFERENCES planos(id),
  CONSTRAINT cpf_format CHECK (cpf IS NULL OR cpf ~ '^\d{3}\.\d{3}\.\d{3}-\d{2}$')
);
```

### 4. Tabela `professores`

```sql
CREATE TABLE professores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  telefone VARCHAR(20),
  especialidade VARCHAR(255),
  cref VARCHAR(50) UNIQUE,
  status VARCHAR(20) DEFAULT 'ativo' CHECK (status IN ('ativo', 'inativo')),
  foto_url VARCHAR(255),
  criado_em TIMESTAMP DEFAULT now(),
  atualizado_em TIMESTAMP DEFAULT now()
);
```

### 5. Tabela `matriculas`

```sql
CREATE TABLE matriculas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  aluno_id UUID NOT NULL,
  plano_id UUID NOT NULL,
  data_inicio DATE NOT NULL,
  data_fim DATE NOT NULL,
  status VARCHAR(20) DEFAULT 'ativa' CHECK (status IN ('ativa', 'cancelada', 'expirada')),
  valor DECIMAL(10, 2) NOT NULL,
  criado_em TIMESTAMP DEFAULT now(),
  atualizado_em TIMESTAMP DEFAULT now(),
  FOREIGN KEY (aluno_id) REFERENCES alunos(id) ON DELETE CASCADE,
  FOREIGN KEY (plano_id) REFERENCES planos(id)
);
```

### 6. Tabela `mensalidades`

```sql
CREATE TABLE mensalidades (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  aluno_id UUID NOT NULL,
  matricula_id UUID NOT NULL,
  competencia VARCHAR(7) NOT NULL, -- Formato: YYYY-MM
  valor DECIMAL(10, 2) NOT NULL,
  vencimento DATE NOT NULL,
  status VARCHAR(20) DEFAULT 'pendente' CHECK (status IN ('pago', 'pendente', 'atrasado')),
  pago_em DATE,
  metodo_pagamento VARCHAR(50),
  criado_em TIMESTAMP DEFAULT now(),
  atualizado_em TIMESTAMP DEFAULT now(),
  FOREIGN KEY (aluno_id) REFERENCES alunos(id) ON DELETE CASCADE,
  FOREIGN KEY (matricula_id) REFERENCES matriculas(id) ON DELETE CASCADE,
  UNIQUE(aluno_id, competencia)
);
```

### 7. Tabela `exercicios`

```sql
CREATE TABLE exercicios (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome VARCHAR(255) NOT NULL,
  grupo_muscular VARCHAR(50) NOT NULL CHECK (grupo_muscular IN ('peito', 'costas', 'pernas', 'ombros', 'biceps', 'triceps', 'abdomen', 'gluteos', 'cardio')),
  equipamento VARCHAR(255),
  instrucoes TEXT,
  criado_em TIMESTAMP DEFAULT now()
);
```

### 8. Tabela `treinos`

```sql
CREATE TABLE treinos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome VARCHAR(255) NOT NULL,
  descricao TEXT,
  aluno_id UUID, -- NULL = modelo/template
  professor_id UUID NOT NULL,
  divisoes JSONB NOT NULL,
  criado_em TIMESTAMP DEFAULT now(),
  atualizado_em TIMESTAMP DEFAULT now(),
  FOREIGN KEY (aluno_id) REFERENCES alunos(id) ON DELETE SET NULL,
  FOREIGN KEY (professor_id) REFERENCES professores(id)
);
```

### 9. Tabela `avaliacoes`

```sql
CREATE TABLE avaliacoes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  aluno_id UUID NOT NULL,
  avaliador_id UUID NOT NULL,
  data DATE NOT NULL,
  peso_kg DECIMAL(5, 2) NOT NULL,
  altura_cm INT NOT NULL,
  imc DECIMAL(5, 2) NOT NULL,
  percentual_gordura DECIMAL(5, 2),
  massa_magra_kg DECIMAL(5, 2),
  circunferencias JSONB,
  observacoes TEXT,
  criado_em TIMESTAMP DEFAULT now(),
  FOREIGN KEY (aluno_id) REFERENCES alunos(id) ON DELETE CASCADE,
  FOREIGN KEY (avaliador_id) REFERENCES professores(id)
);
```

### 10. Tabela `lancamentos`

```sql
CREATE TABLE lancamentos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tipo VARCHAR(20) NOT NULL CHECK (tipo IN ('receita', 'despesa')),
  descricao VARCHAR(255) NOT NULL,
  valor DECIMAL(12, 2) NOT NULL,
  data DATE NOT NULL,
  categoria VARCHAR(100),
  criado_em TIMESTAMP DEFAULT now()
);
```

---

## 🔐 Row Level Security (RLS)

### Habilitar RLS nas tabelas

```sql
-- Aplicar em todas as tabelas acima
ALTER TABLE usuarios ENABLE ROW LEVEL SECURITY;
ALTER TABLE planos ENABLE ROW LEVEL SECURITY;
ALTER TABLE alunos ENABLE ROW LEVEL SECURITY;
ALTER TABLE professores ENABLE ROW LEVEL SECURITY;
ALTER TABLE matriculas ENABLE ROW LEVEL SECURITY;
ALTER TABLE mensalidades ENABLE ROW LEVEL SECURITY;
ALTER TABLE exercicios ENABLE ROW LEVEL SECURITY;
ALTER TABLE treinos ENABLE ROW LEVEL SECURITY;
ALTER TABLE avaliacoes ENABLE ROW LEVEL SECURITY;
ALTER TABLE lancamentos ENABLE ROW LEVEL SECURITY;
```

### Exemplo de Política RLS para Alunos

```sql
-- Admin e Recepção podem ver todos
CREATE POLICY "admin_recepcao_view_all" ON alunos
FOR SELECT
USING (
  (SELECT papel FROM usuarios WHERE id = auth.uid()) IN ('admin', 'recepcao')
);

-- Professor vê apenas alunos que orientou
CREATE POLICY "professor_view_own_students" ON alunos
FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM treinos 
    WHERE treinos.aluno_id = alunos.id 
    AND treinos.professor_id = auth.uid()
  )
);
```

---

## 🔗 Configuração de Variáveis de Ambiente

Adicione ao `.env.local`:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-publica
SUPABASE_SERVICE_ROLE_KEY=sua-chave-privada

# Cookies
SUPABASE_JWT_SECRET=seu-jwt-secret
```

---

## 📦 Instalação de Dependências

```bash
# Supabase client
pnpm add @supabase/supabase-js @supabase/ssr

# Para autenticação
pnpm add @supabase/auth-helpers-nextjs
```

---

## 🔄 Migração de Dados

### Importar dados mockados para Supabase

```bash
# 1. Exportar dados mockados do mock-data.ts como JSON
node scripts/export-mock-data.js

# 2. Importar via Supabase CLI
supabase db seed

# 3. Verificar dados no Supabase Studio
```

**Script de exemplo** (`scripts/export-mock-data.js`):

```javascript
import { alunos, planos, matriculas, professores } from '../lib/mock-data.ts'

const data = {
  planos,
  professores,
  alunos,
  matriculas,
}

console.log(JSON.stringify(data, null, 2))
```

---

## 🔄 Atualizar Componentes para Supabase

### Antes (mockados)

```typescript
import { alunos } from '@/lib/mock-data'

export default function AlunosPage() {
  const [alunosData] = useState(alunos)
  // ...
}
```

### Depois (Supabase)

```typescript
import { createClient } from '@supabase/supabase-js'
import useSWR from 'swr'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

async function fetchAlunos() {
  const { data, error } = await supabase
    .from('alunos')
    .select('*')
    .order('criado_em', { ascending: false })
  
  if (error) throw error
  return data
}

export default function AlunosPage() {
  const { data: alunosData = [] } = useSWR('alunos', fetchAlunos)
  // ...
}
```

---

## 🛡️ Melhorias de Segurança

### 1. Validação Server-Side

```typescript
// app/api/alunos/route.ts
import { createClient } from '@supabase/supabase-js'
import { z } from 'zod'

const AlunoSchema = z.object({
  nome: z.string().min(3),
  cpf: z.string().regex(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/),
  email: z.string().email(),
  // ...
})

export async function POST(request: Request) {
  const supabase = createClient()
  const user = await supabase.auth.getUser()
  
  if (!user.data.user) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await request.json()
  const validation = AlunoSchema.safeParse(body)
  
  if (!validation.success) {
    return Response.json({ error: validation.error }, { status: 400 })
  }

  const { data, error } = await supabase
    .from('alunos')
    .insert([validation.data])
  
  return Response.json({ data, error })
}
```

### 2. Rate Limiting

```typescript
// Usar Upstash Redis ou Supabase Edge Functions
import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(100, '1 h'),
})

export async function middleware(request: Request) {
  const { success } = await ratelimit.limit(
    `api_${request.headers.get('x-forwarded-for')}`
  )

  if (!success) {
    return new Response('Rate limited', { status: 429 })
  }
}
```

---

## 🧪 Testes

### Exemplo com Jest

```typescript
// __tests__/alunos.test.ts
import { createClient } from '@supabase/supabase-js'

describe('Alunos API', () => {
  let supabase: any

  beforeAll(() => {
    supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )
  })

  it('should create an aluno', async () => {
    const { data, error } = await supabase
      .from('alunos')
      .insert([{
        nome: 'Test Aluno',
        email: 'test@example.com',
        cpf: '000.000.000-00',
        plano_id: 'plan-1'
      }])

    expect(error).toBeNull()
    expect(data).toBeDefined()
  })
})
```

---

## 📊 Performance & Índices

Crie índices para melhorar queries:

```sql
-- Índices para buscas comuns
CREATE INDEX idx_alunos_email ON alunos(email);
CREATE INDEX idx_alunos_status ON alunos(status);
CREATE INDEX idx_matriculas_aluno_id ON matriculas(aluno_id);
CREATE INDEX idx_mensalidades_status ON mensalidades(status);
CREATE INDEX idx_mensalidades_vencimento ON mensalidades(vencimento);
CREATE INDEX idx_treinos_professor_id ON treinos(professor_id);
CREATE INDEX idx_treinos_aluno_id ON treinos(aluno_id);
CREATE INDEX idx_avaliacoes_aluno_id ON avaliacoes(aluno_id);
```

---

## 📋 Checklist de Migração

- [ ] Criar projeto Supabase
- [ ] Executar scripts SQL (tabelas + RLS)
- [ ] Configurar variáveis de ambiente
- [ ] Instalar dependências (@supabase/*)
- [ ] Atualizar auth-context.tsx para Supabase Auth
- [ ] Migrar componentes para SWR + Supabase client
- [ ] Testar CRUD em todas as páginas
- [ ] Configurar backups automáticos
- [ ] Implementar rate limiting
- [ ] Testes e2e com Supabase
- [ ] Deploy para produção

---

## 🆘 Troubleshooting

### Error: "RLS policy missing"
→ Certifique-se que RLS está habilitado e as políticas foram criadas

### Error: "Row not found"
→ Verifique se o RLS está bloqueando o acesso. Use `EXPLAIN ANALYZE` para debugar

### Slow queries
→ Crie índices nas colunas usadas em `WHERE`, `JOIN` e `ORDER BY`

### Connection timeout
→ Verifique se a URL do Supabase está correta e se o IP está na whitelist

---

## 📚 Recursos

- [Supabase Docs](https://supabase.com/docs)
- [Supabase Auth](https://supabase.com/docs/guides/auth)
- [RLS Examples](https://supabase.com/docs/guides/auth/row-level-security)
- [JavaScript Client](https://supabase.com/docs/reference/javascript/introduction)

---

**Próximo passo**: Após completar a Fase 2, passamos para Fase 3 (Recursos Avançados) ou Fase 4 (Mobile)
