import { createContext, ReactNode, useState } from 'react'
import { Usuario, PapelUsuario } from './types'
import { usuarioAtual as mockUser } from './mock-data'

export interface AuthContextType {
  usuario: Usuario | null
  papel: PapelUsuario | null
  isAuthenticated: boolean
  login: (email: string, senha: string) => Promise<void>
  logout: () => void
  hasRole: (role: PapelUsuario | PapelUsuario[]) => boolean
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(mockUser)
  const [papel] = useState<PapelUsuario | null>(mockUser?.papel || null)

  const login = async (email: string, senha: string) => {
    // Mock login - em produção, chamar API
    if (email && senha) {
      setUsuario(mockUser)
    }
  }

  const logout = () => {
    setUsuario(null)
  }

  const hasRole = (role: PapelUsuario | PapelUsuario[]) => {
    if (!usuario) return false
    const roles = Array.isArray(role) ? role : [role]
    return roles.includes(usuario.papel)
  }

  return (
    <AuthContext.Provider
      value={{
        usuario,
        papel,
        isAuthenticated: !!usuario,
        login,
        logout,
        hasRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
