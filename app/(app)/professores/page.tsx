'use client'

import { useState } from 'react'
import { PageHeader } from '@/components/layout/page-header'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { professores as professoresMock } from '@/lib/mock-data'
import { Professor } from '@/lib/types'
import { Plus, Mail, Phone, BookOpen, Edit2, Trash2 } from 'lucide-react'
import { ProfessorDialog } from '@/components/dialogs/professor-dialog'
import { toast } from 'sonner'

export default function ProfessoresPage() {
  const [professoresData, setProfessoresData] = useState<Professor[]>(professoresMock)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingProfessor, setEditingProfessor] = useState<Professor | undefined>()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <PageHeader
          title="Professores"
          description="Gerencie os professores e instrutores"
        />
        <Button onClick={() => { setEditingProfessor(undefined); setDialogOpen(true) }}>
          <Plus className="mr-2 h-4 w-4" />
          Novo Professor
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {professoresData.map((prof) => (
          <Card key={prof.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {prof.nome
                        .split(' ')
                        .slice(0, 2)
                        .map((n) => n[0])
                        .join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-base">{prof.nome}</CardTitle>
                  </div>
                </div>
                <Badge variant={prof.status === 'ativo' ? 'default' : 'secondary'}>
                  {prof.status === 'ativo' ? 'Ativo' : 'Inativo'}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="truncate">{prof.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span>{prof.telefone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <BookOpen className="h-4 w-4 text-muted-foreground" />
                  <span className="text-foreground/80">{prof.especialidade}</span>
                </div>
              </div>

              <div className="border-t pt-3">
                <p className="text-xs text-muted-foreground mb-2">CREF</p>
                <p className="text-sm font-mono">{prof.cref}</p>
              </div>

              <div className="flex gap-2 pt-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex-1"
                  onClick={() => { setEditingProfessor(prof); setDialogOpen(true) }}
                >
                  <Edit2 className="mr-2 h-4 w-4" />
                  Editar
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex-1"
                  onClick={() => {
                    setProfessoresData(professoresData.filter(p => p.id !== prof.id))
                    toast.success('Professor removido')
                  }}
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Remover
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <ProfessorDialog 
        open={dialogOpen} 
        onOpenChange={setDialogOpen}
        professor={editingProfessor}
        onSave={(professor) => {
          if (editingProfessor) {
            setProfessoresData(professoresData.map(p => p.id === professor.id ? professor : p))
            toast.success('Professor atualizado')
          } else {
            setProfessoresData([...professoresData, professor])
            toast.success('Professor adicionado')
          }
        }}
      />
    </div>
  )
}
