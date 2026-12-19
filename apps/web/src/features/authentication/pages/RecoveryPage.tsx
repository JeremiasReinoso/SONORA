/**
 * Password Recovery Page
 */

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { Button, Input, Card, CardHeader, CardContent, CardFooter } from '@sonora/ui';
import { useToastActions } from '@/components/ToastContainer';

export function RecoveryPage() {
  const navigate = useNavigate();
  const toast = useToastActions();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Introduce un correo válido');
      return;
    }

    setLoading(true);
    setError('');
    try {
      // TODO: Implement actual auth with Supabase
      await new Promise(resolve => setTimeout(resolve, 1500));
      setSent(true);
      toast.success('Correo enviado', 'Revisa tu bandeja de entrada para restablecer la contraseña');
    } catch {
      toast.error('Error', 'No se pudo enviar el correo');
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-primary-50 dark:bg-neutral-900">
        <Card className="w-full max-w-md text-center" variant="elevated">
          <CardHeader>
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-success-100 dark:bg-success-900 flex items-center justify-center">
              <CheckCircle size={32} className="text-success-main" />
            </div>
            <h1 className="text-xl font-bold text-primary">Correo enviado</h1>
            <p className="text-secondary text-sm mt-1">Hemos enviado un enlace a <strong>{email}</strong></p>
          </CardHeader>
          <CardContent>
            <p className="text-secondary text-sm">
              Revisa tu bandeja de entrada (y spam) para restablecer tu contraseña.
              El enlace expira en 1 hora.
            </p>
          </CardContent>
          <CardFooter className="justify-center gap-3">
            <Button variant="secondary" onClick={() => { setSent(false); setEmail(''); }}>Volver</Button>
            <Button variant="primary" asChild>
              <Link to="/login">Iniciar sesión</Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-primary-50 dark:bg-neutral-900">
      <Card className="w-full max-w-md" variant="elevated">
        <CardHeader>
          <div className="text-center">
            <Link to="/home" className="inline-flex items-center justify-center gap-2 font-bold text-2xl text-primary mb-4">
              <svg width="40" height="40" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <rect width="32" height="32" rx="4" fill="currentColor" />
                <path d="M8 20V12c0-2.2 1.8-4 4-4h8c2.2 0 4 1.8 4 4v8c0 2.2-1.8 4-4 4H12c-2.2 0-4-1.8-4-4z" stroke="#D9FF43" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                <path d="M16 8v8" stroke="#D9FF43" strokeWidth="2" strokeLinecap="round" />
                <path d="M12 16h8" stroke="#D9FF43" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span>SONORA</span>
            </Link>
            <h1 className="text-xl font-bold text-primary">Recuperar contraseña</h1>
            <p className="text-secondary text-sm mt-1">Te enviaremos un enlace para restablecerla</p>
          </div>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Correo electrónico"
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(''); }}
              placeholder="tu@correo.com"
              error={error}
              leftIcon={<Mail size={20} />}
              autoComplete="email"
              required
            />

            {error && (
              <div className="flex items-center gap-2 p-3 bg-error-50 dark:bg-error-900/30 border border-error-200 dark:border-error-800 rounded-lg text-error text-sm">
                <AlertCircle size={16} />
                <span>{error}</span>
              </div>
            )}

            <Button type="submit" className="w-full" size="lg" loading={loading} leftIcon={loading ? <Loader2 size={18} className="animate-spin" /> : undefined}>
              Enviar enlace
            </Button>
          </form>
        </CardContent>

        <CardFooter className="justify-center">
          <p className="text-secondary text-sm">
            ¿Recordaste tu contraseña?{' '}
            <Link to="/login" className="text-primary hover:underline font-medium">Iniciar sesión</Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}