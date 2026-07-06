'use client'

import { PageHeader } from '@/components/layout/page-header'
import { MockTag } from '@/components/shared/mock-tag'
import { KpiCard } from '@/components/shared/kpi-card'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { registrosAcesso, getAluno, mensalidades } from '@/lib/mock-data'
import { DoorOpen, ScanFace, QrCode, Fingerprint, ShieldAlert, ShieldCheck } from 'lucide-react'

const metodoIcone = {
  catraca: DoorOpen,
  facial: ScanFace,
  qr_code: QrCode,
  biometria: Fingerprint,
}

export default function AcessoPage() {
  const bloqueados = registrosAcesso.filter((r) => !r.liberado)
  const inadimplentesIds = mensalidades.filter((m) => m.status === 'atrasado').map((m) => m.alunoId)

  return (
    <div className="space-y-6">
      <PageHeader title="Controle de acesso" description="Catraca, reconhecimento facial, QR Code e bloqueio de inadimplentes">
        <MockTag />
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard titulo="Acessos hoje" valor="47" detalhe="últimas 24h" icone={DoorOpen} />
        <KpiCard titulo="Liberados" valor={String(registrosAcesso.filter(r => r.liberado).length)} detalhe="neste log" icone={ShieldCheck} />
        <KpiCard titulo="Bloqueados" valor={String(bloqueados.length)} detalhe="inadimplência" icone={ShieldAlert} positiva={false} />
        <KpiCard titulo="Facial ativo" valor="Sim" detalhe="3 câmeras na entrada" icone={ScanFace} />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="border border-border shadow-none lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Log de acessos</CardTitle>
            <CardDescription>Registros em tempo real da catraca e biometria</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Horário</TableHead>
                  <TableHead>Aluno</TableHead>
                  <TableHead>Método</TableHead>
                  <TableHead>Resultado</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {registrosAcesso.map((r) => {
                  const Icone = metodoIcone[r.metodo]
                  return (
                    <TableRow key={r.id}>
                      <TableCell className="text-sm">{new Date(r.dataHora).toLocaleString('pt-BR')}</TableCell>
                      <TableCell className="font-medium">{getAluno(r.alunoId)?.nome}</TableCell>
                      <TableCell><span className="flex items-center gap-1.5 text-sm"><Icone className="size-3.5" />{r.metodo.replace('_', ' ')}</span></TableCell>
                      <TableCell>
                        {r.liberado ? (
                          <Badge variant="secondary">Liberado</Badge>
                        ) : (
                          <Badge variant="destructive">{r.motivoBloqueio}</Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="border border-border shadow-none">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Bloqueio automático</CardTitle>
            <CardDescription>Alunos com mensalidade em atraso</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {inadimplentesIds.map((id) => {
                const aluno = getAluno(id)
                return (
                  <li key={id} className="flex items-center justify-between text-sm rounded-md border p-3">
                    <span>{aluno?.nome}</span>
                    <Badge variant="destructive">Bloqueado</Badge>
                  </li>
                )
              })}
            </ul>
            <p className="text-xs text-muted-foreground mt-4">O acesso é liberado automaticamente após confirmação do pagamento.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
