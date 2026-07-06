'use client'

import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { FieldGroup, Field } from '@/components/ui/field'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Aluno } from '@/lib/types'

interface AlunoDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  aluno?: Aluno
  onSave: (aluno: Aluno) => void
}

export function AlunoDialog({ open, onOpenChange, aluno, onSave }: AlunoDialogProps) {
  const [formData, setFormData] = useState<Partial<Aluno>>(
    aluno || {
      nome: '',
      email: '',
      telefone: '',
      cpf: '',
      status: 'ativo',
    }
  )

  const handleSave = () => {
    onSave({
      id: aluno?.id || `alu-${Date.now()}`,
      nome: formData.nome || '',
      email: formData.email || '',
      telefone: formData.telefone || '',
      cpf: formData.cpf || '',
      planoId: formData.planoId || '1',
      dataMatricula: formData.dataMatricula || new Date().toISOString().split('T')[0],
      status: (formData.status || 'ativo') as 'ativo' | 'inativo' | 'pausado',
      dataNascimento: formData.dataNascimento || '',
      observacoes: formData.observacoes || '',
      responsavelFinanceiro: formData.responsavelFinanceiro || '',
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{aluno ? 'Editar Aluno' : 'Novo Aluno'}</DialogTitle>
        </DialogHeader>
        <FieldGroup className="space-y-4">
          <Field>
            <Label htmlFor="nome">Nome *</Label>
            <Input
              id="nome"
              value={formData.nome || ''}
              onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
              placeholder="João Silva"
            />
          </Field>
          <Field>
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              type="email"
              value={formData.email || ''}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="joao@example.com"
            />
          </Field>
          <Field>
            <Label htmlFor="telefone">Telefone</Label>
            <Input
              id="telefone"
              value={formData.telefone || ''}
              onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
              placeholder="11 98765-4321"
            />
          </Field>
          <Field>
            <Label htmlFor="cpf">CPF</Label>
            <Input
              id="cpf"
              value={formData.cpf || ''}
              onChange={(e) => setFormData({ ...formData, cpf: e.target.value })}
              placeholder="123.456.789-00"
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
                <SelectItem value="pausado">Pausado</SelectItem>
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
