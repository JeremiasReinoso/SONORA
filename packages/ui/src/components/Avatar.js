import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Avatar Component - Neo-Brutalism Design System
 */
import React, { forwardRef } from 'react';
const sizeClasses = {
    xs: 'avatar-xs',
    sm: 'avatar-sm',
    md: 'avatar-md',
    lg: 'avatar-lg',
    xl: 'avatar-xl',
    '2xl': 'avatar-2xl',
    '3xl': 'avatar-3xl',
    '4xl': 'avatar-4xl',
    '5xl': 'avatar-5xl'
};
export const Avatar = forwardRef(({ src, alt = '', fallback, size = 'md', shape = 'circle', status, styleVars, className = '', ...props }, ref) => {
    const sizeClass = sizeClasses[size];
    const shapeClass = shape === 'square' ? 'rounded-lg' : 'rounded-full';
    const combinedClassName = ['avatar', sizeClass, shapeClass, className].filter(Boolean).join(' ');
    const style = styleVars ? { ...styleVars } : {};
    const statusColors = {
        online: 'var(--color-success-main)',
        offline: 'var(--color-neutral-400)',
        busy: 'var(--color-error-main)',
        away: 'var(--color-warning-main)'
    };
    const statusStyle = status
        ? {
            position: 'absolute',
            bottom: 0,
            right: 0,
            width: '25%',
            height: '25%',
            minWidth: '0.5rem',
            minHeight: '0.5rem',
            backgroundColor: statusColors[status],
            border: '2px solid var(--bg-elevated)',
            borderRadius: '50%'
        }
        : {};
    return (_jsxs("div", { ref: ref, className: combinedClassName, style: { ...style, position: 'relative', display: 'inline-flex' }, ...props, children: [src ? (_jsx("img", { src: src, alt: alt, className: "avatar-image w-full h-full", onError: (e) => {
                    e.currentTarget.style.display = 'none';
                } })) : (_jsx("div", { className: "avatar-fallback w-full h-full", "aria-hidden": "true", children: fallback })), status && (_jsxs("span", { className: "sr-only", children: ["Estado: ", status] })), status && (_jsx("div", { style: statusStyle, "aria-hidden": "true" }))] }));
});
Avatar.displayName = 'Avatar';
export const AvatarGroup = forwardRef(({ max = 5, size = 'md', styleVars, className = '', children, ...props }, ref) => {
    const style = styleVars ? { ...styleVars } : {};
    const childrenArray = React.Children.toArray(children);
    const visibleChildren = childrenArray.slice(0, max);
    const remainingCount = childrenArray.length - max;
    return (_jsxs("div", { ref: ref, className: `flex -space-x-2 ${className}`, style: style, role: "group", "aria-label": `${childrenArray.length} avatares`, ...props, children: [visibleChildren.map((child, index) => React.isValidElement(child) ? (React.cloneElement(child, {
                key: child.key || index,
                size,
                style: {
                    ...child.props.style,
                    zIndex: visibleChildren.length - index
                }
            })) : (_jsx("span", { children: child }, index))), remainingCount > 0 && (_jsx("div", { className: `avatar ${sizeClasses[size]} bg-neutral-100 dark:bg-neutral-800 border-neutral-300 dark:border-neutral-600`, style: { zIndex: 0 }, "aria-label": `${remainingCount} más`, children: _jsxs("span", { className: "avatar-fallback w-full h-full text-xs font-semibold text-secondary", children: ["+", remainingCount] }) }))] }));
});
AvatarGroup.displayName = 'AvatarGroup';
//# sourceMappingURL=Avatar.js.map