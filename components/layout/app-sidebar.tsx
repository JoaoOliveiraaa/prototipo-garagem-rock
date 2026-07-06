'use client'

import {
  BarChart3,
  Brain,
  ClipboardList,
  CreditCard,
  DoorOpen,
  Dumbbell,
  LayoutDashboard,
  MessageSquare,
  Settings,
  Smartphone,
  Target,
  UserCog,
  Users,
  Wallet,
} from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar'
import { usuarioAtual } from '@/lib/mock-data'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

const gruposMenu = [
  {
    label: 'Visão geral',
    itens: [
      { titulo: 'Dashboard', url: '/dashboard', icone: LayoutDashboard },
      { titulo: 'Relatórios', url: '/relatorios', icone: BarChart3 },
    ],
  },
  {
    label: 'Alunos',
    itens: [
      { titulo: 'Cadastro', url: '/alunos', icone: Users },
      { titulo: 'Matrículas', url: '/matriculas', icone: ClipboardList },
      { titulo: 'Planos', url: '/planos', icone: CreditCard },
    ],
  },
  {
    label: 'Treinos',
    itens: [
      { titulo: 'Prescrição', url: '/treinos', icone: Dumbbell },
      { titulo: 'Avaliações', url: '/avaliacoes', icone: Target },
      { titulo: 'Professores', url: '/professores', icone: UserCog },
    ],
  },
  {
    label: 'Financeiro',
    itens: [{ titulo: 'Gestão financeira', url: '/financeiro', icone: Wallet }],
  },
  {
    label: 'Operações',
    itens: [
      { titulo: 'Controle de acesso', url: '/acesso', icone: DoorOpen },
      { titulo: 'CRM & Vendas', url: '/crm', icone: MessageSquare },
      { titulo: 'App do aluno', url: '/app-aluno', icone: Smartphone },
      { titulo: 'Inteligência', url: '/inteligencia', icone: Brain },
    ],
  },
  {
    label: 'Sistema',
    itens: [{ titulo: 'Configurações', url: '/configuracoes', icone: Settings }],
  },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarHeader className="border-b border-sidebar-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" render={<Link href="/dashboard" />}>
              <Image
                src="/logo-garagem-rock.png"
                alt="Garagem Rock"
                width={32}
                height={32}
                className="size-8 rounded-md"
              />
              <div className="flex flex-col gap-0.5 leading-none">
                <span className="font-semibold text-sidebar-foreground">Garagem Rock</span>
                <span className="text-[11px] text-sidebar-foreground/60">Sistema de gestão</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        {gruposMenu.map((grupo) => (
          <SidebarGroup key={grupo.label}>
            <SidebarGroupLabel className="text-[11px] uppercase tracking-wider text-sidebar-foreground/50">
              {grupo.label}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {grupo.itens.map((item) => (
                  <SidebarMenuItem key={item.url}>
                    <SidebarMenuButton
                      tooltip={item.titulo}
                      isActive={pathname === item.url || pathname.startsWith(`${item.url}/`)}
                      render={<Link href={item.url} />}
                    >
                      <item.icone />
                      <span>{item.titulo}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" render={<Link href="/configuracoes" />}>
              <Avatar className="size-8 rounded-md">
                <AvatarFallback className="rounded-md bg-sidebar-accent text-sidebar-foreground text-xs font-medium">
                  {usuarioAtual.nome
                    .split(' ')
                    .slice(0, 2)
                    .map((n) => n[0])
                    .join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col gap-0.5 leading-none">
                <span className="text-sm font-medium text-sidebar-foreground">{usuarioAtual.nome}</span>
                <span className="text-[11px] text-sidebar-foreground/60">{usuarioAtual.email}</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
