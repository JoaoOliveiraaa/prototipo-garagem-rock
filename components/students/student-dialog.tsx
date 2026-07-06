'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Student } from '@/lib/types'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { FieldGroup, Field } from '@/components/ui/field'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Spinner } from '@/components/ui/spinner'

const studentSchema = z.object({
  name: z.string().min(2, 'Nome obrigatório'),
  email: z.string().email('Email inválido'),
  phone: z.string().min(10, 'Telefone inválido'),
  cpf: z.string().min(11, 'CPF inválido'),
  dateOfBirth: z.string().min(1, 'Data de nascimento obrigatória'),
  status: z.enum(['active', 'inactive', 'paused']),
  address: z.string().optional(),
})

type StudentFormData = z.infer<typeof studentSchema>

interface StudentDialogProps {
  open: boolean
  student?: Student | null
  onOpenChange: (open: boolean) => void
  onSave: (data: StudentFormData) => Promise<void>
}

export function StudentDialog({ open, student, onOpenChange, onSave }: StudentDialogProps) {
  const [isLoading, setIsLoading] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<StudentFormData>({
    resolver: zodResolver(studentSchema),
    defaultValues: student ? {
      name: student.name,
      email: student.email,
      phone: student.phone,
      cpf: student.cpf,
      dateOfBirth: student.dateOfBirth,
      status: student.status as any,
      address: student.address,
    } : undefined,
  })

  const status = watch('status')

  const onSubmit = async (data: StudentFormData) => {
    try {
      setIsLoading(true)
      await onSave(data)
      onOpenChange(false)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{student ? 'Editar Aluno' : 'Novo Aluno'}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <FieldGroup>
            <Field data-invalid={!!errors.name}>
              <label className="text-sm font-medium">Nome Completo</label>
              <Input {...register('name')} disabled={isLoading} />
              {errors.name && <p className="text-xs text-destructive mt-1">{errors.name.message}</p>}
            </Field>
          </FieldGroup>

          <FieldGroup>
            <Field data-invalid={!!errors.email}>
              <label className="text-sm font-medium">Email</label>
              <Input type="email" {...register('email')} disabled={isLoading} />
              {errors.email && <p className="text-xs text-destructive mt-1">{errors.email.message}</p>}
            </Field>
          </FieldGroup>

          <FieldGroup>
            <Field data-invalid={!!errors.phone}>
              <label className="text-sm font-medium">Telefone</label>
              <Input {...register('phone')} disabled={isLoading} />
              {errors.phone && <p className="text-xs text-destructive mt-1">{errors.phone.message}</p>}
            </Field>
          </FieldGroup>

          <FieldGroup>
            <Field data-invalid={!!errors.cpf}>
              <label className="text-sm font-medium">CPF</label>
              <Input {...register('cpf')} disabled={isLoading} />
              {errors.cpf && <p className="text-xs text-destructive mt-1">{errors.cpf.message}</p>}
            </Field>
          </FieldGroup>

          <FieldGroup>
            <Field data-invalid={!!errors.dateOfBirth}>
              <label className="text-sm font-medium">Data de Nascimento</label>
              <Input type="date" {...register('dateOfBirth')} disabled={isLoading} />
              {errors.dateOfBirth && <p className="text-xs text-destructive mt-1">{errors.dateOfBirth.message}</p>}
            </Field>
          </FieldGroup>

          <FieldGroup>
            <Field data-invalid={!!errors.status}>
              <label className="text-sm font-medium">Status</label>
              <Select value={status} onValueChange={(value) => setValue('status', value as any)}>
                <SelectTrigger disabled={isLoading}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Ativo</SelectItem>
                  <SelectItem value="inactive">Inativo</SelectItem>
                  <SelectItem value="paused">Pausado</SelectItem>
                </SelectContent>
              </Select>
              {errors.status && <p className="text-xs text-destructive mt-1">{errors.status.message}</p>}
            </Field>
          </FieldGroup>

          <FieldGroup>
            <Field>
              <label className="text-sm font-medium">Endereço</label>
              <Input {...register('address')} disabled={isLoading} />
            </Field>
          </FieldGroup>

          <DialogFooter className="mt-6">
            <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isLoading}>
              Cancelar
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading && <Spinner className="mr-2" />}
              {student ? 'Atualizar' : 'Criar'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
