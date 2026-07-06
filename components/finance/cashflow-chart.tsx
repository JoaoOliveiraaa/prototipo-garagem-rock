'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Chart, ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const chartData = [
  {
    month: 'Jan',
    income: 12000,
    expenses: 4000,
  },
  {
    month: 'Fev',
    income: 15000,
    expenses: 5000,
  },
  {
    month: 'Mar',
    income: 13000,
    expenses: 4500,
  },
  {
    month: 'Abr',
    income: 16000,
    expenses: 5500,
  },
  {
    month: 'Mai',
    income: 14000,
    expenses: 4800,
  },
  {
    month: 'Jun',
    income: 18000,
    expenses: 6000,
  },
]

export function CashflowChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Fluxo de Caixa</CardTitle>
        <CardDescription>Receitas vs Despesas - Últimos 6 meses</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis dataKey="month" className="text-xs" />
              <YAxis className="text-xs" />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'hsl(var(--background))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '0.5rem',
                }}
                formatter={(value) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value as number)}
              />
              <Legend />
              <Bar dataKey="income" fill="hsl(var(--success))" name="Receitas" />
              <Bar dataKey="expenses" fill="hsl(var(--warning))" name="Despesas" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
