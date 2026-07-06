import { Metadata } from 'next'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'Autenticação - Garagem Rock',
  description: 'Faça login ou cadastre-se',
}

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex bg-background">
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary to-secondary items-center justify-center p-12">
        <div className="max-w-md text-center space-y-8">
          <div className="flex justify-center">
            <Image 
              src="/logo-garagem-rock.png" 
              alt="Garagem Rock" 
              width={120} 
              height={120}
              className="drop-shadow-lg"
            />
          </div>
          <div className="space-y-4">
            <h1 className="text-4xl font-bold text-white">Garagem Rock System</h1>
            <p className="text-lg text-white/80">Gestão completa de academias e centros de treinamento</p>
            <div className="flex gap-2 justify-center text-white/70 text-sm pt-4">
              <span>✓ Dashboard Inteligente</span>
              <span>✓ Gestão de Alunos</span>
              <span>✓ Treinos Personalizados</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <div className="lg:hidden mb-8 text-center">
            <div className="flex justify-center mb-4">
              <Image 
                src="/logo-garagem-rock.png" 
                alt="Garagem Rock" 
                width={60} 
                height={60}
              />
            </div>
            <h1 className="text-2xl font-bold text-foreground">Garagem Rock</h1>
          </div>
          {children}
        </div>
      </div>
    </div>
  )
}
