'use client'

import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { FieldGroup, Field } from '@/components/ui/field'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Matricula } from '@/lib/types'
import { alunos, planos } from '@/lib/mock-data'

interface MatriculaDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  matricula?: Matricula
  onSave: (matricula: Matricula) => void
}

export function MatriculaDialog({ open, onOpenChange, matricula, onSave }: MatriculaDialogProps) {
  const [formData, setFormData] = useState<Partial<Matricula>>(
    matricula || {
      alunoId: '',
      planoId: '',
      dataInicio: new Date().toISOString().split('T')[0],
      status: 'ativa',
    }
  )

  const planoSelecionado = planos.find((p) => p.id === formData.planoId)

  const handleSave = () => {
    const dataFim = new Date(formData.dataInicio || '')
    dataFim.setMonth(dataFim.getMonth() + (planoSelecionado?.duracaoMeses || 1))

    onSave({
      id: matricula?.id || `mat-${Date.now()}`,
      alunoId: formData.alunoId || '',
      planoId: formData.planoId || '',
      dataInicio: formData.dataInicio || '',
      dataFim: dataFim.toISOString().split('T')[0],
      status: (formData.status || 'ativa') as 'ativa' | 'cancelada' | 'expirada',
      valor: planoSelecionado?.valor || 0,
      criadoEm: matricula?.criadoEm || new Date().toISOString().split('T')[0],
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{matricula ? 'Editar Matrícula' : 'Nova Matrícula'}</DialogTitle>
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
          <Field>
            <Label htmlFor="plano">Plano *</Label>
            <Select value={formData.planoId} onValueChange={(val) => setFormData({ ...formData, planoId: val })}>
              <SelectTrigger id="plano">
                <SelectValue placeholder="Selecione um plano" />
              </SelectTrigger>
              <SelectContent>
                {planos.map((p) => (
                  <SelectItem key={p.id} value={p.id}>
                    {p.nome} - R$ {p.valor.toFixed(2)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Field>
            <Label htmlFor="dataInicio">Data de Início</Label>
            <Input
              id="dataInicio"
              type="date"
              value={formData.dataInicio || ''}
              onChange={(e) => setFormData({ ...formData, dataInicio: e.target.value })}
            />
          </Field>
          <Field>
            <Label htmlFor="status">Status</Label>
            <Select value={formData.status} onValueChange={(val) => setFormData({ ...formData, status: val as any })}>
              <SelectTrigger id="status">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ativa">Ativa</SelectItem>
                <SelectItem value="cancelada">Cancelada</SelectItem>
                <SelectItem value="expirada">Expirada</SelectItem>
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
