'use client'

import { useContext } from 'react'
import { AuthContext, AuthContextType } from '@/lib/auth-context'

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth deve ser usado dentro de AuthProvider')
  }
  return context
}
