import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Badge Component - Neo-Brutalism Design System
 */
import { forwardRef } from 'react';
export const Badge = forwardRef(({ variant = 'primary', size = 'default', dot = false, dotColor, styleVars, className = '', children, ...props }, ref) => {
    const variantClasses = {
        primary: 'badge-primary',
        secondary: 'badge-secondary',
        success: 'badge-success',
        warning: 'badge-warning',
        error: 'badge-error',
        outline: 'badge-outline'
    };
    const sizeStyles = {
        sm: { padding: '0.125rem 0.5rem', fontSize: '0.625rem' },
        default: { padding: '0.25rem 0.75rem', fontSize: '0.75rem' },
        lg: { padding: '0.375rem 1rem', fontSize: '0.875rem' }
    };
    const style = {
        ...sizeStyles[size],
        ...styleVars
    };
    const combinedClassName = ['badge', variantClasses[variant], className].filter(Boolean).join(' ');
    return (_jsxs("span", { ref: ref, className: combinedClassName, style: style, ...props, children: [dot && (_jsx("span", { className: "inline-block w-1.5 h-1.5 rounded-full mr-1.5 flex-shrink-0", style: { backgroundColor: dotColor || 'currentColor' }, "aria-hidden": "true" })), children] }));
});
Badge.displayName = 'Badge';
//# sourceMappingURL=Badge.js.map