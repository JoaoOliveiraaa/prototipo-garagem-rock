'use client'

import { PageHeader } from '@/components/layout/page-header'
import { MockTag } from '@/components/shared/mock-tag'
import { KpiCard } from '@/components/shared/kpi-card'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Cell } from 'recharts'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import {
  evolucaoMatriculas,
  formatarMoeda,
  horariosPico,
  metricasRelatorio,
  receitaPorModalidade,
} from '@/lib/mock-data'
import { BarChart3, DollarSign, UserMinus, UserPlus, Users } from 'lucide-react'

const cores = ['#c2410c', '#d97706', '#16a34a', '#2563eb', '#7c3aed']

export default function RelatoriosPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Relatórios" description="Indicadores de performance da academia">
        <MockTag />
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <KpiCard titulo="Novos alunos" valor={String(metricasRelatorio.novosAlunos)} icone={UserPlus} variacao="+8%" positiva />
        <KpiCard titulo="Cancelamentos" valor={String(metricasRelatorio.cancelamentos)} icone={UserMinus} variacao="-33%" positiva />
        <KpiCard titulo="Retenção" valor={`${metricasRelatorio.taxaRetencao}%`} icone={BarChart3} />
        <KpiCard titulo="Ticket médio" valor={formatarMoeda(metricasRelatorio.ticketMedio)} icone={DollarSign} />
        <KpiCard titulo="Alunos ativos" valor={String(metricasRelatorio.alunosAtivos)} icone={Users} variacao="+5,2%" positiva />
        <KpiCard titulo="Receita total" valor={formatarMoeda(metricasRelatorio.receitaTotal)} detalhe="jul/2026" icone={DollarSign} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="border border-border shadow-none">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Matrículas vs cancelamentos</CardTitle>
            <CardDescription>Últimos 7 meses</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={{}} className="h-56 w-full">
              <BarChart data={evolucaoMatriculas}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="mes" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis fontSize={12} tickLine={false} axisLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="matriculas" fill="var(--primary)" radius={[3, 3, 0, 0]} name="Matrículas" />
                <Bar dataKey="cancelamentos" fill="var(--destructive)" radius={[3, 3, 0, 0]} name="Cancelamentos" />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="border border-border shadow-none">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Receita por modalidade</CardTitle>
            <CardDescription>Distribuição de faturamento</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={{}} className="h-56 w-full">
              <BarChart data={receitaPorModalidade} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `${v / 1000}k`} />
                <YAxis type="category" dataKey="modalidade" fontSize={11} tickLine={false} axisLine={false} width={90} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="receita" radius={[0, 3, 3, 0]} name="Receita">
                  {receitaPorModalidade.map((_, i) => <Cell key={i} fill={cores[i % cores.length]} />)}
                </Bar>
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="border border-border shadow-none">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Horários de maior movimento</CardTitle>
          <CardDescription>Acessos por dia e horário</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={{}} className="h-64 w-full">
            <BarChart data={horariosPico}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="dia" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis fontSize={12} tickLine={false} axisLine={false} />
              <ChartTooltip content={<ChartTooltipContent />} labelFormatter={(_, payload) => {
                const p = payload?.[0]?.payload
                return p ? `${p.dia} ${p.hora}` : ''
              }} />
              <Bar dataKey="acessos" fill="var(--primary)" radius={[3, 3, 0, 0]} name="Acessos" />
            </BarChart>
          </ChartContainer>
          <p className="text-xs text-muted-foreground mt-3">Pico: sábado 09h–10h e quarta 18h</p>
        </CardContent>
      </Card>
    </div>
  )
}
