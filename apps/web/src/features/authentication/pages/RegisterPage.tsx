/**
 * Register Page
 */

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Eye, EyeOff, Loader2, AlertCircle, CheckCircle } from 'lucide-react';
import { Button, Input, Card, CardHeader, CardContent, CardFooter } from '@sonora/ui';
import { useToastActions } from '@/components/ToastContainer';

export function RegisterPage() {
  const navigate = useNavigate();
  const toast = useToastActions();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.username.trim()) newErrors.username = 'El nombre de usuario es obligatorio';
    else if (formData.username.length < 3) newErrors.username = 'Mínimo 3 caracteres';
    else if (!/^[a-zA-Z0-9_]+$/.test(formData.username)) newErrors.username = 'Solo letras, números y guiones bajos';

    if (!formData.email.trim()) newErrors.email = 'El correo es obligatorio';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Correo inválido';

    if (!formData.password) newErrors.password = 'La contraseña es obligatoria';
    else if (formData.password.length < 8) newErrors.password = 'Mínimo 8 caracteres';
    else if (!/[A-Z]/.test(formData.password)) newErrors.password = 'Debe tener al menos una mayúscula';
    else if (!/[a-z]/.test(formData.password)) newErrors.password = 'Debe tener al menos una minúscula';
    else if (!/[0-9]/.test(formData.password)) newErrors.password = 'Debe tener al menos un número';

    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Las contraseñas no coinciden';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      // TODO: Implement actual auth with Supabase
      await new Promise(resolve => setTimeout(resolve, 1500));
      toast.success('Cuenta creada', 'Bienvenido a SONORA');
      navigate('/home');
    } catch (error) {
      toast.error('Error', 'No se pudo crear la cuenta');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) {
      setErrors(prev => ({ ...prev, [e.target.name]: '' }));
    }
  };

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
            <h1 className="text-xl font-bold text-primary">Crear cuenta</h1>
            <p className="text-secondary text-sm mt-1">Únete a SONORA y sincroniza tu música</p>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Nombre de usuario"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="usuario"
              error={errors.username}
              leftIcon={<User size={20} />}
              autoComplete="username"
              required
            />

            <Input
              label="Correo electrónico"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="tu@correo.com"
              error={errors.email}
              leftIcon={<Mail size={20} />}
              autoComplete="email"
              required
            />

            <Input
              label="Contraseña"
              name="password"
              type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              error={errors.password}
              leftIcon={<Lock size={20} />}
              rightIcon={
                <button
                  type="button"
                  className="text-tertiary hover:text-primary"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              }
              autoComplete="new-password"
              required
            />

            <Input
              label="Confirmar contraseña"
              name="confirmPassword"
              type={showPassword ? 'text' : 'password'}
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="••••••••"
              error={errors.confirmPassword}
              leftIcon={<Lock size={20} />}
              autoComplete="new-password"
              required
            />

            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                id="terms"
                required
                className="mt-1 w-4 h-4 rounded border-2 border-neutral-300 dark:border-neutral-700"
              />
              <label htmlFor="terms" className="text-sm text-secondary">
                Acepto los <Link to="/terms" className="text-primary hover:underline">Términos de servicio</Link> y la <Link to="/privacy" className="text-primary hover:underline">Política de privacidad</Link>
              </label>
            </div>

            <Button type="submit" className="w-full" size="lg" loading={loading} leftIcon={loading ? <Loader2 size={18} className="animate-spin" /> : undefined}>
              Crear cuenta
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-neutral-300 dark:border-neutral-700" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white dark:bg-neutral-900 text-tertiary">O regístrate con</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button variant="secondary" onClick={() => toast.info('Próximamente', 'Registro con Google se implementará con Supabase Auth')} leftIcon={<svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>} disabled={loading}>
              Google
            </Button>
            <Button variant="secondary" onClick={() => toast.info('Próximamente', 'Registro con Apple se implementará con Supabase Auth')} leftIcon={<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.05 20.653c-.781.384-1.619.667-2.502.667-2.546 0-4.392-2.087-4.392-4.653 0-2.576 1.846-4.653 4.392-4.653 1.053 0 1.94.326 2.562.819.193-.485.358-.963.47-1.444H12v-2h4.633c.646 1.787.646 3.523.646 4.707 0 .485-.027.97-.073 1.444zM12 2.591C6.848 2.591 3.012 6.545 2.347 12.04c-.117 1.083-.172 2.177-.172 3.28 0 2.81 1.307 5.003 4.63 5.003 3.177 0 5.696-1.544 5.696-4.59 0-1.177-.33-2.216-.95-2.956h-1.82v-2h2.536c.473-.28.92-.612 1.308-.974.375.436.681.912.89 1.425.32.776.32 1.678.32 2.588.32 2.588 0 4.137-2.782 7.086-7.708 7.086-4.514 0-7.64-2.93-7.64-7.12 0-4.127 2.81-7.076 7.468-7.076 2.438 0 4.52.95 5.764 2.273.057.063.105.13.16.19l2.23-2.23C19.017 3.279 15.843 2.591 12 2.591z"/></svg>} disabled={loading}>
              Apple
            </Button>
          </div>
        </CardContent>

        <CardFooter className="justify-center">
          <p className="text-secondary text-sm">
            ¿Ya tienes cuenta?{' '}
            <Link to="/login" className="text-primary hover:underline font-medium">Inicia sesión</Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}