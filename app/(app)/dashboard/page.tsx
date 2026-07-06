'use client'

import { PageHeader } from '@/components/layout/page-header'
import { MockTag } from '@/components/shared/mock-tag'
import { StatCards } from '@/components/dashboard/stat-cards'
import { DashboardCharts } from '@/components/dashboard/dashboard-charts'
import { DashboardLive } from '@/components/dashboard/dashboard-live'

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="Visão geral da Garagem Rock em tempo real"
      >
        <MockTag />
      </PageHeader>

      <StatCards />
      <DashboardLive />
      <DashboardCharts />
    </div>
  )
}
