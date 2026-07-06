'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { FieldGroup, Field } from '@/components/ui/field'
import { Spinner } from '@/components/ui/spinner'
import Link from 'next/link'

const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Senha deve ter no mínimo 6 caracteres'),
})

const registerSchema = loginSchema.extend({
  name: z.string().min(2, 'Nome deve ter no mínimo 2 caracteres'),
  confirmPassword: z.string().min(6, 'Confirmação deve ter no mínimo 6 caracteres'),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'As senhas não coincidem',
  path: ['confirmPassword'],
})

const resetPasswordSchema = z.object({
  email: z.string().email('Email inválido'),
})

type LoginFormData = z.infer<typeof loginSchema>
type RegisterFormData = z.infer<typeof registerSchema>
type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>

interface AuthFormProps {
  type: 'login' | 'register' | 'reset-password'
}

export function AuthForm({ type }: AuthFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [showPassword, setShowPassword] = useState(false)

  const schema = type === 'login' ? loginSchema : type === 'register' ? registerSchema : resetPasswordSchema
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: LoginFormData | RegisterFormData | ResetPasswordFormData) => {
    try {
      setIsLoading(true)
      setMessage(null)
      
      // Simular chamada à API
      await new Promise((resolve) => setTimeout(resolve, 800))
      
      if (type === 'login') {
        setMessage({ type: 'success', text: 'Login realizado com sucesso!' })
      } else if (type === 'register') {
        setMessage({ type: 'success', text: 'Cadastro realizado com sucesso!' })
      } else {
        setMessage({ type: 'success', text: 'Email de recuperação enviado!' })
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Ocorreu um erro. Tente novamente.' })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full space-y-6">
      {message && (
        <div className={`rounded-lg p-4 ${message.type === 'success' ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'}`}>
          {message.text}
        </div>
      )}

      {type === 'register' && (
        <FieldGroup>
          <Field data-invalid={!!errors.name}>
            <label className="block text-sm font-medium text-foreground">Nome Completo</label>
            <Input
              placeholder="João Silva"
              {...register('name')}
              disabled={isLoading}
              aria-invalid={!!errors.name}
            />
            {errors.name && (
              <p className="mt-1 text-sm text-destructive">{errors.name.message}</p>
            )}
          </Field>
        </FieldGroup>
      )}

      <FieldGroup>
        <Field data-invalid={!!errors.email}>
          <label className="block text-sm font-medium text-foreground">Email</label>
          <Input
            type="email"
            placeholder="seu@email.com"
            {...register('email')}
            disabled={isLoading}
            aria-invalid={!!errors.email}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-destructive">{errors.email.message}</p>
          )}
        </Field>
      </FieldGroup>

      {type !== 'reset-password' && (
        <FieldGroup>
          <Field data-invalid={!!errors.password}>
            <label className="block text-sm font-medium text-foreground">Senha</label>
            <Input
              type={showPassword ? 'text' : 'password'}
              placeholder="Sua senha"
              {...register('password')}
              disabled={isLoading}
              aria-invalid={!!errors.password}
            />
            {errors.password && (
              <p className="mt-1 text-sm text-destructive">{errors.password.message}</p>
            )}
          </Field>
        </FieldGroup>
      )}

      {type === 'register' && (
        <FieldGroup>
          <Field data-invalid={!!(errors as any).confirmPassword}>
            <label className="block text-sm font-medium text-foreground">Confirmar Senha</label>
            <Input
              type={showPassword ? 'text' : 'password'}
              placeholder="Confirme sua senha"
              {...register('confirmPassword')}
              disabled={isLoading}
              aria-invalid={!!(errors as any).confirmPassword}
            />
            {(errors as any).confirmPassword && (
              <p className="mt-1 text-sm text-destructive">{(errors as any).confirmPassword.message}</p>
            )}
          </Field>
        </FieldGroup>
      )}

      {type === 'login' && (
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={showPassword}
              onChange={(e) => setShowPassword(e.target.checked)}
              disabled={isLoading}
              className="h-4 w-4 rounded border-input bg-background"
            />
            <span className="text-sm text-muted-foreground">Mostrar senha</span>
          </label>
          <Link href="/auth/reset-password" className="text-sm text-primary hover:underline">
            Esqueci minha senha
          </Link>
        </div>
      )}

      <Button
        type="submit"
        disabled={isLoading}
        className="w-full"
      >
        {isLoading && <Spinner className="mr-2" />}
        {type === 'login' && 'Entrar'}
        {type === 'register' && 'Criar Conta'}
        {type === 'reset-password' && 'Enviar Link de Recuperação'}
      </Button>

      <div className="text-center text-sm text-muted-foreground">
        {type === 'login' && (
          <>
            Não tem conta?{' '}
            <Link href="/auth/register" className="text-primary hover:underline font-medium">
              Cadastre-se
            </Link>
          </>
        )}
        {type === 'register' && (
          <>
            Já tem conta?{' '}
            <Link href="/auth/login" className="text-primary hover:underline font-medium">
              Faça login
            </Link>
          </>
        )}
        {type === 'reset-password' && (
          <>
            Voltar para{' '}
            <Link href="/auth/login" className="text-primary hover:underline font-medium">
              login
            </Link>
          </>
        )}
      </div>
    </form>
  )
}
