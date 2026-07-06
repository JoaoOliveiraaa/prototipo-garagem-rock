'use client'

import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { FieldGroup, Field } from '@/components/ui/field'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Plano } from '@/lib/types'

interface PlanoDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  plano?: Plano
  onSave: (plano: Plano) => void
}

export function PlanoDialog({ open, onOpenChange, plano, onSave }: PlanoDialogProps) {
  const [formData, setFormData] = useState<Partial<Plano>>(
    plano || {
      nome: '',
      valor: 0,
      duracaoMeses: 1,
      descricao: '',
      status: 'ativo',
    }
  )

  const handleSave = () => {
    onSave({
      id: plano?.id || `pln-${Date.now()}`,
      nome: formData.nome || '',
      valor: formData.valor || 0,
      duracaoMeses: formData.duracaoMeses || 1,
      descricao: formData.descricao || '',
      status: (formData.status || 'ativo') as 'ativo' | 'inativo',
      criadoEm: plano?.criadoEm || new Date().toISOString().split('T')[0],
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{plano ? 'Editar Plano' : 'Novo Plano'}</DialogTitle>
        </DialogHeader>
        <FieldGroup className="space-y-4">
          <Field>
            <Label htmlFor="nome">Nome *</Label>
            <Input
              id="nome"
              value={formData.nome || ''}
              onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
              placeholder="Plano Gold"
            />
          </Field>
          <Field>
            <Label htmlFor="valor">Valor (R$) *</Label>
            <Input
              id="valor"
              type="number"
              step="0.01"
              value={formData.valor || ''}
              onChange={(e) => setFormData({ ...formData, valor: parseFloat(e.target.value) })}
              placeholder="120.00"
            />
          </Field>
          <Field>
            <Label htmlFor="duracao">Duração (meses)</Label>
            <Input
              id="duracao"
              type="number"
              min="1"
              value={formData.duracaoMeses || 1}
              onChange={(e) => setFormData({ ...formData, duracaoMeses: parseInt(e.target.value) })}
            />
          </Field>
          <Field>
            <Label htmlFor="descricao">Descrição</Label>
            <Textarea
              id="descricao"
              value={formData.descricao || ''}
              onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
              placeholder="Descreva os benefícios do plano"
              rows={3}
            />
          </Field>
          <Field>
            <Label htmlFor="status">Status</Label>
            <Select value={formData.status} onValueChange={(val) => setFormData({ ...formData, status: val as any })}>
              <SelectTrigger id="status">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ativo">Ativo</SelectItem>
                <SelectItem value="inativo">Inativo</SelectItem>
              </SelectContent>
            </Select>
          </Field>
        </FieldGroup>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button onClick={handleSave}>Salvar</Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
