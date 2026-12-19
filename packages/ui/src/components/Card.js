import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Card Component - Neo-Brutalism Design System
 */
import React from 'react';
export const Card = React.forwardRef(({ variant = 'elevated', interactive = false, styleVars, className = '', children, onClick, ...props }, ref) => {
    const variantClasses = {
        elevated: '',
        flat: 'card-flat',
        outlined: 'card-outlined'
    };
    const interactiveClasses = interactive ? 'card-interactive' : '';
    const combinedClassName = ['card', variantClasses[variant], interactiveClasses, className]
        .filter(Boolean)
        .join(' ');
    const style = styleVars ? { ...styleVars } : {};
    const handleClick = (e) => {
        onClick?.(e);
    };
    return (_jsx("div", { ref: ref, className: combinedClassName, style: style, onClick: handleClick, tabIndex: interactive ? 0 : undefined, role: interactive ? 'button' : undefined, onKeyDown: (e) => {
            if (interactive && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                onClick?.(e);
            }
        }, ...props, children: children }));
});
Card.displayName = 'Card';
export const CardHeader = React.forwardRef(({ title, subtitle, action, styleVars, className = '', children, ...props }, ref) => {
    const style = styleVars ? { ...styleVars } : {};
    return (_jsxs("div", { ref: ref, className: `flex items-start justify-between gap-4 mb-4 ${className}`, style: style, ...props, children: [_jsxs("div", { className: "flex-1 min-w-0", children: [title && (_jsx("h3", { className: "text-lg font-bold text-primary truncate", children: title })), subtitle && (_jsx("p", { className: "text-sm text-secondary mt-1", children: subtitle })), children] }), action && (_jsx("div", { className: "flex-shrink-0", children: action }))] }));
});
CardHeader.displayName = 'CardHeader';
export const CardContent = React.forwardRef(({ styleVars, className = '', children, ...props }, ref) => {
    const style = styleVars ? { ...styleVars } : {};
    return (_jsx("div", { ref: ref, className: className, style: style, ...props, children: children }));
});
CardContent.displayName = 'CardContent';
export const CardFooter = React.forwardRef(({ styleVars, className = '', children, ...props }, ref) => {
    const style = styleVars ? { ...styleVars } : {};
    return (_jsx("div", { ref: ref, className: `flex items-center justify-end gap-3 mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-700 ${className}`, style: style, ...props, children: children }));
});
CardFooter.displayName = 'CardFooter';
export const MediaCard = ({ image, title, subtitle, badge, onPlay, onClick, aspectRatio = 'square', styleVars }) => {
    const style = {
        ...styleVars,
        aspectRatio: aspectRatio === 'square' ? '1 / 1' : '4 / 3'
    };
    const handleClick = (e) => {
        if (onClick && !e.currentTarget.querySelector('button:hover')) {
            onClick();
        }
    };
    const handlePlayClick = (e) => {
        e.stopPropagation();
        onPlay?.();
    };
    return (_jsxs(Card, { variant: "elevated", interactive: Boolean(onClick || onPlay), onClick: handleClick, styleVars: styleVars, children: [_jsxs("div", { className: "relative", style: style, children: [_jsx("img", { src: image, alt: "", className: "w-full h-full object-cover rounded-t-lg", loading: "lazy" }), badge && (_jsx("span", { className: "absolute top-2 left-2 badge badge-primary", children: badge })), onPlay && (_jsx("button", { className: "btn btn-primary absolute bottom-2 right-2 opacity-0 translate-y-2 transition-all duration-fast hover:opacity-100 hover:translate-y-0 group-hover:opacity-100 group-hover:translate-y-0", onClick: handlePlayClick, "aria-label": `Reproducir ${title}`, children: _jsx("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: _jsx("polygon", { points: "5 3 19 12 5 21 5 3" }) }) }))] }), _jsxs("div", { className: "mt-3 min-h-0", children: [_jsx("h4", { className: "font-semibold text-primary truncate", children: title }), subtitle && _jsx("p", { className: "text-sm text-secondary truncate mt-1", children: subtitle })] })] }));
};
//# sourceMappingURL=Card.js.map