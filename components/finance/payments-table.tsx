'use client'

import { Payment } from '@/lib/types'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Eye, Download } from 'lucide-react'

interface PaymentsTableProps {
  payments: Payment[]
  onView?: (id: string) => void
}

const paymentStatusColor = {
  paid: 'bg-success text-success-foreground',
  pending: 'bg-warning text-warning-foreground',
  overdue: 'bg-destructive text-destructive-foreground',
}

export function PaymentsTable({ payments, onView }: PaymentsTableProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value)
  }

  return (
    <div className="rounded-lg border border-border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Aluno</TableHead>
            <TableHead>Referência</TableHead>
            <TableHead>Valor</TableHead>
            <TableHead>Data de Vencimento</TableHead>
            <TableHead>Data de Pagamento</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {payments.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                Nenhuma mensalidade registrada
              </TableCell>
            </TableRow>
          ) : (
            payments.map((payment) => (
              <TableRow key={payment.id}>
                <TableCell className="font-medium">{payment.studentName}</TableCell>
                <TableCell className="text-muted-foreground">{payment.reference}</TableCell>
                <TableCell className="font-medium">{formatCurrency(payment.amount)}</TableCell>
                <TableCell className="text-muted-foreground">
                  {new Date(payment.dueDate).toLocaleDateString('pt-BR')}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {payment.paidDate ? new Date(payment.paidDate).toLocaleDateString('pt-BR') : '-'}
                </TableCell>
                <TableCell>
                  <Badge
                    variant={
                      payment.status === 'paid'
                        ? 'default'
                        : payment.status === 'pending'
                          ? 'secondary'
                          : 'destructive'
                    }
                  >
                    {payment.status === 'paid' && 'Pago'}
                    {payment.status === 'pending' && 'Pendente'}
                    {payment.status === 'overdue' && 'Vencido'}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    {onView && (
                      <Button variant="ghost" size="sm" onClick={() => onView(payment.id)}>
                        <Eye className="h-4 w-4" />
                      </Button>
                    )}
                    <Button variant="ghost" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}
