'use client'

import { useState } from 'react' 
import { PageHeader } from '@/components/layout/page-header'
import { MockTag } from '@/components/shared/mock-tag'
import { KpiCard } from '@/components/shared/kpi-card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import {
  cobrancasAutomaticas,
  contasFinanceiras,
  formatarMoeda,
  getAluno,
  lancamentos,
  mensalidades,
  receitaMensal,
} from '@/lib/mock-data'
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import { CreditCard, Landmark, Receipt, TrendingDown, Wallet } from 'lucide-react'

export default function FinancePage() {
  const totalPago = mensalidades.filter((m) => m.status === 'pago').reduce((a, m) => a + m.valor, 0)
  const inadimplentes = mensalidades.filter((m) => m.status === 'atrasado')
  const valorInadimplente = inadimplentes.reduce((a, m) => a + m.valor, 0)
  const pendentes = mensalidades.filter((m) => m.status === 'pendente' || m.status === 'atrasado').reduce((a, m) => a + m.valor, 0)

  const metodoLabel = { pix: 'PIX', cartao: 'Cartão', boleto: 'Boleto' }
  const statusCobrancaLabel = { enviada: 'Enviada', paga: 'Paga', falhou: 'Falhou', agendada: 'Agendada' }

  return (
    <div className="space-y-6">
      <PageHeader title="Financeiro" description="Mensalidades, cobranças automáticas, fluxo de caixa e contas">
        <MockTag />
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard titulo="Recebido" valor={formatarMoeda(totalPago)} variacao="+8%" positiva detalhe="jul/2026" icone={Wallet} />
        <KpiCard titulo="Pendências" valor={formatarMoeda(pendentes)} detalhe={`${mensalidades.filter(m => m.status !== 'pago').length} títulos`} icone={Receipt} />
        <KpiCard titulo="Inadimplência" valor={formatarMoeda(valorInadimplente)} variacao={`${inadimplentes.length} alunos`} positiva={false} icone={TrendingDown} />
        <KpiCard titulo="Cobranças auto." valor={String(cobrancasAutomaticas.length)} detalhe="Pix, cartão e boleto" icone={CreditCard} />
      </div>

      <Tabs defaultValue="mensalidades">
        <TabsList variant="line" className="w-full justify-start border-b rounded-none bg-transparent p-0 h-auto gap-4 flex-wrap">
          <TabsTrigger value="mensalidades" className="rounded-none px-0 pb-2">Mensalidades</TabsTrigger>
          <TabsTrigger value="cobranca" className="rounded-none px-0 pb-2">Cobrança automática</TabsTrigger>
          <TabsTrigger value="inadimplencia" className="rounded-none px-0 pb-2">Inadimplência</TabsTrigger>
          <TabsTrigger value="fluxo" className="rounded-none px-0 pb-2">Fluxo de caixa</TabsTrigger>
          <TabsTrigger value="contas" className="rounded-none px-0 pb-2">Contas</TabsTrigger>
        </TabsList>

        <TabsContent value="mensalidades" className="mt-4">
          <div className="rounded-lg border border-border bg-card">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Aluno</TableHead>
                  <TableHead>Competência</TableHead>
                  <TableHead>Valor</TableHead>
                  <TableHead>Vencimento</TableHead>
                  <TableHead>Método</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mensalidades.map((m) => (
                  <TableRow key={m.id}>
                    <TableCell className="font-medium">{getAluno(m.alunoId)?.nome}</TableCell>
                    <TableCell>{m.competencia}</TableCell>
                    <TableCell>{formatarMoeda(m.valor)}</TableCell>
                    <TableCell>{new Date(m.vencimento).toLocaleDateString('pt-BR')}</TableCell>
                    <TableCell className="text-muted-foreground">{m.metodoPagamento ?? '—'}</TableCell>
                    <TableCell>
                      <Badge variant={m.status === 'pago' ? 'default' : m.status === 'pendente' ? 'secondary' : 'destructive'}>{m.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>

        <TabsContent value="cobranca" className="mt-4 space-y-4">
          <Card className="border border-border shadow-none">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Automação de cobranças</CardTitle>
              <CardDescription>Pix, cartão de crédito e boleto · inclui lembretes via WhatsApp</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader><TableRow><TableHead>Aluno</TableHead><TableHead>Valor</TableHead><TableHead>Vencimento</TableHead><TableHead>Método</TableHead><TableHead>Tentativas</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
                <TableBody>
                  {cobrancasAutomaticas.map((c) => (
                    <TableRow key={c.id}>
                      <TableCell>{getAluno(c.alunoId)?.nome}</TableCell>
                      <TableCell>{formatarMoeda(c.valor)}</TableCell>
                      <TableCell>{new Date(c.vencimento).toLocaleDateString('pt-BR')}</TableCell>
                      <TableCell>{metodoLabel[c.metodo]}</TableCell>
                      <TableCell>{c.tentativas}</TableCell>
                      <TableCell><Badge variant={c.status === 'paga' ? 'default' : c.status === 'falhou' ? 'destructive' : 'secondary'}>{statusCobrancaLabel[c.status]}</Badge></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="inadimplencia" className="mt-4">
          <Card className="border border-border shadow-none">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Alunos inadimplentes</CardTitle>
              <CardDescription>Bloqueio automático na catraca após 5 dias de atraso</CardDescription>
            </CardHeader>
            <CardContent>
              {inadimplentes.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-6">Nenhum inadimplente</p>
              ) : (
                <Table>
                  <TableHeader><TableRow><TableHead>Aluno</TableHead><TableHead>Valor</TableHead><TableHead>Vencimento</TableHead><TableHead>Dias em atraso</TableHead><TableHead></TableHead></TableRow></TableHeader>
                  <TableBody>
                    {inadimplentes.map((m) => {
                      const dias = Math.floor((Date.now() - new Date(m.vencimento).getTime()) / 86400000)
                      return (
                        <TableRow key={m.id}>
                          <TableCell className="font-medium">{getAluno(m.alunoId)?.nome}</TableCell>
                          <TableCell>{formatarMoeda(m.valor)}</TableCell>
                          <TableCell>{new Date(m.vencimento).toLocaleDateString('pt-BR')}</TableCell>
                          <TableCell><Badge variant="destructive">{dias} dias</Badge></TableCell>
                          <TableCell><Button size="sm" variant="outline">Enviar WhatsApp</Button></TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="fluxo" className="mt-4 space-y-4">
          <Card className="border border-border shadow-none">
            <CardHeader className="pb-2"><CardTitle className="text-base">Receita vs despesas</CardTitle></CardHeader>
            <CardContent>
              <ChartContainer config={{}} className="h-56 w-full">
                <BarChart data={receitaMensal} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="mes" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `${v / 1000}k`} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="receita" fill="var(--primary)" radius={[3, 3, 0, 0]} name="Receita" />
                  <Bar dataKey="despesas" fill="var(--muted-foreground)" radius={[3, 3, 0, 0]} name="Despesas" opacity={0.5} />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>
          <div className="rounded-lg border border-border bg-card">
            <Table>
              <TableHeader><TableRow><TableHead>Data</TableHead><TableHead>Descrição</TableHead><TableHead>Categoria</TableHead><TableHead>Tipo</TableHead><TableHead className="text-right">Valor</TableHead></TableRow></TableHeader>
              <TableBody>
                {lancamentos.map((l) => (
                  <TableRow key={l.id}>
                    <TableCell>{new Date(l.data).toLocaleDateString('pt-BR')}</TableCell>
                    <TableCell>{l.descricao}</TableCell>
                    <TableCell className="text-muted-foreground">{l.categoria}</TableCell>
                    <TableCell><Badge variant={l.tipo === 'receita' ? 'default' : 'secondary'}>{l.tipo}</Badge></TableCell>
                    <TableCell className={`text-right font-medium ${l.tipo === 'receita' ? 'text-emerald-600' : ''}`}>{formatarMoeda(l.valor)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>

        <TabsContent value="contas" className="mt-4">
          <div className="grid gap-4 lg:grid-cols-2">
            {(['pagar', 'receber'] as const).map((tipo) => (
              <Card key={tipo} className="border border-border shadow-none">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Landmark className="size-4" />
                    Contas a {tipo === 'pagar' ? 'pagar' : 'receber'}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader><TableRow><TableHead>Descrição</TableHead><TableHead>Venc.</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Valor</TableHead></TableRow></TableHeader>
                    <TableBody>
                      {contasFinanceiras.filter((c) => c.tipo === tipo).map((c) => (
                        <TableRow key={c.id}>
                          <TableCell className="font-medium">{c.descricao}</TableCell>
                          <TableCell>{new Date(c.vencimento).toLocaleDateString('pt-BR')}</TableCell>
                          <TableCell><Badge variant={c.status === 'pago' ? 'default' : c.status === 'atrasado' ? 'destructive' : 'secondary'}>{c.status}</Badge></TableCell>
                          <TableCell className="text-right">{formatarMoeda(c.valor)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
