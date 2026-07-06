'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { FieldGroup, Field } from '@/components/ui/field'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { toast } from 'sonner'
import { LogIn } from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [email, setEmail] = useState('carlos@gymflow.com.br')
  const [password, setPassword] = useState('senha123')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    setTimeout(() => {
      if (email && password) {
        localStorage.setItem('user', JSON.stringify({ email, role: 'admin' }))
        toast.success('Login realizado com sucesso!')
        router.push('/dashboard')
      } else {
        toast.error('Preencha todos os campos')
      }
      setLoading(false)
    }, 500)
  }

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader className="space-y-1 pb-6">
        <CardTitle className="text-2xl font-bold">Bem-vindo de volta</CardTitle>
        <CardDescription>Faça login para acessar o sistema</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleLogin} className="space-y-4">
          <FieldGroup className="space-y-4">
            <Field>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
              />
            </Field>

            <Field>
              <Label htmlFor="password">Senha</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
              />
            </Field>
          </FieldGroup>

          <Button 
            type="submit" 
            className="w-full h-10 text-base font-medium"
            disabled={loading}
          >
            {loading ? 'Entrando...' : (
              <>
                <LogIn className="mr-2 h-4 w-4" />
                Entrar
              </>
            )}
          </Button>

          <div className="pt-4 text-center text-sm">
            <span className="text-muted-foreground">Não tem conta? </span>
            <Link href="/auth/register" className="font-medium text-primary hover:underline">
              Cadastre-se agora
            </Link>
          </div>

          <div className="pt-4 border-t">
            <p className="text-xs text-muted-foreground text-center mb-2">Credenciais de demo:</p>
            <div className="bg-muted p-2 rounded text-xs space-y-1">
              <p><strong>Email:</strong> carlos@gymflow.com.br</p>
              <p><strong>Senha:</strong> senha123</p>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
