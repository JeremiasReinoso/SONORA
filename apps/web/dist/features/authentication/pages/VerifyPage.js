import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Email Verification Page
 */
import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Loader2, CheckCircle, AlertCircle, Clock } from 'lucide-react';
import { Button, Card, CardHeader, CardContent, CardFooter } from '@sonora/ui';
import { useToastActions } from '@/components/ToastContainer';
export function VerifyPage() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const toast = useToastActions();
    const token = searchParams.get('token');
    const [status, setStatus] = useState('verifying');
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
            }
            catch {
                setStatus('error');
                setError('El enlace ha expirado o es inválido');
                toast.error('Error', 'No se pudo verificar el correo');
            }
        };
        verify();
    }, [token, toast]);
    if (status === 'success') {
        return (_jsx("div", { className: "min-h-screen flex items-center justify-center p-4 bg-primary-50 dark:bg-neutral-900", children: _jsxs(Card, { className: "w-full max-w-md text-center", variant: "elevated", children: [_jsxs(CardHeader, { children: [_jsx("div", { className: "w-16 h-16 mx-auto mb-4 rounded-full bg-success-100 dark:bg-success-900 flex items-center justify-center", children: _jsx(CheckCircle, { size: 32, className: "text-success-main" }) }), _jsx("h1", { className: "text-xl font-bold text-primary", children: "\u00A1Correo verificado!" }), _jsx("p", { className: "text-secondary text-sm mt-1", children: "Tu cuenta de SONORA ya est\u00E1 activa" })] }), _jsx(CardContent, { children: _jsx("p", { className: "text-secondary text-sm", children: "Ahora puedes iniciar sesi\u00F3n y disfrutar de tu m\u00FAsica sin l\u00EDmites." }) }), _jsx(CardFooter, { className: "justify-center", children: _jsx(Button, { variant: "primary", asChild: true, children: _jsx(Link, { to: "/login", children: "Iniciar sesi\u00F3n" }) }) })] }) }));
    }
    if (status === 'error') {
        return (_jsx("div", { className: "min-h-screen flex items-center justify-center p-4 bg-primary-50 dark:bg-neutral-900", children: _jsxs(Card, { className: "w-full max-w-md text-center", variant: "elevated", children: [_jsxs(CardHeader, { children: [_jsx("div", { className: "w-16 h-16 mx-auto mb-4 rounded-full bg-error-100 dark:bg-error-900 flex items-center justify-center", children: _jsx(AlertCircle, { size: 32, className: "text-error-main" }) }), _jsx("h1", { className: "text-xl font-bold text-error", children: "Verificaci\u00F3n fallida" }), _jsx("p", { className: "text-secondary text-sm mt-1", children: error })] }), _jsx(CardContent, { children: _jsx("p", { className: "text-secondary text-sm", children: "El enlace de verificaci\u00F3n puede haber expirado o ya fue utilizado." }) }), _jsxs(CardFooter, { className: "justify-center gap-3", children: [_jsx(Button, { variant: "secondary", asChild: true, children: _jsx(Link, { to: "/register", children: "Crear nueva cuenta" }) }), _jsx(Button, { variant: "primary", asChild: true, children: _jsx(Link, { to: "/login", children: "Iniciar sesi\u00F3n" }) })] })] }) }));
    }
    return (_jsx("div", { className: "min-h-screen flex items-center justify-center p-4 bg-primary-50 dark:bg-neutral-900", children: _jsxs(Card, { className: "w-full max-w-md text-center", variant: "elevated", children: [_jsxs(CardHeader, { children: [_jsx("div", { className: "w-16 h-16 mx-auto mb-4 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center", children: _jsx(Loader2, { size: 32, className: "text-primary-600 animate-spin" }) }), _jsx("h1", { className: "text-xl font-bold text-primary", children: "Verificando correo..." }), _jsx("p", { className: "text-secondary text-sm mt-1", children: "Por favor espera un momento" })] }), _jsx(CardContent, { children: _jsxs("div", { className: "flex items-center justify-center gap-2 text-tertiary text-sm", children: [_jsx(Clock, { size: 16 }), _jsx("span", { children: "Esto puede tardar unos segundos" })] }) })] }) }));
}
//# sourceMappingURL=VerifyPage.js.map