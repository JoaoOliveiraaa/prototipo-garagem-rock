'use client'

import { PageHeader } from '@/components/layout/page-header'
import { MockTag } from '@/components/shared/mock-tag'
import { KpiCard } from '@/components/shared/kpi-card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { campanhasWhatsApp, leads } from '@/lib/mock-data'
import { MessageCircle, Target, TrendingUp, Users } from 'lucide-react'

const funilEtapas = [
  { etapa: 'Novos', status: 'novo' as const, cor: 'bg-stone-200 dark:bg-stone-700' },
  { etapa: 'Contato', status: 'contato' as const, cor: 'bg-stone-300 dark:bg-stone-600' },
  { etapa: 'Visita', status: 'visita' as const, cor: 'bg-orange-200 dark:bg-orange-900' },
  { etapa: 'Proposta', status: 'proposta' as const, cor: 'bg-orange-300 dark:bg-orange-800' },
  { etapa: 'Convertido', status: 'convertido' as const, cor: 'bg-emerald-200 dark:bg-emerald-900' },
]

const statusLabel: Record<string, string> = {
  novo: 'Novo', contato: 'Em contato', visita: 'Visita agendada',
  proposta: 'Proposta enviada', convertido: 'Convertido', perdido: 'Perdido',
}

export default function CrmPage() {
  const convertidos = leads.filter((l) => l.status === 'convertido').length
  const taxaConversao = Math.round((convertidos / leads.length) * 100)

  return (
    <div className="space-y-6">
      <PageHeader title="CRM & Vendas" description="Leads, funil de vendas, follow-up e campanhas de WhatsApp">
        <MockTag />
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard titulo="Leads ativos" valor={String(leads.filter(l => l.status !== 'perdido' && l.status !== 'convertido').length)} icone={Users} />
        <KpiCard titulo="Convertidos" valor={String(convertidos)} variacao={`${taxaConversao}%`} positiva detalhe="taxa de conversão" icone={TrendingUp} />
        <KpiCard titulo="Follow-ups hoje" valor={String(leads.filter(l => l.proximoFollowUp === '2026-07-06' || l.proximoFollowUp === '2026-07-07').length)} icone={Target} />
        <KpiCard titulo="Campanhas ativas" valor={String(campanhasWhatsApp.filter(c => c.status === 'ativa').length)} icone={MessageCircle} />
      </div>

      <Card className="border border-border shadow-none">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Funil de vendas</CardTitle>
          <CardDescription>Conversão de visitas em matrículas</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-1 h-16 items-end">
            {funilEtapas.map((f) => {
              const count = leads.filter((l) => l.status === f.status).length
              const max = Math.max(...funilEtapas.map((e) => leads.filter((l) => l.status === e.status).length), 1)
              return (
                <div key={f.etapa} className="flex-1 flex flex-col items-center gap-1">
                  <div className={`w-full rounded-t ${f.cor} transition-all`} style={{ height: `${Math.max((count / max) * 100, 15)}%` }} />
                  <span className="text-xs font-medium">{count}</span>
                  <span className="text-[10px] text-muted-foreground">{f.etapa}</span>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="border border-border shadow-none">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Leads</CardTitle>
            <CardDescription>Controle e follow-up</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader><TableRow><TableHead>Nome</TableHead><TableHead>Origem</TableHead><TableHead>Status</TableHead><TableHead>Próximo contato</TableHead></TableRow></TableHeader>
              <TableBody>
                {leads.map((l) => (
                  <TableRow key={l.id}>
                    <TableCell>
                      <div><p className="font-medium">{l.nome}</p><p className="text-xs text-muted-foreground">{l.interesse}</p></div>
                    </TableCell>
                    <TableCell className="text-sm">{l.origem}</TableCell>
                    <TableCell><Badge variant="outline">{statusLabel[l.status]}</Badge></TableCell>
                    <TableCell className="text-sm">{l.proximoFollowUp ? new Date(l.proximoFollowUp).toLocaleDateString('pt-BR') : '—'}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="border border-border shadow-none">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Campanhas WhatsApp</CardTitle>
            <CardDescription>Automação de mensagens e cobranças</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {campanhasWhatsApp.map((c) => (
              <div key={c.id} className="rounded-md border p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-sm">{c.nome}</p>
                  <Badge variant={c.status === 'ativa' ? 'default' : 'secondary'}>{c.status}</Badge>
                </div>
                <div className="grid grid-cols-3 gap-2 text-xs text-center">
                  <div><p className="text-muted-foreground">Enviados</p><p className="font-semibold">{c.enviados}</p></div>
                  <div><p className="text-muted-foreground">Respondidos</p><p className="font-semibold">{c.respondidos}</p></div>
                  <div><p className="text-muted-foreground">Convertidos</p><p className="font-semibold text-emerald-600">{c.convertidos}</p></div>
                </div>
                <Button size="sm" variant="outline" className="w-full">Ver detalhes</Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
