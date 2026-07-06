import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

type StatusConhecido =
  | 'ativo'
  | 'inativo'
  | 'pendente'
  | 'ativa'
  | 'cancelada'
  | 'expirada'
  | 'pago'
  | 'atrasado'

const estilos: Record<StatusConhecido, { label: string; className: string }> = {
  ativo: { label: 'Ativo', className: 'bg-success/10 text-success border-success/20' },
  ativa: { label: 'Ativa', className: 'bg-success/10 text-success border-success/20' },
  pago: { label: 'Pago', className: 'bg-success/10 text-success border-success/20' },
  pendente: { label: 'Pendente', className: 'bg-warning/10 text-warning-foreground border-warning/30' },
  inativo: { label: 'Inativo', className: 'bg-muted text-muted-foreground border-border' },
  expirada: { label: 'Expirada', className: 'bg-muted text-muted-foreground border-border' },
  cancelada: { label: 'Cancelada', className: 'bg-destructive/10 text-destructive border-destructive/20' },
  atrasado: { label: 'Atrasado', className: 'bg-destructive/10 text-destructive border-destructive/20' },
}

export function StatusBadge({ status }: { status: string }) {
  const estilo = estilos[status as StatusConhecido]

  if (!estilo) {
    return <Badge variant="secondary">{status}</Badge>
  }

  return (
    <Badge variant="outline" className={cn('font-medium', estilo.className)}>
      {estilo.label}
    </Badge>
  )
}
