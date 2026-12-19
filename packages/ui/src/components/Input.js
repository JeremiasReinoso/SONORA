import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Input Component - Neo-Brutalism Design System
 */
import React, { forwardRef } from 'react';
export const Input = forwardRef(({ label, placeholder, error, hint, leftIcon, rightIcon, disabled, readOnly, required, id, styleVars, className = '', ...props }, ref) => {
    const inputId = id || `input-${React.useId()}`;
    const errorId = error ? `${inputId}-error` : undefined;
    const hintId = hint ? `${inputId}-hint` : undefined;
    const style = styleVars ? { ...styleVars } : {};
    const hasLeftIcon = Boolean(leftIcon);
    return (_jsxs("div", { className: "input-wrapper", style: style, children: [label && (_jsxs("label", { htmlFor: inputId, className: "input-label", children: [label, required && _jsx("span", { className: "text-error ml-1", "aria-hidden": "true", children: "*" })] })), _jsxs("div", { className: hasLeftIcon ? 'input-with-icon' : '', children: [leftIcon && (_jsx("span", { className: "input-icon", "aria-hidden": "true", children: leftIcon })), _jsx("input", { ref: ref, id: inputId, className: `input ${error ? 'input-error' : ''} ${className}`, placeholder: placeholder, disabled: disabled, readOnly: readOnly, required: required, "aria-invalid": Boolean(error), "aria-describedby": [errorId, hintId].filter(Boolean).join(' ') || undefined, "aria-required": required, ...props }), rightIcon && (_jsx("span", { className: "input-icon", style: { left: 'auto', right: '0.75rem' }, "aria-hidden": "true", children: rightIcon }))] }), error && (_jsx("p", { id: errorId, className: "input-error-text", role: "alert", children: error })), hint && !error && (_jsx("p", { id: hintId, className: "input-hint", children: hint }))] }));
});
Input.displayName = 'Input';
export const Textarea = forwardRef(({ label, placeholder, error, hint, rows = 4, disabled, readOnly, required, id, styleVars, className = '', ...props }, ref) => {
    const textareaId = id || `textarea-${React.useId()}`;
    const errorId = error ? `${textareaId}-error` : undefined;
    const hintId = hint ? `${textareaId}-hint` : undefined;
    const style = styleVars ? { ...styleVars } : {};
    return (_jsxs("div", { className: "input-wrapper", style: style, children: [label && (_jsxs("label", { htmlFor: textareaId, className: "input-label", children: [label, required && _jsx("span", { className: "text-error ml-1", "aria-hidden": "true", children: "*" })] })), _jsx("textarea", { ref: ref, id: textareaId, className: `input ${error ? 'input-error' : ''} ${className}`, placeholder: placeholder, disabled: disabled, readOnly: readOnly, required: required, rows: rows, "aria-invalid": Boolean(error), "aria-describedby": [errorId, hintId].filter(Boolean).join(' ') || undefined, "aria-required": required, ...props }), error && (_jsx("p", { id: errorId, className: "input-error-text", role: "alert", children: error })), hint && !error && (_jsx("p", { id: hintId, className: "input-hint", children: hint }))] }));
});
Textarea.displayName = 'Textarea';
//# sourceMappingURL=Input.js.map