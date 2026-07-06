import { CircleAlert, DollarSign, UserPlus, Users } from 'lucide-react'
import { KpiCard } from '@/components/shared/kpi-card'
import { metricasRelatorio } from '@/lib/mock-data'

const estatisticas = [
  {
    titulo: 'Alunos ativos',
    valor: String(metricasRelatorio.alunosAtivos),
    variacao: '+5,2%',
    positiva: true,
    detalhe: 'vs. mês anterior',
    icone: Users,
  },
  {
    titulo: 'Novas matrículas',
    valor: String(metricasRelatorio.novosAlunos),
    variacao: '+8,3%',
    positiva: true,
    detalhe: 'em julho',
    icone: UserPlus,
  },
  {
    titulo: 'Receita do mês',
    valor: 'R$ 12.440',
    variacao: '+12,1%',
    positiva: true,
    detalhe: 'projeção: R$ 39.800',
    icone: DollarSign,
  },
  {
    titulo: 'Inadimplentes',
    valor: '3',
    variacao: '-1',
    positiva: true,
    detalhe: 'R$ 359,70 em atraso',
    icone: CircleAlert,
  },
]

export function StatCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {estatisticas.map((stat) => (
        <KpiCard key={stat.titulo} {...stat} />
      ))}
    </div>
  )
}
