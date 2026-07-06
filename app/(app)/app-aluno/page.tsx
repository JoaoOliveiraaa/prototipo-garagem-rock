'use client'

import { PageHeader } from '@/components/layout/page-header'
import { MockTag } from '@/components/shared/mock-tag'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { getTreinosAluno, mensalidades } from '@/lib/mock-data'
import {
  Bell,
  Calendar,
  ChevronRight,
  CreditCard,
  Dumbbell,
  Home,
  MessageCircle,
  User,
} from 'lucide-react'

const alunoMock = { nome: 'Ana Beatriz Souza', plano: 'Mensal' }
const treinos = getTreinosAluno('alu-1')
const mensalidade = mensalidades.find((m) => m.alunoId === 'alu-1' && m.status === 'pendente')

const aulas = [
  { dia: 'Ter', hora: '07:00', tipo: 'Funcional', vaga: true },
  { dia: 'Qui', hora: '18:30', tipo: 'Spinning', vaga: false },
  { dia: 'Sex', hora: '19:00', tipo: 'Yoga', vaga: true },
]

const notificacoes = [
  { titulo: 'Treino atualizado', desc: 'Seu professor ajustou a carga do supino.', hora: '2h' },
  { titulo: 'Mensalidade vence em 3 dias', desc: 'R$ 129,90 — pague via Pix.', hora: '1d' },
  { titulo: 'Aula confirmada', desc: 'Funcional terça 07h.', hora: '2d' },
]

const mensagens = [
  { de: 'Prof. Ricardo', msg: 'Ana, aumente 2,5kg no supino na próxima sessão.', hora: '10:30' },
  { de: 'Recepção', msg: 'Sua avaliação física está agendada para sexta.', hora: 'Ontem' },
]

