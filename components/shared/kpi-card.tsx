import { type LucideIcon, TrendingDown, TrendingUp } from 'lucide-react'
import { cn } from '@/lib/utils'

interface KpiCardProps {
  titulo: string
  valor: string
  detalhe?: string
  variacao?: string
  positiva?: boolean
  icone?: LucideIcon
  className?: string
}

export function KpiCard({
  titulo,
  valor,
  detalhe,
  variacao,
  positiva = true,
  icone: Icone,
  className,
}: KpiCardProps) {
  return (
    <div
      className={cn(
        'rounded-lg border border-border bg-card p-4',
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {titulo}
          </p>
          <p className="text-2xl font-semibold tabular-nums tracking-tight">{valor}</p>
        </div>
        {Icone ? (
          <div className="rounded-md bg-muted p-2">
            <Icone className="size-4 text-muted-foreground" />
          </div>
        ) : null}
      </div>
      {(detalhe || variacao) && (
        <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
          {variacao ? (
            <span
              className={cn(
                'inline-flex items-center gap-0.5 font-medium',
                positiva ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400',
              )}
            >
              {positiva ? <TrendingUp className="size-3" /> : <TrendingDown className="size-3" />}
              {variacao}
            </span>
          ) : null}
          {detalhe ? <span>{detalhe}</span> : null}
        </div>
      )}
    </div>
  )
}
