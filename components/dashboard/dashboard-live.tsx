'use client'

import { Activity, Clock, Users } from 'lucide-react'
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import { Badge } from '@/components/ui/badge'
import { ocupacaoTempoReal, registrosAcesso, sugestoesIA } from '@/lib/mock-data'
import { getAluno } from '@/lib/mock-data'

export function DashboardLive() {
  const ocupacaoAtual = ocupacaoTempoReal.find((o) => o.hora === '07h') ?? ocupacaoTempoReal[1]
  const percentual = Math.round((ocupacaoAtual.ocupacao / ocupacaoAtual.capacidade) * 100)
  const ultimosAcessos = registrosAcesso.slice(0, 5)

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card className="border border-border shadow-none lg:col-span-1">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-medium">Ocupação agora</CardTitle>
            <Badge variant="outline" className="gap-1 font-normal">
              <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
              ao vivo
            </Badge>
          </div>
          <CardDescription>Capacidade da unidade</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-end gap-2">
            <span className="text-4xl font-semibold tabular-nums">{percentual}%</span>
            <span className="mb-1 text-sm text-muted-foreground">
              {ocupacaoAtual.ocupacao}/{ocupacaoAtual.capacidade} pessoas
            </span>
          </div>
          <div className="h-2 rounded-full bg-muted overflow-hidden">
            <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${percentual}%` }} />
          </div>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><Clock className="size-3" /> Pico: 18h–19h</span>
            <span className="flex items-center gap-1"><Users className="size-3" /> 71 pessoas</span>
          </div>
        </CardContent>
      </Card>

      <Card className="border border-border shadow-none lg:col-span-1">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-medium">Últimos acessos</CardTitle>
          <CardDescription>Catraca e reconhecimento facial</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {ultimosAcessos.map((acesso) => {
              const aluno = getAluno(acesso.alunoId)
              return (
                <li key={acesso.id} className="flex items-center justify-between text-sm">
                  <span className="truncate">{aluno?.nome ?? '—'}</span>
                  <Badge variant={acesso.liberado ? 'secondary' : 'destructive'} className="text-[10px] font-normal shrink-0">
                    {acesso.liberado ? 'Liberado' : 'Bloqueado'}
                  </Badge>
                </li>
              )
            })}
          </ul>
        </CardContent>
      </Card>

      <Card className="border border-border shadow-none lg:col-span-1">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-medium">Sugestões da IA</CardTitle>
          <CardDescription>Recomendações recentes</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {sugestoesIA.slice(0, 3).map((s) => {
              const aluno = getAluno(s.alunoId)
              return (
                <li key={s.id} className="space-y-0.5">
                  <p className="text-sm font-medium leading-snug">{s.titulo}</p>
                  <p className="text-xs text-muted-foreground">{aluno?.nome} · {s.confianca}% confiança</p>
                </li>
              )
            })}
          </ul>
        </CardContent>
      </Card>

      <Card className="border border-border shadow-none lg:col-span-3">
        <CardHeader className="pb-2">
          <div className="flex items-center gap-2">
            <Activity className="size-4 text-muted-foreground" />
            <CardTitle className="text-base font-medium">Ocupação por horário</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <ChartContainer config={{}} className="h-48 w-full">
            <BarChart data={ocupacaoTempoReal} margin={{ top: 4, right: 4, bottom: 0, left: -16 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="hora" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis fontSize={12} tickLine={false} axisLine={false} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="ocupacao" fill="var(--primary)" radius={[3, 3, 0, 0]} name="Pessoas" />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}
