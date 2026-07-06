interface PageHeaderProps {
  titulo?: string
  descricao?: string
  title?: string
  description?: string
  children?: React.ReactNode
}

export function PageHeader({ titulo, descricao, title, description, children }: PageHeaderProps) {
  const tituloFinal = titulo ?? title ?? ''
  const descricaoFinal = descricao ?? description

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex flex-col gap-1">
        <h1 className="text-xl font-semibold tracking-tight text-balance">{tituloFinal}</h1>
        {descricaoFinal ? (
          <p className="text-sm text-muted-foreground text-pretty">{descricaoFinal}</p>
        ) : null}
      </div>
      {children ? <div className="flex shrink-0 items-center gap-2">{children}</div> : null}
    </div>
  )
}
