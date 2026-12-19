import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Toast Component - Neo-Brutalism Design System
 */
import { useState, useEffect, useCallback, createContext, useContext } from 'react';
const ToastContext = createContext(null);
export function useToast() {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error('useToast must be used within a ToastProvider');
    }
    return context;
}
export function ToastProvider({ children, maxToasts = 5, defaultDuration = 5000 }) {
    const [toasts, setToasts] = useState([]);
    const addToast = useCallback((toast) => {
        const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
        const newToast = { ...toast, id, duration: toast.duration ?? defaultDuration };
        setToasts((prev) => {
            const updated = [newToast, ...prev].slice(0, maxToasts);
            return updated;
        });
        return id;
    }, [maxToasts, defaultDuration]);
    const removeToast = useCallback((id) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    }, []);
    useEffect(() => {
        const timers = toasts
            .filter((t) => t.duration && t.duration > 0)
            .map((t) => setTimeout(() => removeToast(t.id), t.duration));
        return () => timers.forEach(clearTimeout);
    }, [toasts, removeToast]);
    return (_jsxs(ToastContext.Provider, { value: { toasts, addToast, removeToast }, children: [children, _jsx(ToastContainer, { toasts: toasts, onRemove: removeToast })] }));
}
function ToastContainer({ toasts, onRemove }) {
    if (toasts.length === 0)
        return null;
    return (_jsx("div", { className: "toast-container", role: "region", "aria-live": "polite", "aria-label": "Notificaciones", children: toasts.map((toast) => (_jsx(ToastItem, { toast: toast, onRemove: onRemove }, toast.id))) }));
}
function ToastItem({ toast, onRemove }) {
    const iconMap = {
        info: (_jsxs("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [_jsx("circle", { cx: "12", cy: "12", r: "10" }), _jsx("line", { x1: "12", y1: "16", x2: "12", y2: "12" }), _jsx("line", { x1: "12", y1: "8", x2: "12.01", y2: "8" })] })),
        success: (_jsxs("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [_jsx("path", { d: "M22 11.08V12a10 10 0 1 1-5.93-9.14" }), _jsx("polyline", { points: "22 4 12 14.01 9 11.01" })] })),
        warning: (_jsxs("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [_jsx("path", { d: "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" }), _jsx("line", { x1: "12", y1: "9", x2: "12", y2: "13" }), _jsx("line", { x1: "12", y1: "17", x2: "12.01", y2: "17" })] })),
        error: (_jsxs("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [_jsx("circle", { cx: "12", cy: "12", r: "10" }), _jsx("line", { x1: "15", y1: "9", x2: "9", y2: "15" }), _jsx("line", { x1: "9", y1: "9", x2: "15", y2: "15" })] }))
    };
    return (_jsxs("div", { className: `toast toast-${toast.type}`, role: "alert", children: [_jsx("div", { className: "toast-icon", "aria-hidden": "true", children: iconMap[toast.type] }), _jsxs("div", { className: "toast-content", children: [_jsx("div", { className: "toast-title", children: toast.title }), toast.message && _jsx("div", { className: "toast-message", children: toast.message }), toast.action && (_jsx("button", { className: "btn btn-ghost btn-sm mt-2", onClick: () => {
                            toast.action?.onClick();
                            onRemove(toast.id);
                        }, children: toast.action.label }))] }), _jsx("button", { className: "toast-close", onClick: () => onRemove(toast.id), "aria-label": "Cerrar notificaci\u00F3n", children: _jsxs("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [_jsx("line", { x1: "18", y1: "6", x2: "6", y2: "18" }), _jsx("line", { x1: "6", y1: "6", x2: "18", y2: "18" })] }) })] }));
}
/** Hook for easy toast usage */
export function useToastActions() {
    const { addToast } = useToast();
    const toast = useCallback((options) => addToast(options), [addToast]);
    toast.info = (title, message, options) => addToast({ type: 'info', title, message, ...options });
    toast.success = (title, message, options) => addToast({ type: 'success', title, message, ...options });
    toast.warning = (title, message, options) => addToast({ type: 'warning', title, message, ...options });
    toast.error = (title, message, options) => addToast({ type: 'error', title, message, ...options });
    return toast;
}
//# sourceMappingURL=Toast.js.map