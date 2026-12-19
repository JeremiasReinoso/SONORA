/**
 * Modal Component - Neo-Brutalism Design System
 */
import React, { type ReactNode } from 'react';
import type { CSSCustomProperty } from '@sonora/shared';
export interface ModalProps {
    /** Is modal open */
    open: boolean;
    /** Close handler */
    onClose: () => void;
    /** Modal title */
    title?: string;
    /** Modal content */
    children: ReactNode;
    /** Footer actions */
    footer?: ReactNode;
    /** Size variant */
    size?: 'sm' | 'default' | 'lg' | 'xl' | 'full';
    /** Close on overlay click */
    closeOnOverlayClick?: boolean;
    /** Close on Escape key */
    closeOnEscape?: boolean;
    /** Custom CSS variables */
    styleVars?: Record<CSSCustomProperty, string>;
    /** Additional class name */
    className?: string;
}
export declare function Modal({ open, onClose, title, children, footer, size, closeOnOverlayClick, closeOnEscape, styleVars, className }: ModalProps): React.ReactPortal | null;
/** Confirmation modal helper */
export interface ConfirmModalProps {
    open: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    variant?: 'danger' | 'primary';
    loading?: boolean;
}
export declare function ConfirmModal({ open, onClose, onConfirm, title, message, confirmText, cancelText, variant, loading }: ConfirmModalProps): React.JSX.Element;
//# sourceMappingURL=Modal.d.ts.map