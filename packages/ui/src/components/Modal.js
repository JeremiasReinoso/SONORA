import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Modal Component - Neo-Brutalism Design System
 */
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
const sizeClasses = {
    sm: 'max-w-sm',
    default: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    full: 'max-w-4xl'
};
export function Modal({ open, onClose, title, children, footer, size = 'default', closeOnOverlayClick = true, closeOnEscape = true, styleVars, className = '' }) {
    const modalRef = useRef(null);
    const previousActiveElement = useRef(null);
    useEffect(() => {
        if (open) {
            previousActiveElement.current = document.activeElement;
            document.body.style.overflow = 'hidden';
            modalRef.current?.focus();
            const handleKeyDown = (event) => {
                if (event.key === 'Escape' && closeOnEscape) {
                    onClose();
                }
                // Trap focus
                if (event.key === 'Tab' && modalRef.current) {
                    const focusableElements = modalRef.current.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
                    const firstElement = focusableElements[0];
                    const lastElement = focusableElements[focusableElements.length - 1];
                    if (event.shiftKey && document.activeElement === firstElement) {
                        event.preventDefault();
                        lastElement?.focus();
                    }
                    else if (!event.shiftKey && document.activeElement === lastElement) {
                        event.preventDefault();
                        firstElement?.focus();
                    }
                }
            };
            document.addEventListener('keydown', handleKeyDown);
            return () => {
                document.removeEventListener('keydown', handleKeyDown);
                document.body.style.overflow = '';
                previousActiveElement.current?.focus();
            };
        }
    }, [open, closeOnEscape, onClose]);
    if (!open)
        return null;
    const style = styleVars ? { ...styleVars } : {};
    const modalContent = (_jsx("div", { className: "modal-overlay", onClick: closeOnOverlayClick ? onClose : undefined, role: "dialog", "aria-modal": "true", "aria-labelledby": title ? 'modal-title' : undefined, children: _jsxs("div", { ref: modalRef, className: `modal ${sizeClasses[size]} ${className}`, style: style, tabIndex: -1, onClick: (e) => e.stopPropagation(), children: [(title || footer) && (_jsxs("div", { className: "modal-header", children: [title && (_jsx("h2", { id: "modal-title", className: "modal-title", children: title })), _jsx("button", { className: "modal-close", onClick: onClose, "aria-label": "Cerrar modal", children: _jsxs("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [_jsx("line", { x1: "18", y1: "6", x2: "6", y2: "18" }), _jsx("line", { x1: "6", y1: "6", x2: "18", y2: "18" })] }) })] })), _jsx("div", { className: "modal-body", children: children }), footer && (_jsx("div", { className: "modal-footer", children: footer }))] }) }));
    if (typeof window === 'undefined')
        return null;
    return createPortal(modalContent, document.body);
}
export function ConfirmModal({ open, onClose, onConfirm, title, message, confirmText = 'Confirmar', cancelText = 'Cancelar', variant = 'primary', loading = false }) {
    return (_jsxs(Modal, { open: open, onClose: onClose, title: title, size: "sm", children: [_jsx("p", { className: "text-secondary", children: message }), _jsxs("div", { className: "modal-footer", slot: "footer", children: [_jsx("button", { className: "btn btn-secondary", onClick: onClose, disabled: loading, children: cancelText }), _jsx("button", { className: `btn btn-${variant === 'danger' ? 'danger' : 'primary'}`, onClick: onConfirm, disabled: loading, children: loading ? 'Procesando...' : confirmText })] })] }));
}
//# sourceMappingURL=Modal.js.map