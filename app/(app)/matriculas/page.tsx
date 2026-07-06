'use client'

import { useState } from 'react'
import { PageHeader } from '@/components/layout/page-header'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { matriculas as matriculasMock, alunos, planos } from '@/lib/mock-data'
import { Matricula } from '@/lib/types'
import { Plus, Eye, Edit2, Trash2 } from 'lucide-react'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { MatriculaDialog } from '@/components/dialogs/matricula-dialog'
import { toast } from 'sonner'

export default function MatriculasPage() {
  const [matriculasData, setMatriculasData] = useState<Matricula[]>(matriculasMock)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingMatricula, setEditingMatricula] = useState<Matricula | undefined>()

  const getAlunoNome = (alunoId: string) => {
    return alunos.find((a) => a.id === alunoId)?.nome || 'N/A'
  }

  const getPlanoNome = (planoId: string) => {
    return planos.find((p) => p.id === planoId)?.nome || 'N/A'
  }

  const statusVariant = (status: string) => {
    switch (status) {
      case 'ativa':
        return 'default'
      case 'cancelada':
        return 'destructive'
      case 'expirada':
        return 'secondary'
      default:
        return 'outline'
    }
  }

  const statusLabel = (status: string) => {
    switch (status) {
      case 'ativa':
        return 'Ativa'
      case 'cancelada':
        return 'Cancelada'
      case 'expirada':
        return 'Expirada'
      default:
        return status
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <PageHeader
          title="Matrículas"
          description="Gerencie as matrículas dos alunos"
        />
        <Button onClick={() => { setEditingMatricula(undefined); setDialogOpen(true) }}>
          <Plus className="mr-2 h-4 w-4" />
          Nova Matrícula
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Todas as Matrículas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Aluno</TableHead>
                  <TableHead>Plano</TableHead>
                  <TableHead>Data Início</TableHead>
                  <TableHead>Data Fim</TableHead>
                  <TableHead>Valor</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {matriculasData.map((mat) => (
                  <TableRow key={mat.id}>
                    <TableCell className="font-medium">{getAlunoNome(mat.alunoId)}</TableCell>
                    <TableCell>{getPlanoNome(mat.planoId)}</TableCell>
                    <TableCell>
                      {format(new Date(mat.dataInicio), 'dd/MMM/yyyy', { locale: ptBR })}
                    </TableCell>
                    <TableCell>
                      {format(new Date(mat.dataFim), 'dd/MMM/yyyy', { locale: ptBR })}
                    </TableCell>
                    <TableCell>R$ {mat.valor.toFixed(2).replace('.', ',')}</TableCell>
                    <TableCell>
                      <Badge variant={statusVariant(mat.status)}>
                        {statusLabel(mat.status)}
                      </Badge>
                    </TableCell>
                    <TableCell className="flex gap-1">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => { setEditingMatricula(mat); setDialogOpen(true) }}
                      >
                        <Edit2 className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => {
                          setMatriculasData(matriculasData.filter(m => m.id !== mat.id))
                          toast.success('Matrícula removida')
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <MatriculaDialog 
        open={dialogOpen} 
        onOpenChange={setDialogOpen}
        matricula={editingMatricula}
        onSave={(mat) => {
          if (editingMatricula) {
            setMatriculasData(matriculasData.map(m => m.id === mat.id ? mat : m))
            toast.success('Matrícula atualizada')
          } else {
            setMatriculasData([...matriculasData, mat])
            toast.success('Matrícula adicionada')
          }
        }}
      />
    </div>
  )
}
