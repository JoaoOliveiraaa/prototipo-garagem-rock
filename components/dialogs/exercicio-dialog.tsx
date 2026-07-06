'use client'

import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { FieldGroup, Field } from '@/components/ui/field'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Exercicio } from '@/lib/types'

const grupos = [
  'Peito',
  'Costas',
  'Pernas',
  'Ombros',
  'Bíceps',
  'Tríceps',
  'Abdômen',
  'Glúteos',
  'Cardio',
]

const dificuldades = ['Iniciante', 'Intermediário', 'Avançado']

interface ExercicioDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  exercicio?: Exercicio
  onSave: (exercicio: Exercicio) => void
}

export function ExercicioDialog({ open, onOpenChange, exercicio, onSave }: ExercicioDialogProps) {
  const [formData, setFormData] = useState<Partial<Exercicio>>(
    exercicio || {
      nome: '',
      grupoMuscular: '',
      dificuldade: 'Intermediário',
      descricao: '',
      series: 3,
      repeticoes: 12,
    }
  )

  const handleSave = () => {
    onSave({
      id: exercicio?.id || `exer-${Date.now()}`,
      nome: formData.nome || '',
      grupoMuscular: formData.grupoMuscular || '',
      dificuldade: formData.dificuldade || 'Intermediário',
      descricao: formData.descricao || '',
      series: formData.series || 3,
      repeticoes: formData.repeticoes || 12,
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{exercicio ? 'Editar Exercício' : 'Novo Exercício'}</DialogTitle>
        </DialogHeader>
        <FieldGroup className="space-y-4">
          <Field>
            <Label htmlFor="nome">Nome *</Label>
            <Input
              id="nome"
              value={formData.nome || ''}
              onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
              placeholder="Supino Reto"
            />
          </Field>
          <Field>
            <Label htmlFor="grupo">Grupo Muscular *</Label>
            <Select value={formData.grupoMuscular} onValueChange={(val) => setFormData({ ...formData, grupoMuscular: val })}>
              <SelectTrigger id="grupo">
                <SelectValue placeholder="Selecione um grupo" />
              </SelectTrigger>
              <SelectContent>
                {grupos.map((g) => (
                  <SelectItem key={g} value={g}>
                    {g}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Field>
            <Label htmlFor="dificuldade">Dificuldade</Label>
            <Select value={formData.dificuldade} onValueChange={(val) => setFormData({ ...formData, dificuldade: val })}>
              <SelectTrigger id="dificuldade">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {dificuldades.map((d) => (
                  <SelectItem key={d} value={d}>
                    {d}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Field>
            <Label htmlFor="descricao">Descrição</Label>
            <Textarea
              id="descricao"
              value={formData.descricao || ''}
              onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
              placeholder="Descreva o exercício e como executar"
              rows={3}
            />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field>
              <Label htmlFor="series">Séries *</Label>
              <Input
                id="series"
                type="number"
                min="1"
                value={formData.series || 3}
                onChange={(e) => setFormData({ ...formData, series: parseInt(e.target.value) })}
                placeholder="3"
              />
            </Field>
            <Field>
              <Label htmlFor="repeticoes">Repetições *</Label>
              <Input
                id="repeticoes"
                type="number"
                min="1"
                value={formData.repeticoes || 12}
                onChange={(e) => setFormData({ ...formData, repeticoes: parseInt(e.target.value) })}
                placeholder="12"
              />
            </Field>
          </div>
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
