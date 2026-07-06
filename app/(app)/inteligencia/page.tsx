'use client'

import { PageHeader } from '@/components/layout/page-header'
import { MockTag } from '@/components/shared/mock-tag'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import {
  desafios,
  equipamentos,
  getAluno,
  indicacoes,
  sugestoesIA,
} from '@/lib/mock-data'
import { Brain, Gift, Trophy, Watch, Wrench, Sparkles } from 'lucide-react'
import { toast } from 'sonner'

const tipoSugestaoLabel = {
  novo_treino: 'Novo treino',
  ajuste_carga: 'Ajuste de carga',
  descanso: 'Descanso',
}

export default function InteligenciaPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Inteligência" description="IA para treinos, gamificação, indicações, wearables e manutenção">
        <MockTag />
      </PageHeader>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="border border-border shadow-none">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2"><Brain className="size-4" /> Sugestões de IA</CardTitle>
            <CardDescription>Montagem e ajuste automático de treinos conforme evolução</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {sugestoesIA.map((s) => {
              const aluno = getAluno(s.alunoId)
              return (
                <div key={s.id} className="rounded-md border p-3 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-medium">{s.titulo}</p>
                      <p className="text-xs text-muted-foreground">{aluno?.nome} · {tipoSugestaoLabel[s.tipo]}</p>
                    </div>
                    <Badge variant="outline">{s.confianca}%</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{s.descricao}</p>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="h-7 text-xs" onClick={() => toast.success('Sugestão aplicada (mock)')}>Aplicar</Button>
                    <Button size="sm" variant="ghost" className="h-7 text-xs">Ignorar</Button>
                  </div>
                </div>
              )
            })}
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card className="border border-border shadow-none">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2"><Trophy className="size-4" /> Desafios e ranking</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {desafios.map((d) => (
                <div key={d.id} className="flex items-center justify-between rounded-md border p-3">
                  <div>
                    <p className="text-sm font-medium">{d.titulo}</p>
                    <p className="text-xs text-muted-foreground">{d.participantes} participantes · Prêmio: {d.premio}</p>
                  </div>
                  <Badge variant="secondary">Ativo</Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border border-border shadow-none">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2"><Gift className="size-4" /> Programa de indicação</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader><TableRow><TableHead>Indicador</TableHead><TableHead>Indicado</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
                <TableBody>
                  {indicacoes.map((i) => (
                    <TableRow key={i.id}>
                      <TableCell>{getAluno(i.indicadorId)?.nome}</TableCell>
                      <TableCell>{i.indicadoNome}</TableCell>
                      <TableCell><Badge variant="outline">{i.status}</Badge></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="border border-border shadow-none">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2"><Watch className="size-4" /> Wearables conectados</CardTitle>
            <CardDescription>Garmin, Apple Watch e similares</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { aluno: 'Ana Beatriz Souza', device: 'Apple Watch Series 9', sync: 'Há 2h', freq: 142 },
              { aluno: 'Bruno Ferreira Lima', device: 'Garmin Forerunner 265', sync: 'Há 5h', freq: 128 },
              { aluno: 'Isabela Moraes Cunha', device: 'Apple Watch SE', sync: 'Há 1h', freq: 156 },
            ].map((w) => (
              <div key={w.aluno} className="flex items-center justify-between rounded-md border p-3 text-sm">
                <div>
                  <p className="font-medium">{w.aluno}</p>
                  <p className="text-xs text-muted-foreground">{w.device} · Sync {w.sync}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">Freq. cardíaca</p>
                  <p className="font-medium">{w.freq} bpm</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border border-border shadow-none">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2"><Wrench className="size-4" /> Manutenção de equipamentos</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader><TableRow><TableHead>Equipamento</TableHead><TableHead>Status</TableHead><TableHead>Próxima</TableHead><TableHead>Uso</TableHead></TableRow></TableHeader>
              <TableBody>
                {equipamentos.map((e) => (
                  <TableRow key={e.id}>
                    <TableCell>
                      <p className="font-medium text-sm">{e.nome}</p>
                      <p className="text-xs text-muted-foreground">{e.local}</p>
                    </TableCell>
                    <TableCell>
                      <Badge variant={e.status === 'operacional' ? 'secondary' : e.status === 'manutencao' ? 'default' : 'destructive'}>
                        {e.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm">{new Date(e.proximaManutencao).toLocaleDateString('pt-BR')}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{e.horasUso}h</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <Card className="border border-dashed border-primary/30 bg-primary/5 shadow-none">
        <CardContent className="flex items-center gap-4 py-4">
          <Sparkles className="size-5 text-primary shrink-0" />
          <div className="flex-1">
            <p className="text-sm font-medium">Gerar treino com IA</p>
            <p className="text-xs text-muted-foreground">Informe objetivo, nível e disponibilidade — a IA monta um programa personalizado em segundos.</p>
          </div>
          <Button onClick={() => toast.info('Gerador de treinos IA (mock)')}>Experimentar</Button>
        </CardContent>
      </Card>
    </div>
  )
}
