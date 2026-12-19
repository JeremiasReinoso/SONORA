/**
 * Input Component - Neo-Brutalism Design System
 */
import React, { type InputHTMLAttributes, type ReactNode } from 'react';
import type { CSSCustomProperty } from '@sonora/shared';
export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
    /** Label text */
    label?: string;
    /** Placeholder text */
    placeholder?: string;
    /** Error message */
    error?: string;
    /** Hint text */
    hint?: string;
    /** Left icon */
    leftIcon?: ReactNode;
    /** Right icon */
    rightIcon?: ReactNode;
    /** Custom CSS variables */
    styleVars?: Record<CSSCustomProperty, string>;
}
export declare const Input: React.ForwardRefExoticComponent<InputProps & React.RefAttributes<HTMLInputElement>>;
/** Textarea component */
export interface TextareaProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'> {
    label?: string;
    placeholder?: string;
    error?: string;
    hint?: string;
    rows?: number;
    styleVars?: Record<CSSCustomProperty, string>;
}
export declare const Textarea: React.ForwardRefExoticComponent<TextareaProps & React.RefAttributes<HTMLTextAreaElement>>;
//# sourceMappingURL=Input.d.ts.map