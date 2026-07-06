'use client'

import { PhysicalEvaluation } from '@/lib/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Edit2, Trash2 } from 'lucide-react'

interface EvaluationCardsProps {
  evaluations: PhysicalEvaluation[]
  onEdit?: (evaluation: PhysicalEvaluation) => void
  onDelete?: (id: string) => void
}

export function EvaluationCards({ evaluations, onEdit, onDelete }: EvaluationCardsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {evaluations.length === 0 ? (
        <div className="col-span-full text-center py-12 text-muted-foreground">
          <p>Nenhuma avaliação registrada</p>
        </div>
      ) : (
        evaluations.map((evaluation) => (
          <Card key={evaluation.id}>
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-base">{evaluation.studentName}</CardTitle>
                  <CardDescription>
                    {new Date(evaluation.date).toLocaleDateString('pt-BR')}
                  </CardDescription>
                </div>
                <div className="flex gap-1">
                  {onEdit && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onEdit(evaluation)}
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                  )}
                  {onDelete && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onDelete(evaluation.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs text-muted-foreground">Altura</p>
                  <p className="text-sm font-semibold">{evaluation.height}cm</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Peso</p>
                  <p className="text-sm font-semibold">{evaluation.weight}kg</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs text-muted-foreground">IMC</p>
                  <p className="text-sm font-semibold">{evaluation.bmi.toFixed(1)}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Gordura Corporal</p>
                  <p className="text-sm font-semibold">{evaluation.bodyFat}%</p>
                </div>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">Observações</p>
                <p className="text-xs text-foreground line-clamp-2">{evaluation.notes || '-'}</p>
              </div>
            </CardContent>
          </Card>
        ))
      )}
    </div>
  )
}
