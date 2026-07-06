'use client'

import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { FieldGroup, Field } from '@/components/ui/field'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Professor } from '@/lib/types'

const especialidades = [
  'Musculação',
  'Pilates',
  'Crossfit',
  'Funcional',
  'Yoga',
  'Cardio',
  'Hipertrofia',
  'Flexibilidade',
]

interface ProfessorDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  professor?: Professor
  onSave: (professor: Professor) => void
}

export function ProfessorDialog({ open, onOpenChange, professor, onSave }: ProfessorDialogProps) {
  const [formData, setFormData] = useState<Partial<Professor>>(
    professor || {
      nome: '',
      email: '',
      telefone: '',
      especialidade: '',
      cref: '',
      status: 'ativo',
    }
  )

  const handleSave = () => {
    onSave({
      id: professor?.id || `prof-${Date.now()}`,
      nome: formData.nome || '',
      email: formData.email || '',
      telefone: formData.telefone || '',
      especialidade: formData.especialidade || '',
      cref: formData.cref || '',
      status: (formData.status || 'ativo') as 'ativo' | 'inativo',
      fotoUrl: professor?.fotoUrl || null,
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{professor ? 'Editar Professor' : 'Novo Professor'}</DialogTitle>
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
              placeholder="joao@garagerock.com"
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
            <Label htmlFor="cref">CREF</Label>
            <Input
              id="cref"
              value={formData.cref || ''}
              onChange={(e) => setFormData({ ...formData, cref: e.target.value })}
              placeholder="CREF 123456"
            />
          </Field>
          <Field>
            <Label htmlFor="especialidade">Especialidade</Label>
            <Select value={formData.especialidade} onValueChange={(val) => setFormData({ ...formData, especialidade: val })}>
              <SelectTrigger id="especialidade">
                <SelectValue placeholder="Selecione uma especialidade" />
              </SelectTrigger>
              <SelectContent>
                {especialidades.map((e) => (
                  <SelectItem key={e} value={e}>
                    {e}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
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
