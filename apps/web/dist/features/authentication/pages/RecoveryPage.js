import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Password Recovery Page
 */
import { useState } from 'react';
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
    const handleSubmit = async (e) => {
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
        }
        catch {
            toast.error('Error', 'No se pudo enviar el correo');
        }
        finally {
            setLoading(false);
        }
    };
    if (sent) {
        return (_jsx("div", { className: "min-h-screen flex items-center justify-center p-4 bg-primary-50 dark:bg-neutral-900", children: _jsxs(Card, { className: "w-full max-w-md text-center", variant: "elevated", children: [_jsxs(CardHeader, { children: [_jsx("div", { className: "w-16 h-16 mx-auto mb-4 rounded-full bg-success-100 dark:bg-success-900 flex items-center justify-center", children: _jsx(CheckCircle, { size: 32, className: "text-success-main" }) }), _jsx("h1", { className: "text-xl font-bold text-primary", children: "Correo enviado" }), _jsxs("p", { className: "text-secondary text-sm mt-1", children: ["Hemos enviado un enlace a ", _jsx("strong", { children: email })] })] }), _jsx(CardContent, { children: _jsx("p", { className: "text-secondary text-sm", children: "Revisa tu bandeja de entrada (y spam) para restablecer tu contrase\u00F1a. El enlace expira en 1 hora." }) }), _jsxs(CardFooter, { className: "justify-center gap-3", children: [_jsx(Button, { variant: "secondary", onClick: () => { setSent(false); setEmail(''); }, children: "Volver" }), _jsx(Button, { variant: "primary", asChild: true, children: _jsx(Link, { to: "/login", children: "Iniciar sesi\u00F3n" }) })] })] }) }));
    }
    return (_jsx("div", { className: "min-h-screen flex items-center justify-center p-4 bg-primary-50 dark:bg-neutral-900", children: _jsxs(Card, { className: "w-full max-w-md", variant: "elevated", children: [_jsx(CardHeader, { children: _jsxs("div", { className: "text-center", children: [_jsxs(Link, { to: "/home", className: "inline-flex items-center justify-center gap-2 font-bold text-2xl text-primary mb-4", children: [_jsxs("svg", { width: "40", height: "40", viewBox: "0 0 32 32", fill: "none", "aria-hidden": "true", children: [_jsx("rect", { width: "32", height: "32", rx: "4", fill: "currentColor" }), _jsx("path", { d: "M8 20V12c0-2.2 1.8-4 4-4h8c2.2 0 4 1.8 4 4v8c0 2.2-1.8 4-4 4H12c-2.2 0-4-1.8-4-4z", stroke: "#D9FF43", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" }), _jsx("path", { d: "M16 8v8", stroke: "#D9FF43", strokeWidth: "2", strokeLinecap: "round" }), _jsx("path", { d: "M12 16h8", stroke: "#D9FF43", strokeWidth: "2", strokeLinecap: "round" })] }), _jsx("span", { children: "SONORA" })] }), _jsx("h1", { className: "text-xl font-bold text-primary", children: "Recuperar contrase\u00F1a" }), _jsx("p", { className: "text-secondary text-sm mt-1", children: "Te enviaremos un enlace para restablecerla" })] }) }), _jsx(CardContent, { children: _jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [_jsx(Input, { label: "Correo electr\u00F3nico", type: "email", value: email, onChange: (e) => { setEmail(e.target.value); setError(''); }, placeholder: "tu@correo.com", error: error, leftIcon: _jsx(Mail, { size: 20 }), autoComplete: "email", required: true }), error && (_jsxs("div", { className: "flex items-center gap-2 p-3 bg-error-50 dark:bg-error-900/30 border border-error-200 dark:border-error-800 rounded-lg text-error text-sm", children: [_jsx(AlertCircle, { size: 16 }), _jsx("span", { children: error })] })), _jsx(Button, { type: "submit", className: "w-full", size: "lg", loading: loading, leftIcon: loading ? _jsx(Loader2, { size: 18, className: "animate-spin" }) : undefined, children: "Enviar enlace" })] }) }), _jsx(CardFooter, { className: "justify-center", children: _jsxs("p", { className: "text-secondary text-sm", children: ["\u00BFRecordaste tu contrase\u00F1a?", ' ', _jsx(Link, { to: "/login", className: "text-primary hover:underline font-medium", children: "Iniciar sesi\u00F3n" })] }) })] }) }));
}
//# sourceMappingURL=RecoveryPage.js.map