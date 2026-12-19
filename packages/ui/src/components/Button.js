import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
/**
 * Button Component - Neo-Brutalism Design System
 */
import React, { forwardRef } from 'react';
/** Button component with Neo-Brutalism styling */
export const Button = forwardRef(({ variant = 'primary', size = 'default', fullWidth = false, leftIcon, rightIcon, loading = false, disabled, styleVars, className = '', children, asChild = false, ...props }, ref) => {
    const isDisabled = disabled || loading;
    const baseClasses = 'btn';
    const variantClasses = `btn-${variant}`;
    const sizeClasses = size !== 'default' ? `btn-${size}` : '';
    const widthClasses = fullWidth ? 'btn-full' : '';
    const combinedClassName = [baseClasses, variantClasses, sizeClasses, widthClasses, className]
        .filter(Boolean)
        .join(' ');
    const style = styleVars ? { ...styleVars } : {};
    // If asChild is true, we expect a single child element (like Link)
    // and we spread the button props onto it
    if (asChild) {
        const child = React.Children.only(children);
        return React.cloneElement(child, {
            ...props,
            className: [combinedClassName, child.props.className].filter(Boolean).join(' '),
            style: { ...style, ...child.props.style },
            ref,
            disabled: isDisabled,
            'aria-disabled': isDisabled,
            'aria-busy': loading,
        });
    }
    return (_jsx("button", { ref: ref, className: combinedClassName, style: style, disabled: isDisabled, "aria-disabled": isDisabled, "aria-busy": loading, ...props, children: loading ? (_jsxs("span", { className: "flex items-center gap-2", children: [_jsx("span", { className: "spinner", "aria-hidden": "true" }), _jsx("span", { children: "Cargando..." })] })) : (_jsxs(_Fragment, { children: [leftIcon && _jsx("span", { className: "flex-shrink-0", "aria-hidden": "true", children: leftIcon }), _jsx("span", { className: "truncate", children: children }), rightIcon && _jsx("span", { className: "flex-shrink-0", "aria-hidden": "true", children: rightIcon })] })) }));
});
Button.displayName = 'Button';
export const IconButton = forwardRef(({ icon, size = 'default', variant = 'ghost', 'aria-label': ariaLabel, disabled, styleVars, className = '', ...props }, ref) => {
    const sizeClasses = {
        sm: 'btn-sm',
        default: '',
        lg: 'btn-lg'
    };
    const combinedClassName = ['btn', `btn-${variant}`, sizeClasses[size], className]
        .filter(Boolean)
        .join(' ');
    const style = styleVars ? { ...styleVars } : {};
    // Make icon buttons square
    style.width = style.height = undefined;
    return (_jsx("button", { ref: ref, className: combinedClassName, style: style, disabled: disabled, "aria-disabled": disabled, "aria-label": ariaLabel, ...props, children: _jsx("span", { className: "flex items-center justify-center", "aria-hidden": "true", children: icon }) }));
});
IconButton.displayName = 'IconButton';
//# sourceMappingURL=Button.js.map