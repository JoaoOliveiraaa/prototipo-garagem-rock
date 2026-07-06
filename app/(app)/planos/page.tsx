'use client'

import { useState } from 'react'
import { PageHeader } from '@/components/layout/page-header'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { planos as planosMock } from '@/lib/mock-data'
import { Plano } from '@/lib/types'
import { Check, Plus, Edit2, Trash2 } from 'lucide-react'
import { PlanoDialog } from '@/components/dialogs/plano-dialog'
import { toast } from 'sonner'

export default function PlanosPage() {
  const [planosData, setPlanosData] = useState<Plano[]>(planosMock)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingPlano, setEditingPlano] = useState<Plano | undefined>()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <PageHeader
          title="Planos"
          description="Gerencie os planos de mensalidade da academia"
        />
        <Button onClick={() => { setEditingPlano(undefined); setDialogOpen(true) }}>
          <Plus className="mr-2 h-4 w-4" />
          Novo Plano
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {planosData.map((plano) => (
          <Card key={plano.id} className="flex flex-col">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <CardTitle>{plano.nome}</CardTitle>
                  <CardDescription>{plano.duracaoMeses} mês(es)</CardDescription>
                </div>
                <Badge variant={plano.status === 'ativo' ? 'default' : 'secondary'}>
                  {plano.status === 'ativo' ? 'Ativo' : 'Inativo'}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="flex-1 space-y-4">
              <div>
                <div className="text-3xl font-bold text-primary">
                  R$ {plano.valor.toFixed(2).replace('.', ',')}
                </div>
                <p className="text-sm text-muted-foreground">por mês</p>
              </div>
              <p className="text-sm text-foreground/80">{plano.descricao}</p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-success" />
                  <span>Acesso à musculação</span>
                </li>
                {plano.duracaoMeses >= 3 && (
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-success" />
                    <span>Aulas coletivas incluídas</span>
                  </li>
                )}
                {plano.duracaoMeses >= 6 && (
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-success" />
                    <span>Avaliação física inclusa</span>
                  </li>
                )}
              </ul>
            </CardContent>
            <div className="border-t p-4 flex gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                className="flex-1"
                onClick={() => { setEditingPlano(plano); setDialogOpen(true) }}
              >
                <Edit2 className="mr-2 h-4 w-4" />
                Editar
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className="flex-1"
                onClick={() => {
                  setPlanosData(planosData.filter(p => p.id !== plano.id))
                  toast.success('Plano removido')
                }}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Deletar
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <PlanoDialog 
        open={dialogOpen} 
        onOpenChange={setDialogOpen}
        plano={editingPlano}
        onSave={(plano) => {
          if (editingPlano) {
            setPlanosData(planosData.map(p => p.id === plano.id ? plano : p))
            toast.success('Plano atualizado')
          } else {
            setPlanosData([...planosData, plano])
            toast.success('Plano adicionado')
          }
        }}
      />
    </div>
  )
}
