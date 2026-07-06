'use client'

import { Exercise } from '@/lib/types'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Edit2, Trash2 } from 'lucide-react'

interface ExercisesTableProps {
  exercises: Exercise[]
  onEdit?: (exercise: Exercise) => void
  onDelete?: (id: string) => void
}

export function ExercisesTable({ exercises, onEdit, onDelete }: ExercisesTableProps) {
  const difficultyColor = {
    beginner: 'bg-success text-success-foreground',
    intermediate: 'bg-warning text-warning-foreground',
    advanced: 'bg-destructive text-destructive-foreground',
  }

  return (
    <div className="rounded-lg border border-border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nome</TableHead>
            <TableHead>Grupo Muscular</TableHead>
            <TableHead>Dificuldade</TableHead>
            <TableHead>Series</TableHead>
            <TableHead>Repetições</TableHead>
            <TableHead className="text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {exercises.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                Nenhum exercício cadastrado
              </TableCell>
            </TableRow>
          ) : (
            exercises.map((exercise) => (
              <TableRow key={exercise.id}>
                <TableCell className="font-medium">{exercise.name}</TableCell>
                <TableCell>
                  <Badge variant="secondary">{exercise.muscleGroup}</Badge>
                </TableCell>
                <TableCell>
                  <Badge
                    variant={
                      exercise.difficulty === 'beginner'
                        ? 'default'
                        : exercise.difficulty === 'intermediate'
                          ? 'secondary'
                          : 'destructive'
                    }
                  >
                    {exercise.difficulty === 'beginner' && 'Iniciante'}
                    {exercise.difficulty === 'intermediate' && 'Intermediário'}
                    {exercise.difficulty === 'advanced' && 'Avançado'}
                  </Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">{exercise.sets}</TableCell>
                <TableCell className="text-muted-foreground">{exercise.reps}</TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    {onEdit && (
                      <Button variant="ghost" size="sm" onClick={() => onEdit(exercise)}>
                        <Edit2 className="h-4 w-4" />
                      </Button>
                    )}
                    {onDelete && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onDelete(exercise.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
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
