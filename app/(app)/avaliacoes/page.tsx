'use client'

import { useState } from 'react'
import { PageHeader } from '@/components/layout/page-header'
import { MockTag } from '@/components/shared/mock-tag'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  avaliacoes as avaliacoesMock,
  fotosEvolucao,
  getAluno,
  getAvaliacoesAluno,
  getProfessor,
} from '@/lib/mock-data'
import { Avaliacao } from '@/lib/types'
import { AvaliacaoDialog } from '@/components/dialogs/avaliacao-dialog'
import { Line, LineChart, CartesianGrid, XAxis, YAxis, Bar, BarChart } from 'recharts'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import { Camera, Plus, Edit, Trash2 } from 'lucide-react'
import { toast } from 'sonner'

export default function EvaluationsPage() {
  const [evaluations, setEvaluations] = useState<Avaliacao[]>(avaliacoesMock)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingAvaliacao, setEditingAvaliacao] = useState<Avaliacao | undefined>()

  const comparacaoIsabela = getAvaliacoesAluno('alu-9').sort((a, b) => a.data.localeCompare(b.data))

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <PageHeader title="Avaliações físicas" description="Bioimpedância, medidas corporais, fotos e gráficos">
          <MockTag />
        </PageHeader>
        <Button onClick={() => { setEditingAvaliacao(undefined); setDialogOpen(true) }}>
          <Plus className="mr-2 size-4" /> Nova avaliação
        </Button>
      </div>

      <Tabs defaultValue="avaliacoes">
        <TabsList variant="line" className="w-full justify-start border-b rounded-none bg-transparent p-0 h-auto gap-4 flex-wrap">
          <TabsTrigger value="avaliacoes" className="rounded-none px-0 pb-2">Registros</TabsTrigger>
          <TabsTrigger value="bio" className="rounded-none px-0 pb-2">Bioimpedância</TabsTrigger>
          <TabsTrigger value="fotos" className="rounded-none px-0 pb-2">Fotos de evolução</TabsTrigger>
          <TabsTrigger value="graficos" className="rounded-none px-0 pb-2">Comparação</TabsTrigger>
        </TabsList>

        <TabsContent value="avaliacoes" className="mt-4">
          <div className="grid gap-4 md:grid-cols-2">
            {evaluations.map((av) => {
              const aluno = getAluno(av.alunoId)
              const prof = getProfessor(av.avaliadorId)
              return (
                <Card key={av.id} className="border border-border shadow-none">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">{aluno?.nome}</CardTitle>
                    <CardDescription>{new Date(av.data).toLocaleDateString('pt-BR')} · {prof?.nome}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-4 gap-2 text-sm mb-4">
                      <div><p className="text-xs text-muted-foreground">Peso</p><p className="font-medium">{av.pesoKg} kg</p></div>
                      <div><p className="text-xs text-muted-foreground">IMC</p><p className="font-medium">{av.imc}</p></div>
                      <div><p className="text-xs text-muted-foreground">Gordura</p><p className="font-medium">{av.percentualGordura}%</p></div>
                      <div><p className="text-xs text-muted-foreground">Massa magra</p><p className="font-medium">{av.massaMagraKg} kg</p></div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="flex-1" onClick={() => { setEditingAvaliacao(av); setDialogOpen(true) }}><Edit className="mr-1 size-3" /> Editar</Button>
                      <Button size="sm" variant="outline" onClick={() => { setEvaluations(evaluations.filter(e => e.id !== av.id)); toast.success('Removida') }}><Trash2 className="size-3" /></Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="bio" className="mt-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {evaluations.map((av) => {
              const aluno = getAluno(av.alunoId)
              return (
                <Card key={av.id} className="border border-border shadow-none">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">{aluno?.nome}</CardTitle>
                    <CardDescription>Bioimpedância · {new Date(av.data).toLocaleDateString('pt-BR')}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between text-sm"><span className="text-muted-foreground">% Gordura</span><span className="font-semibold">{av.percentualGordura}%</span></div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden"><div className="h-full bg-amber-500 rounded-full" style={{ width: `${av.percentualGordura}%` }} /></div>
                    <div className="flex justify-between text-sm"><span className="text-muted-foreground">Massa magra</span><span className="font-semibold">{av.massaMagraKg} kg</span></div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden"><div className="h-full bg-emerald-500 rounded-full" style={{ width: `${(av.massaMagraKg / av.pesoKg) * 100}%` }} /></div>
                    <div className="grid grid-cols-3 gap-2 pt-2 text-xs">
                      <div className="rounded border p-2 text-center"><p className="text-muted-foreground">Cintura</p><p className="font-medium">{av.circunferencias.cintura} cm</p></div>
                      <div className="rounded border p-2 text-center"><p className="text-muted-foreground">Quadril</p><p className="font-medium">{av.circunferencias.quadril} cm</p></div>
                      <div className="rounded border p-2 text-center"><p className="text-muted-foreground">Braço</p><p className="font-medium">{av.circunferencias.bracoDireito} cm</p></div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="fotos" className="mt-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {fotosEvolucao.map((foto) => {
              const aluno = getAluno(foto.alunoId)
              return (
                <Card key={foto.id} className="border border-border shadow-none overflow-hidden">
                  <div className="aspect-[3/4] bg-muted flex items-center justify-center">
                    <Camera className="size-8 text-muted-foreground/40" />
                  </div>
                  <CardContent className="pt-3 pb-3">
                    <p className="text-sm font-medium">{aluno?.nome}</p>
                    <p className="text-xs text-muted-foreground">{foto.angulo} · {new Date(foto.data).toLocaleDateString('pt-BR')}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="graficos" className="mt-4 space-y-4">
          <Card className="border border-border shadow-none">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Isabela Cunha — evolução (2 meses)</CardTitle>
              <CardDescription>Comparação automática entre avaliações</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={{}} className="h-56 w-full">
                <LineChart data={comparacaoIsabela.map((a) => ({
                  data: new Date(a.data).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' }),
                  peso: a.pesoKg,
                  gordura: a.percentualGordura,
                  cintura: a.circunferencias.cintura,
                }))}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="data" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis fontSize={12} tickLine={false} axisLine={false} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line type="monotone" dataKey="peso" stroke="var(--primary)" strokeWidth={2} name="Peso (kg)" />
                  <Line type="monotone" dataKey="gordura" stroke="#d97706" strokeWidth={2} name="% Gordura" />
                  <Line type="monotone" dataKey="cintura" stroke="#16a34a" strokeWidth={2} name="Cintura (cm)" />
                </LineChart>
              </ChartContainer>
            </CardContent>
          </Card>
          <Card className="border border-border shadow-none">
            <CardHeader className="pb-2"><CardTitle className="text-base">Medidas corporais — comparativo</CardTitle></CardHeader>
            <CardContent>
              <ChartContainer config={{}} className="h-48 w-full">
                <BarChart data={comparacaoIsabela.map((a, i) => ({
                  avaliacao: i === 0 ? 'Inicial' : 'Atual',
                  cintura: a.circunferencias.cintura,
                  quadril: a.circunferencias.quadril,
                  braco: a.circunferencias.bracoDireito,
                }))}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="avaliacao" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis fontSize={12} tickLine={false} axisLine={false} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="cintura" fill="var(--primary)" radius={[3, 3, 0, 0]} name="Cintura" />
                  <Bar dataKey="quadril" fill="#d97706" radius={[3, 3, 0, 0]} name="Quadril" />
                  <Bar dataKey="braco" fill="#16a34a" radius={[3, 3, 0, 0]} name="Braço" />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <AvaliacaoDialog open={dialogOpen} onOpenChange={setDialogOpen} avaliacao={editingAvaliacao} onSave={(av) => {
        if (editingAvaliacao) { setEvaluations(evaluations.map(e => e.id === av.id ? av : e)); toast.success('Atualizada') }
        else { setEvaluations([...evaluations, av]); toast.success('Adicionada') }
      }} />
    </div>
  )
}