export default function AppAlunoPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="App do aluno" description="Prévia do aplicativo mobile — treinos, pagamentos, aulas e chat">
        <MockTag />
      </PageHeader>

      <div className="flex justify-center">
        <div className="w-full max-w-sm">
          {/* Frame do celular */}
          <div className="rounded-[2rem] border-[6px] border-stone-800 bg-stone-900 p-2 shadow-xl">
            <div className="rounded-[1.5rem] bg-background overflow-hidden min-h-[640px] flex flex-col">
              {/* Status bar mock */}
              <div className="flex items-center justify-between px-5 pt-3 pb-1 text-[10px] text-muted-foreground">
                <span>09:41</span>
                <div className="w-20 h-5 rounded-full bg-stone-900 mx-auto" />
                <span>100%</span>
              </div>

              {/* Header app */}
              <div className="px-5 py-3 border-b">
                <p className="text-xs text-muted-foreground">Olá,</p>
                <p className="font-semibold">{alunoMock.nome.split(' ')[0]}</p>
              </div>

              <Tabs defaultValue="home" className="flex-1 flex flex-col">
                <TabsContent value="home" className="flex-1 px-4 py-3 space-y-3 mt-0">
                  <Card className="border-0 bg-primary text-primary-foreground shadow-none">
                    <CardContent className="p-4">
                      <p className="text-xs opacity-80">Treino de hoje</p>
                      <p className="font-semibold mt-1">Treino A — Peito e Tríceps</p>
                      <p className="text-xs opacity-80 mt-1">5 exercícios · ~45 min</p>
                      <Button size="sm" variant="secondary" className="mt-3 h-7 text-xs">Iniciar treino</Button>
                    </CardContent>
                  </Card>
                  {mensalidade && (
                    <Card className="border border-border shadow-none">
                      <CardContent className="p-3 flex items-center justify-between">
                        <div>
                          <p className="text-xs text-muted-foreground">Próximo pagamento</p>
                          <p className="text-sm font-medium">R$ {mensalidade.valor.toFixed(2).replace('.', ',')}</p>
                        </div>
                        <Button size="sm" className="h-7 text-xs">Pagar Pix</Button>
                      </CardContent>
                    </Card>
                  )}
                  <p className="text-xs font-medium text-muted-foreground pt-1">Próximas aulas</p>
                  {aulas.slice(0, 2).map((a) => (
                    <div key={a.dia + a.hora} className="flex items-center justify-between rounded-md border p-3 text-sm">
                      <div><p className="font-medium">{a.tipo}</p><p className="text-xs text-muted-foreground">{a.dia} {a.hora}</p></div>
                      <Badge variant={a.vaga ? 'secondary' : 'outline'}>{a.vaga ? 'Vaga' : 'Lotado'}</Badge>
                    </div>
                  ))}
                </TabsContent>

                <TabsContent value="treinos" className="flex-1 px-4 py-3 space-y-3 mt-0">
                  {treinos.map((t) => (
                    <div key={t.id} className="rounded-md border p-3">
                      <p className="font-medium text-sm">{t.nome}</p>
                      <p className="text-xs text-muted-foreground mt-1">{t.divisoes.length} divisões</p>
                      <Button variant="ghost" size="sm" className="h-7 mt-2 p-0 text-xs text-primary">Ver exercícios <ChevronRight className="size-3 ml-1" /></Button>
                    </div>
                  ))}
                </TabsContent>

                <TabsContent value="aulas" className="flex-1 px-4 py-3 space-y-2 mt-0">
                  {aulas.map((a) => (
                    <div key={a.dia + a.hora} className="flex items-center justify-between rounded-md border p-3 text-sm">
                      <div className="flex items-center gap-2"><Calendar className="size-4 text-muted-foreground" /><div><p className="font-medium">{a.tipo}</p><p className="text-xs text-muted-foreground">{a.dia} · {a.hora}</p></div></div>
                      <Button size="sm" variant="outline" className="h-7 text-xs" disabled={!a.vaga}>Agendar</Button>
                    </div>
                  ))}
                </TabsContent>

                <TabsContent value="pagamentos" className="flex-1 px-4 py-3 space-y-2 mt-0">
                  {mensalidades.filter(m => m.alunoId === 'alu-1').map((m) => (
                    <div key={m.id} className="flex items-center justify-between rounded-md border p-3 text-sm">
                      <div><p className="font-medium">{m.competencia}</p><p className="text-xs text-muted-foreground">Venc. {new Date(m.vencimento).toLocaleDateString('pt-BR')}</p></div>
                      <div className="text-right"><p className="font-medium">R$ {m.valor.toFixed(2).replace('.', ',')}</p><Badge variant={m.status === 'pago' ? 'secondary' : 'outline'} className="text-[10px]">{m.status}</Badge></div>
                    </div>
                  ))}
                </TabsContent>

                <TabsContent value="chat" className="flex-1 px-4 py-3 space-y-3 mt-0">
                  {mensagens.map((m) => (
                    <div key={m.de} className="rounded-md border p-3">
                      <div className="flex justify-between text-xs text-muted-foreground mb-1"><span>{m.de}</span><span>{m.hora}</span></div>
                      <p className="text-sm">{m.msg}</p>
                    </div>
                  ))}
                  <div className="flex gap-2 mt-auto">
                    <input className="flex-1 rounded-md border bg-muted/50 px-3 py-2 text-sm" placeholder="Mensagem..." readOnly />
                    <Button size="icon" className="size-9 shrink-0"><MessageCircle className="size-4" /></Button>
                  </div>
                </TabsContent>

                <TabsContent value="perfil" className="flex-1 px-4 py-3 space-y-3 mt-0">
                  <div className="text-center py-4">
                    <div className="size-16 rounded-full bg-muted mx-auto flex items-center justify-center text-lg font-medium">AB</div>
                    <p className="font-semibold mt-2">{alunoMock.nome}</p>
                    <p className="text-xs text-muted-foreground">Plano {alunoMock.plano}</p>
                  </div>
                  {notificacoes.map((n) => (
                    <div key={n.titulo} className="flex gap-2 rounded-md border p-3">
                      <Bell className="size-4 text-primary shrink-0 mt-0.5" />
                      <div><p className="text-sm font-medium">{n.titulo}</p><p className="text-xs text-muted-foreground">{n.desc}</p></div>
                    </div>
                  ))}
                </TabsContent>

                {/* Bottom nav */}
                <TabsList className="mt-auto rounded-none border-t bg-background h-14 p-0 grid grid-cols-5">
                  <TabsTrigger value="home" className="flex-col gap-0.5 h-full rounded-none data-active:shadow-none"><Home className="size-4" /><span className="text-[10px]">Início</span></TabsTrigger>
                  <TabsTrigger value="treinos" className="flex-col gap-0.5 h-full rounded-none data-active:shadow-none"><Dumbbell className="size-4" /><span className="text-[10px]">Treinos</span></TabsTrigger>
                  <TabsTrigger value="aulas" className="flex-col gap-0.5 h-full rounded-none data-active:shadow-none"><Calendar className="size-4" /><span className="text-[10px]">Aulas</span></TabsTrigger>
                  <TabsTrigger value="pagamentos" className="flex-col gap-0.5 h-full rounded-none data-active:shadow-none"><CreditCard className="size-4" /><span className="text-[10px]">Pagar</span></TabsTrigger>
                  <TabsTrigger value="chat" className="flex-col gap-0.5 h-full rounded-none data-active:shadow-none"><MessageCircle className="size-4" /><span className="text-[10px]">Chat</span></TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </div>
          <p className="text-center text-xs text-muted-foreground mt-4">Prévia estática — app nativo na fase de produção</p>
        </div>
      </div>
    </div>
  )
}
