'use client'

import {
  Bell,
  Brain,
  CircleUser,
  CreditCard,
  DoorOpen,
  Dumbbell,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Moon,
  Search,
  Settings,
  Smartphone,
  Sun,
  Target,
  Users,
  Wallet,
  BarChart3,
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Separator } from '@/components/ui/separator'
import { SidebarTrigger } from '@/components/ui/sidebar'
import { alunos, usuarioAtual } from '@/lib/mock-data'
import { Badge } from '@/components/ui/badge'
import Image from 'next/image'

const papelLabels: Record<string, string> = {
  admin: 'Administrador',
  professor: 'Professor',
  recepcao: 'Recepção',
}

const notificacoes = [
  { id: 1, titulo: 'Mensalidade em atraso', descricao: 'Diego Martins Alves está com pagamento vencido.', hora: 'Há 2 horas' },
  { id: 2, titulo: 'Nova matrícula', descricao: 'Lucas Vieira Santos concluiu o cadastro.', hora: 'Há 5 horas' },
  { id: 3, titulo: 'Avaliação agendada', descricao: 'Isabela Cunha tem avaliação física amanhã às 10h.', hora: 'Ontem' },
]

export function AppNavbar() {
  const router = useRouter()
  const { resolvedTheme, setTheme } = useTheme()
  const [buscaAberta, setBuscaAberta] = useState(false)
  const [montado, setMontado] = useState(false)

  useEffect(() => {
    setMontado(true)
  }, [])

  useEffect(() => {
    function aoTeclar(e: KeyboardEvent) {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setBuscaAberta((aberta) => !aberta)
      }
    }
    document.addEventListener('keydown', aoTeclar)
    return () => document.removeEventListener('keydown', aoTeclar)
  }, [])

  function navegar(url: string) {
    setBuscaAberta(false)
    router.push(url)
  }

  return (
    <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-3 border-b border-border bg-background px-4">
      <SidebarTrigger className="-ml-1" />
      <div className="flex items-center gap-2">
        <Image 
          src="/logo-garagem-rock.png" 
          alt="Garagem Rock System" 
          width={32} 
          height={32}
          className="h-8 w-8"
        />
        <span className="text-sm font-bold text-foreground hidden sm:inline">Garagem Rock</span>
      </div>
      <Separator orientation="vertical" className="mr-1 h-4" />

      <Button
        variant="outline"
        className="h-8 w-full max-w-64 justify-start gap-2 text-muted-foreground font-normal md:max-w-72"
        onClick={() => setBuscaAberta(true)}
      >
        <Search data-icon="inline-start" />
        <span className="truncate">Pesquisar...</span>
        <kbd className="pointer-events-none ml-auto hidden h-5 items-center gap-1 rounded border border-border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground sm:flex">
          Ctrl K
        </kbd>
      </Button>

      <div className="ml-auto flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Alternar tema"
          onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
        >
          {montado && resolvedTheme === 'dark' ? <Sun /> : <Moon />}
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="ghost" size="icon" aria-label="Notificações" className="relative" />
            }
          >
            <Bell />
            <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-destructive" aria-hidden="true" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel>Notificações</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              {notificacoes.map((n) => (
                <DropdownMenuItem key={n.id} className="flex-col items-start gap-0.5 py-2">
                  <span className="text-sm font-medium">{n.titulo}</span>
                  <span className="text-xs text-muted-foreground">{n.descricao}</span>
                  <span className="text-xs text-muted-foreground">{n.hora}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button variant="ghost" size="icon" aria-label="Perfil" className="rounded-full" />}
          >
            <Avatar className="size-7">
              <AvatarFallback className="bg-primary/10 text-primary text-xs font-medium">
                {usuarioAtual.nome
                  .split(' ')
                  .slice(0, 2)
                  .map((n) => n[0])
                  .join('')}
              </AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel className="flex flex-col gap-1">
              <span>{usuarioAtual.nome}</span>
              <span className="text-xs font-normal text-muted-foreground">{usuarioAtual.email}</span>
              <Badge variant="secondary" className="w-fit text-xs">
                {papelLabels[usuarioAtual.papel] || usuarioAtual.papel}
              </Badge>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem onClick={() => router.push('/configuracoes')}>
                <CircleUser />
                Meu perfil
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => router.push('/configuracoes')}>
                <Settings />
                Configurações
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem
                variant="destructive"
                onClick={() => {
                  toast.info('Sessão encerrada (simulação — Supabase Auth na próxima fase).')
                  router.push('/auth/login')
                }}
              >
                <LogOut />
                Sair
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <CommandDialog open={buscaAberta} onOpenChange={setBuscaAberta}>
        <CommandInput placeholder="Pesquisar alunos, páginas e ações..." />
        <CommandList>
          <CommandEmpty>Nenhum resultado encontrado.</CommandEmpty>
          <CommandGroup heading="Páginas">
            <CommandItem onSelect={() => navegar('/dashboard')}>
              <LayoutDashboard />
              Dashboard
            </CommandItem>
            <CommandItem onSelect={() => navegar('/alunos')}>
              <Users />
              Alunos
            </CommandItem>
            <CommandItem onSelect={() => navegar('/treinos')}>
              <Dumbbell />
              Treinos
            </CommandItem>
            <CommandItem onSelect={() => navegar('/avaliacoes')}>
              <Target />
              Avaliações
            </CommandItem>
            <CommandItem onSelect={() => navegar('/financeiro')}>
              <Wallet />
              Financeiro
            </CommandItem>
            <CommandItem onSelect={() => navegar('/acesso')}>
              <DoorOpen />
              Controle de acesso
            </CommandItem>
            <CommandItem onSelect={() => navegar('/crm')}>
              <MessageSquare />
              CRM & Vendas
            </CommandItem>
            <CommandItem onSelect={() => navegar('/relatorios')}>
              <BarChart3 />
              Relatórios
            </CommandItem>
            <CommandItem onSelect={() => navegar('/inteligencia')}>
              <Brain />
              Inteligência
            </CommandItem>
            <CommandItem onSelect={() => navegar('/app-aluno')}>
              <Smartphone />
              App do aluno
            </CommandItem>
            <CommandItem onSelect={() => navegar('/planos')}>
              <CreditCard />
              Planos
            </CommandItem>
          </CommandGroup>
          <CommandGroup heading="Alunos">
            {alunos.slice(0, 6).map((aluno) => (
              <CommandItem key={aluno.id} onSelect={() => navegar(`/alunos/${aluno.id}`)}>
                <CircleUser />
                {aluno.nome}
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </header>
  )
}
