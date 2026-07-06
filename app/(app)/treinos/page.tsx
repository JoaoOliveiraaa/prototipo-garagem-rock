'use client'

import { useState } from 'react'
import { PageHeader } from '@/components/layout/page-header'
import { MockTag } from '@/components/shared/mock-tag'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import {
  evolucaoCargas,
  exercicios as exerciciosMock,
  getAluno,
  getExercicio,
  getProfessor,
  getTreinosAluno,
  gruposMuscularesLabel,
  treinos,
} from '@/lib/mock-data'
import { Exercicio } from '@/lib/types'
import { ExercicioDialog } from '@/components/dialogs/exercicio-dialog'
import { Line, LineChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import { Plus, Play, Edit, Trash2 } from 'lucide-react'
import { toast } from 'sonner'

const dificuldades = ['iniciante', 'intermediario', 'avancado'] as const

function getDificuldade(ex: Exercicio) {
  return ex.dificuldade ?? dificuldades[ex.id.charCodeAt(ex.id.length - 1) % 3]
}

export default function TreinosPage() {
  const [exercises, setExercises] = useState<Exercicio[]>(exerciciosMock)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingExercicio, setEditingExercicio] = useState<Exercicio | undefined>()

  const evolucaoAna = evolucaoCargas.filter((e) => e.alunoId === 'alu-1' && e.exercicioId === 'exe-1')

  return (
    <div className="space-y-6">
      <PageHeader title="Treinos" description="Prescrição, biblioteca de exercícios e evolução de carga">
        <MockTag />
      </PageHeader>

      <Tabs defaultValue="prescricao">
        <TabsList variant="line" className="w-full justify-start border-b rounded-none bg-transparent p-0 h-auto gap-4">
          <TabsTrigger value="prescricao" className="rounded-none px-0 pb-2">Prescrições</TabsTrigger>
          <TabsTrigger value="biblioteca" className="rounded-none px-0 pb-2">Biblioteca</TabsTrigger>
          <TabsTrigger value="evolucao" className="rounded-none px-0 pb-2">Evolução de carga</TabsTrigger>
        </TabsList>

        <TabsContent value="prescricao" className="mt-4 space-y-4">
          {treinos.map((treino) => {
            const aluno = treino.alunoId ? getAluno(treino.alunoId) : null
            const prof = getProfessor(treino.professorId)
            return (
              <Card key={treino.id} className="border border-border shadow-none">
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-base">{treino.nome}</CardTitle>
                      <CardDescription>
                        {aluno ? aluno.nome : 'Modelo/template'} · {prof?.nome}
                        {treino.alunoId && ` · ${getTreinosAluno(treino.alunoId).length > 0 ? 'Ativo' : ''}`}
                      </CardDescription>
                    </div>
                    {!treino.alunoId && <Badge variant="outline">Template</Badge>}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {treino.divisoes.map((div) => (
                      <div key={div.id} className="rounded-md border p-3">
                        <p className="text-sm font-medium mb-2">{div.nome}</p>
                        <ul className="space-y-1 text-xs text-muted-foreground">
                          {div.exercicios.slice(0, 3).map((ex) => (
                            <li key={ex.ordem}>{getExercicio(ex.exercicioId)?.nome} — {ex.series}x{ex.repeticoes}</li>
                          ))}
                          {div.exercicios.length > 3 && <li>+{div.exercicios.length - 3} exercícios</li>}
                        </ul>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </TabsContent>

        <TabsContent value="biblioteca" className="mt-4 space-y-4">
          <div className="flex justify-end">
            <Button onClick={() => { setEditingExercicio(undefined); setDialogOpen(true) }}>
              <Plus className="mr-2 size-4" /> Novo exercício
            </Button>
          </div>
          <div className="rounded-lg border border-border bg-card">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Exercício</TableHead>
                  <TableHead>Grupo</TableHead>
                  <TableHead>Equipamento</TableHead>
                  <TableHead>Nível</TableHead>
                  <TableHead>Vídeo</TableHead>
                  <TableHead className="w-20"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {exercises.map((exercise) => (
                  <TableRow key={exercise.id}>
                    <TableCell className="font-medium">{exercise.nome}</TableCell>
                    <TableCell><Badge variant="secondary">{gruposMuscularesLabel[exercise.grupoMuscular]}</Badge></TableCell>
                    <TableCell className="text-muted-foreground text-sm">{exercise.equipamento}</TableCell>
                    <TableCell><Badge variant="outline">{getDificuldade(exercise)}</Badge></TableCell>
                    <TableCell>
                      <Button size="sm" variant="ghost" className="h-7 gap-1 text-xs" onClick={() => toast.info('Vídeo demonstrativo (mock)')}>
                        <Play className="size-3" /> Assistir
                      </Button>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button size="icon" variant="ghost" className="size-8" onClick={() => { setEditingExercicio(exercise); setDialogOpen(true) }}><Edit className="size-4" /></Button>
                        <Button size="icon" variant="ghost" className="size-8" onClick={() => { setExercises(exercises.filter(e => e.id !== exercise.id)); toast.success('Removido') }}><Trash2 className="size-4" /></Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <ExercicioDialog open={dialogOpen} onOpenChange={setDialogOpen} exercicio={editingExercicio} onSave={(ex) => {
            if (editingExercicio) { setExercises(exercises.map(e => e.id === ex.id ? ex : e)); toast.success('Atualizado') }
            else { setExercises([...exercises, ex]); toast.success('Adicionado') }
          }} />
        </TabsContent>

        <TabsContent value="evolucao" className="mt-4 space-y-4">
          <Card className="border border-border shadow-none">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Evolução — Ana Beatriz · Supino reto</CardTitle>
              <CardDescription>Progressão de carga ao longo do tempo</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={{}} className="h-48 w-full">
                <LineChart data={evolucaoAna.map((e) => ({ data: e.data.slice(5), carga: parseInt(e.carga) }))}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="data" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis fontSize={12} tickLine={false} axisLine={false} unit=" kg" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line type="monotone" dataKey="carga" stroke="var(--primary)" strokeWidth={2} dot={{ r: 4 }} name="Carga (kg)" />
                </LineChart>
              </ChartContainer>
            </CardContent>
          </Card>
          <div className="rounded-lg border border-border bg-card">
            <Table>
              <TableHeader><TableRow><TableHead>Aluno</TableHead><TableHead>Exercício</TableHead><TableHead>Data</TableHead><TableHead>Carga</TableHead><TableHead>Reps</TableHead></TableRow></TableHeader>
              <TableBody>
                {evolucaoCargas.map((e) => (
                  <TableRow key={e.id}>
                    <TableCell>{getAluno(e.alunoId)?.nome}</TableCell>
                    <TableCell>{getExercicio(e.exercicioId)?.nome}</TableCell>
                    <TableCell>{new Date(e.data).toLocaleDateString('pt-BR')}</TableCell>
                    <TableCell className="font-medium">{e.carga}</TableCell>
                    <TableCell className="text-muted-foreground">{e.repeticoes}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
