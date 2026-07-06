import { AuthForm } from '@/components/auth/auth-form'

export const metadata = {
  title: 'Recuperar Senha - GymFlow',
}

export default function ResetPasswordPage() {
  return (
    <div className="space-y-2">
      <h2 className="text-2xl font-semibold text-foreground">Recuperar Senha</h2>
      <p className="text-muted-foreground">Digite seu email para receber um link de recuperação</p>
      <div className="pt-6">
        <AuthForm type="reset-password" />
      </div>
    </div>
  )
}
