/**
 * Email Verification Page
 */

import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Mail, Loader2, CheckCircle, AlertCircle, Clock } from 'lucide-react';
import { Button, Card, CardHeader, CardContent, CardFooter } from '@sonora/ui';
import { useToastActions } from '@/components/ToastContainer';

export function VerifyPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const toast = useToastActions();
  const token = searchParams.get('token');
  const [status, setStatus] = useState<'verifying' | 'success' | 'error'>('verifying');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!token) {
      setStatus('error');
      setError('Token de verificación inválido');
      return;
    }

    const verify = async () => {
      try {
        // TODO: Implement actual verification with Supabase
        await new Promise(resolve => setTimeout(resolve, 2000));
        setStatus('success');
        toast.success('Correo verificado', 'Tu cuenta ya está activa');
      } catch {
        setStatus('error');
        setError('El enlace ha expirado o es inválido');
        toast.error('Error', 'No se pudo verificar el correo');
      }
    };

    verify();
  }, [token, toast]);

  if (status === 'success') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-primary-50 dark:bg-neutral-900">
        <Card className="w-full max-w-md text-center" variant="elevated">
          <CardHeader>
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-success-100 dark:bg-success-900 flex items-center justify-center">
              <CheckCircle size={32} className="text-success-main" />
            </div>
            <h1 className="text-xl font-bold text-primary">¡Correo verificado!</h1>
            <p className="text-secondary text-sm mt-1">Tu cuenta de SONORA ya está activa</p>
          </CardHeader>
          <CardContent>
            <p className="text-secondary text-sm">
              Ahora puedes iniciar sesión y disfrutar de tu música sin límites.
            </p>
          </CardContent>
          <CardFooter className="justify-center">
            <Button variant="primary" asChild>
              <Link to="/login">Iniciar sesión</Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-primary-50 dark:bg-neutral-900">
        <Card className="w-full max-w-md text-center" variant="elevated">
          <CardHeader>
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-error-100 dark:bg-error-900 flex items-center justify-center">
              <AlertCircle size={32} className="text-error-main" />
            </div>
            <h1 className="text-xl font-bold text-error">Verificación fallida</h1>
            <p className="text-secondary text-sm mt-1">{error}</p>
          </CardHeader>
          <CardContent>
            <p className="text-secondary text-sm">
              El enlace de verificación puede haber expirado o ya fue utilizado.
            </p>
          </CardContent>
          <CardFooter className="justify-center gap-3">
            <Button variant="secondary" asChild>
              <Link to="/register">Crear nueva cuenta</Link>
            </Button>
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
      <Card className="w-full max-w-md text-center" variant="elevated">
        <CardHeader>
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center">
            <Loader2 size={32} className="text-primary-600 animate-spin" />
          </div>
          <h1 className="text-xl font-bold text-primary">Verificando correo...</h1>
          <p className="text-secondary text-sm mt-1">Por favor espera un momento</p>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center gap-2 text-tertiary text-sm">
            <Clock size={16} />
            <span>Esto puede tardar unos segundos</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}