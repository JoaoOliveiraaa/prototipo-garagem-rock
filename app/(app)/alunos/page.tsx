'use client'

import { useState } from 'react'
import Link from 'next/link'
import { PageHeader } from '@/components/layout/page-header'
import { MockTag } from '@/components/shared/mock-tag'
import { KpiCard } from '@/components/shared/kpi-card'
import { Button } from '@/components/ui/button'
import { alunos as alunosMock, presencas, contratos } from '@/lib/mock-data'
import { Aluno } from '@/lib/types'
import { Plus, Edit, Trash2, Eye } from 'lucide-react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { AlunoDialog } from '@/components/dialogs/aluno-dialog'
import { toast } from 'sonner'

export default function StudentsPage() {
  const [students, setStudents] = useState<Aluno[]>(alunosMock)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingAluno, setEditingAluno] = useState<Aluno | undefined>()

  const ativos = students.filter((s) => s.status === 'ativo').length
  const pendentes = students.filter((s) => s.status === 'pendente').length
  const contratosPendentes = contratos.filter((c) => c.status === 'pendente').length

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <PageHeader
          title="Alunos"
          description="Cadastro, anamnese, contratos e controle de presença"
        >
          <MockTag />
        </PageHeader>
        <Button onClick={() => { setEditingAluno(undefined); setDialogOpen(true) }}>
          <Plus className="mr-2 h-4 w-4" />
          Novo aluno
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <KpiCard titulo="Ativos" valor={String(ativos)} detalhe={`de ${students.length} cadastrados`} />
        <KpiCard titulo="Pendentes" valor={String(pendentes)} detalhe="aguardando confirmação" />
        <KpiCard titulo="Contratos pendentes" valor={String(contratosPendentes)} detalhe="assinatura digital" />
      </div>

      <div className="rounded-lg border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nome</TableHead>
              <TableHead>Contato</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Matrícula</TableHead>
              <TableHead className="w-28">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {students.map((student) => (
              <TableRow key={student.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="size-8">
                      <AvatarFallback className="text-xs bg-muted">
                        {student.nome.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="font-medium">{student.nome}</span>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground text-sm">{student.email}</TableCell>
                <TableCell>
                  <Badge variant={student.status === 'ativo' ? 'default' : student.status === 'pendente' ? 'secondary' : 'outline'}>
                    {student.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-muted-foreground text-sm">
                  {new Date(student.dataMatricula).toLocaleDateString('pt-BR')}
                </TableCell>
                <TableCell>
                  <div className="flex gap-1">
                    <Button size="icon" variant="ghost" className="size-8" render={<Link href={`/alunos/${student.id}`} />}>
                      <Eye className="size-4" />
                    </Button>
                    <Button size="icon" variant="ghost" className="size-8" onClick={() => { setEditingAluno(student); setDialogOpen(true) }}>
                      <Edit className="size-4" />
                    </Button>
                    <Button size="icon" variant="ghost" className="size-8" onClick={() => { setStudents(students.filter(s => s.id !== student.id)); toast.success('Aluno removido') }}>
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <p className="text-xs text-muted-foreground">
        {presencas.length} registros de presença hoje · Acesse o perfil do aluno para anamnese, PAR-Q e contratos
      </p>

      <AlunoDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        aluno={editingAluno}
        onSave={(aluno) => {
          if (editingAluno) {
            setStudents(students.map(s => s.id === aluno.id ? aluno : s))
            toast.success('Aluno atualizado')
          } else {
            setStudents([...students, aluno])
            toast.success('Aluno adicionado')
          }
        }}
      />
    </div>
  )
}
