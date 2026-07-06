'use client'

import { use } from 'react'
import Link from 'next/link'
import {
  formatarData,
  formatarMoeda,
  getAluno,
  getAnamnese,
  getAvaliacoesAluno,
  getContratosAluno,
  getPlano,
  getPresencasAluno,
  getProfessor,
  getTreinosAluno,
  getExercicio,
} from '@/lib/mock-data'
import { PageHeader } from '@/components/layout/page-header'
import { MockTag } from '@/components/shared/mock-tag'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { StatusBadge } from '@/components/status-badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { ArrowLeft, CheckCircle2, FileSignature, Fingerprint, Mail, Phone, QrCode, ScanFace } from 'lucide-react'

interface StudentProfilePageProps {
  params: Promise<{ id: string }>
}

const metodoPresencaLabel = {
  qr_code: { label: 'QR Code', icone: QrCode },
  biometria: { label: 'Biometria', icone: Fingerprint },
  facial: { label: 'Facial', icone: ScanFace },
}

export default function StudentProfilePage({ params }: StudentProfilePageProps) {
  const { id } = use(params)
  const aluno = getAluno(id)
  const planoAtual = aluno ? getPlano(aluno.planoId) : null
  const anamnese = aluno ? getAnamnese(aluno.id) : null
  const contratosAluno = aluno ? getContratosAluno(aluno.id) : []
  const presencasAluno = aluno ? getPresencasAluno(aluno.id) : []
  const treinosAluno = aluno ? getTreinosAluno(aluno.id) : []
  const avaliacoesAluno = aluno ? getAvaliacoesAluno(aluno.id) : []

  if (!aluno) {
    return (
      <div className="space-y-6">
        <PageHeader title="Aluno não encontrado" description="Este cadastro não existe no sistema." />
        <Button variant="outline" render={<Link href="/alunos" />}>
          <ArrowLeft className="mr-2 size-4" /> Voltar
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <Button variant="ghost" size="icon" className="mt-1 shrink-0" render={<Link href="/alunos" />}>
            <ArrowLeft className="size-4" />
          </Button>
          <PageHeader title={aluno.nome} description="Cadastro completo, anamnese, contratos e presença">
            <MockTag />
          </PageHeader>
        </div>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row">
        <Card className="border border-border shadow-none lg:w-72 shrink-0">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center">
              <Avatar className="size-16 mb-3">
                <AvatarFallback className="text-lg bg-muted">
                  {aluno.nome.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                </AvatarFallback>
              </Avatar>
              <StatusBadge status={aluno.status} className="mb-4" />
              <div className="w-full space-y-2 text-left text-sm">
                <p className="flex items-center gap-2 text-muted-foreground"><Mail className="size-3.5 shrink-0" />{aluno.email}</p>
                <p className="flex items-center gap-2 text-muted-foreground"><Phone className="size-3.5 shrink-0" />{aluno.telefone}</p>
              </div>
            </div>
            <div className="mt-4 space-y-2 border-t pt-4 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Plano</span><span>{planoAtual?.nome}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Valor</span><span>{planoAtual ? formatarMoeda(planoAtual.valor) : '—'}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Matrícula</span><span>{formatarData(aluno.dataMatricula)}</span></div>
            </div>
          </CardContent>
        </Card>

        <div className="flex-1 min-w-0">
          <Tabs defaultValue="geral">
            <TabsList variant="line" className="w-full justify-start border-b rounded-none bg-transparent p-0 h-auto gap-4">
              <TabsTrigger value="geral" className="rounded-none px-0 pb-2">Geral</TabsTrigger>
              <TabsTrigger value="anamnese" className="rounded-none px-0 pb-2">Anamnese / PAR-Q</TabsTrigger>
              <TabsTrigger value="contratos" className="rounded-none px-0 pb-2">Contratos</TabsTrigger>
              <TabsTrigger value="presenca" className="rounded-none px-0 pb-2">Presença</TabsTrigger>
              <TabsTrigger value="treinos" className="rounded-none px-0 pb-2">Treinos</TabsTrigger>
            </TabsList>

            <TabsContent value="geral" className="mt-4 space-y-4">
              <Card className="border border-border shadow-none">
                <CardHeader className="pb-2"><CardTitle className="text-base">Dados pessoais</CardTitle></CardHeader>
                <CardContent className="grid gap-3 sm:grid-cols-2 text-sm">
                  <div><span className="text-muted-foreground">CPF</span><p className="font-medium">{aluno.cpf}</p></div>
                  <div><span className="text-muted-foreground">Nascimento</span><p className="font-medium">{formatarData(aluno.dataNascimento)}</p></div>
                  {aluno.responsavelFinanceiro && (
                    <div className="sm:col-span-2"><span className="text-muted-foreground">Responsável</span><p className="font-medium">{aluno.responsavelFinanceiro}</p></div>
                  )}
                  {aluno.observacoes && (
                    <div className="sm:col-span-2"><span className="text-muted-foreground">Observações</span><p>{aluno.observacoes}</p></div>
                  )}
                </CardContent>
              </Card>
              {avaliacoesAluno.length > 0 && (
                <Card className="border border-border shadow-none">
                  <CardHeader className="pb-2"><CardTitle className="text-base">Última avaliação</CardTitle></CardHeader>
                  <CardContent className="grid grid-cols-4 gap-3 text-sm">
                    <div><p className="text-muted-foreground text-xs">Peso</p><p className="font-medium">{avaliacoesAluno.at(-1)?.pesoKg} kg</p></div>
                    <div><p className="text-muted-foreground text-xs">IMC</p><p className="font-medium">{avaliacoesAluno.at(-1)?.imc}</p></div>
                    <div><p className="text-muted-foreground text-xs">Gordura</p><p className="font-medium">{avaliacoesAluno.at(-1)?.percentualGordura}%</p></div>
                    <div><p className="text-muted-foreground text-xs">Massa magra</p><p className="font-medium">{avaliacoesAluno.at(-1)?.massaMagraKg} kg</p></div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="anamnese" className="mt-4">
              {anamnese ? (
                <Card className="border border-border shadow-none">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base">Anamnese e PAR-Q</CardTitle>
                      <Badge variant={anamnese.parqAprovado ? 'default' : 'secondary'}>
                        {anamnese.parqAprovado ? 'PAR-Q aprovado' : 'PAR-Q pendente'}
                      </Badge>
                    </div>
                    {anamnese.parqData && <CardDescription>Preenchido em {formatarData(anamnese.parqData)}</CardDescription>}
                  </CardHeader>
                  <CardContent className="grid gap-4 sm:grid-cols-2 text-sm">
                    <div><span className="text-muted-foreground">Objetivo</span><p className="font-medium">{anamnese.objetivo}</p></div>
                    <div><span className="text-muted-foreground">Frequência semanal</span><p className="font-medium">{anamnese.frequenciaSemanal}x</p></div>
                    <div><span className="text-muted-foreground">Pressão arterial</span><p className="font-medium">{anamnese.pressaoArterial ?? 'Não registrada'}</p></div>
                    <div><span className="text-muted-foreground">Medicamentos</span><p className="font-medium">{anamnese.medicamentos ?? 'Nenhum'}</p></div>
                    <div className="sm:col-span-2"><span className="text-muted-foreground">Lesões / histórico</span><p>{anamnese.lesoes ?? 'Nenhuma registrada'}</p></div>
                    {anamnese.restricoes.length > 0 && (
                      <div className="sm:col-span-2">
                        <span className="text-muted-foreground">Restrições</span>
                        <ul className="mt-1 list-disc pl-4">{anamnese.restricoes.map((r) => <li key={r}>{r}</li>)}</ul>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ) : (
                <Card className="border border-border shadow-none"><CardContent className="py-8 text-center text-muted-foreground text-sm">Anamnese não preenchida</CardContent></Card>
              )}
            </TabsContent>

            <TabsContent value="contratos" className="mt-4">
              <Card className="border border-border shadow-none">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center gap-2"><FileSignature className="size-4" /> Assinatura digital</CardTitle>
                  <CardDescription>Contratos e termos com assinatura eletrônica</CardDescription>
                </CardHeader>
                <CardContent>
                  {contratosAluno.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-4">Nenhum contrato</p>
                  ) : (
                    <Table>
                      <TableHeader><TableRow><TableHead>Documento</TableHead><TableHead>Status</TableHead><TableHead>Assinado em</TableHead><TableHead>Vencimento</TableHead></TableRow></TableHeader>
                      <TableBody>
                        {contratosAluno.map((c) => (
                          <TableRow key={c.id}>
                            <TableCell className="font-medium">{c.titulo}</TableCell>
                            <TableCell>
                              <Badge variant={c.status === 'assinado' ? 'default' : 'secondary'}>
                                {c.status === 'assinado' && <CheckCircle2 className="mr-1 size-3" />}
                                {c.status}
                              </Badge>
                            </TableCell>
                            <TableCell>{c.assinadoEm ? formatarData(c.assinadoEm) : '—'}</TableCell>
                            <TableCell>{formatarData(c.vencimento)}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="presenca" className="mt-4">
              <Card className="border border-border shadow-none">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Controle de presença</CardTitle>
                  <CardDescription>QR Code, biometria e reconhecimento facial</CardDescription>
                </CardHeader>
                <CardContent>
                  {presencasAluno.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-4">Sem registros</p>
                  ) : (
                    <Table>
                      <TableHeader><TableRow><TableHead>Data/Hora</TableHead><TableHead>Método</TableHead><TableHead>Local</TableHead></TableRow></TableHeader>
                      <TableBody>
                        {presencasAluno.map((p) => {
                          const metodo = metodoPresencaLabel[p.metodo]
                          const Icone = metodo.icone
                          return (
                            <TableRow key={p.id}>
                              <TableCell>{new Date(p.dataHora).toLocaleString('pt-BR')}</TableCell>
                              <TableCell><span className="flex items-center gap-1.5"><Icone className="size-3.5" />{metodo.label}</span></TableCell>
                              <TableCell className="text-muted-foreground">{p.local}</TableCell>
                            </TableRow>
                          )
                        })}
                      </TableBody>
                    </Table>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="treinos" className="mt-4 space-y-4">
              {treinosAluno.length === 0 ? (
                <Card className="border border-border shadow-none"><CardContent className="py-8 text-center text-muted-foreground text-sm">Nenhum treino prescrito</CardContent></Card>
              ) : (
                treinosAluno.map((treino) => {
                  const prof = getProfessor(treino.professorId)
                  return (
                    <Card key={treino.id} className="border border-border shadow-none">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-base">{treino.nome}</CardTitle>
                        <CardDescription>{treino.descricao} · Prof. {prof?.nome}</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {treino.divisoes.map((div) => (
                          <div key={div.id}>
                            <p className="text-sm font-medium mb-2">{div.nome}</p>
                            <div className="rounded-md border divide-y text-sm">
                              {div.exercicios.map((ex) => {
                                const exercicio = getExercicio(ex.exercicioId)
                                return (
                                  <div key={ex.ordem} className="flex justify-between px-3 py-2">
                                    <span>{exercicio?.nome}</span>
                                    <span className="text-muted-foreground">{ex.series}x{ex.repeticoes} {ex.carga && `@ ${ex.carga}`}</span>
                                  </div>
                                )
                              })}
                            </div>
                          </div>
                        ))}
                      </CardContent>
                    </Card>
                  )
                })
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
