'use client'

import { useState } from 'react'
import { PageHeader } from '@/components/layout/page-header'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { usuarioAtual } from '@/lib/mock-data'
import { Bell, Lock, Users, Palette, LogOut } from 'lucide-react'

const papelLabels = {
  admin: 'Administrador',
  professor: 'Professor',
  recepcao: 'Recepção',
}

export default function ConfiguracoesPage() {
  const [notificacoes, setNotificacoes] = useState({
    email: true,
    sms: false,
    novasMatriculas: true,
    atrasos: true,
  })

  const handleLogout = () => {
    alert('Logout realizado! (Esta é uma demo)')
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <PageHeader
        title="Configurações"
        description="Gerencie suas preferências e dados da conta"
      />

      {/* Perfil do Usuário */}
      <Card>
        <CardHeader>
          <CardTitle>Meu Perfil</CardTitle>
          <CardDescription>Informações da sua conta</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-start gap-4">
            <Avatar className="h-16 w-16">
              <AvatarFallback className="bg-primary/10 text-primary text-lg font-medium">
                {usuarioAtual.nome
                  .split(' ')
                  .slice(0, 2)
                  .map((n) => n[0])
                  .join('')}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h3 className="text-lg font-semibold">{usuarioAtual.nome}</h3>
              <p className="text-sm text-muted-foreground mb-3">{usuarioAtual.email}</p>
              <div className="flex gap-2">
                <Badge>
                  {papelLabels[usuarioAtual.papel as keyof typeof papelLabels] || usuarioAtual.papel}
                </Badge>
              </div>
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Nome Completo</Label>
              <Input id="name" defaultValue={usuarioAtual.nome} className="mt-1" />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue={usuarioAtual.email} className="mt-1" />
            </div>
            <Button>Salvar Alterações</Button>
          </div>
        </CardContent>
      </Card>

      {/* Notificações */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            <div>
              <CardTitle>Notificações</CardTitle>
              <CardDescription>Configure como quer receber atualizações</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Notificações por Email</p>
              <p className="text-sm text-muted-foreground">Receba atualizações por email</p>
            </div>
            <Switch
              checked={notificacoes.email}
              onCheckedChange={(checked) =>
                setNotificacoes({ ...notificacoes, email: checked })
              }
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Notificações por SMS</p>
              <p className="text-sm text-muted-foreground">Receba alertas urgentes por SMS</p>
            </div>
            <Switch
              checked={notificacoes.sms}
              onCheckedChange={(checked) => setNotificacoes({ ...notificacoes, sms: checked })}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Novas Matrículas</p>
              <p className="text-sm text-muted-foreground">Notifique-me sobre novas inscrições</p>
            </div>
            <Switch
              checked={notificacoes.novasMatriculas}
              onCheckedChange={(checked) =>
                setNotificacoes({ ...notificacoes, novasMatriculas: checked })
              }
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Atrasos de Pagamento</p>
              <p className="text-sm text-muted-foreground">Alerte-me sobre mensalidades atrasadas</p>
            </div>
            <Switch
              checked={notificacoes.atrasos}
              onCheckedChange={(checked) =>
                setNotificacoes({ ...notificacoes, atrasos: checked })
              }
            />
          </div>
        </CardContent>
      </Card>

      {/* Segurança */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Lock className="h-5 w-5" />
            <div>
              <CardTitle>Segurança</CardTitle>
              <CardDescription>Proteja sua conta</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button variant="outline" className="w-full">
            Alterar Senha
          </Button>
          <Button variant="outline" className="w-full">
            Autenticação de Dois Fatores
          </Button>
        </CardContent>
      </Card>

      {/* Aparência */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Palette className="h-5 w-5" />
            <div>
              <CardTitle>Aparência</CardTitle>
              <CardDescription>Customize a interface</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Tema Escuro</p>
              <p className="text-sm text-muted-foreground">Ativar modo escuro automaticamente</p>
            </div>
            <Switch />
          </div>
        </CardContent>
      </Card>

      {/* Perigos */}
      <Card className="border-destructive/50">
        <CardHeader>
          <CardTitle className="text-destructive">Zona de Perigo</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button variant="destructive" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            Sair da Conta
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
