'use client'

import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { FieldGroup, Field } from '@/components/ui/field'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Avaliacao } from '@/lib/types'
import { alunos } from '@/lib/mock-data'

interface AvaliacaoDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  avaliacao?: Avaliacao
  onSave: (avaliacao: Avaliacao) => void
}

export function AvaliacaoDialog({ open, onOpenChange, avaliacao, onSave }: AvaliacaoDialogProps) {
  const [formData, setFormData] = useState<Partial<Avaliacao>>(
    avaliacao || {
      alunoId: '',
      peso: 0,
      altura: 0,
      imc: 0,
      gordura: 0,
      observacoes: '',
    }
  )

  const handleCalcularIMC = () => {
    if (formData.peso && formData.altura) {
      const imc = formData.peso / ((formData.altura / 100) ** 2)
      setFormData({ ...formData, imc: parseFloat(imc.toFixed(2)) })
    }
  }

  const handleSave = () => {
    onSave({
      id: avaliacao?.id || `av-${Date.now()}`,
      alunoId: formData.alunoId || '',
      peso: formData.peso || 0,
      altura: formData.altura || 0,
      imc: formData.imc || 0,
      gordura: formData.gordura || 0,
      observacoes: formData.observacoes || '',
      data: avaliacao?.data || new Date().toISOString().split('T')[0],
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>{avaliacao ? 'Editar Avaliação' : 'Nova Avaliação Física'}</DialogTitle>
        </DialogHeader>
        <FieldGroup className="space-y-4">
          <Field>
            <Label htmlFor="aluno">Aluno *</Label>
            <Select value={formData.alunoId} onValueChange={(val) => setFormData({ ...formData, alunoId: val })}>
              <SelectTrigger id="aluno">
                <SelectValue placeholder="Selecione um aluno" />
              </SelectTrigger>
              <SelectContent>
                {alunos.map((a) => (
                  <SelectItem key={a.id} value={a.id}>
                    {a.nome}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field>
              <Label htmlFor="peso">Peso (kg) *</Label>
              <Input
                id="peso"
                type="number"
                step="0.1"
                value={formData.peso || ''}
                onChange={(e) => setFormData({ ...formData, peso: parseFloat(e.target.value) })}
                placeholder="75.5"
              />
            </Field>
            <Field>
              <Label htmlFor="altura">Altura (cm) *</Label>
              <Input
                id="altura"
                type="number"
                step="0.1"
                value={formData.altura || ''}
                onChange={(e) => setFormData({ ...formData, altura: parseFloat(e.target.value) })}
                placeholder="180"
              />
            </Field>
          </div>
          <Button variant="outline" size="sm" onClick={handleCalcularIMC} className="w-full">
            Calcular IMC
          </Button>
          <div className="grid grid-cols-2 gap-4">
            <Field>
              <Label htmlFor="imc">IMC</Label>
              <Input id="imc" type="number" step="0.01" value={formData.imc || ''} readOnly />
            </Field>
            <Field>
              <Label htmlFor="gordura">% Gordura Corporal</Label>
              <Input
                id="gordura"
                type="number"
                step="0.1"
                value={formData.gordura || ''}
                onChange={(e) => setFormData({ ...formData, gordura: parseFloat(e.target.value) })}
                placeholder="15.5"
              />
            </Field>
          </div>
          <Field>
            <Label htmlFor="observacoes">Observações</Label>
            <Textarea
              id="observacoes"
              value={formData.observacoes || ''}
              onChange={(e) => setFormData({ ...formData, observacoes: e.target.value })}
              placeholder="Anotações sobre a avaliação"
              rows={3}
            />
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
