/**
 * Toast Component - Neo-Brutalism Design System
 */
import React, { type ReactNode } from 'react';
import type { ToastType } from '@sonora/shared';
export interface Toast {
    id: string;
    type: ToastType;
    title: string;
    message?: string;
    duration?: number;
    action?: {
        label: string;
        onClick: () => void;
    };
}
interface ToastContextValue {
    toasts: Toast[];
    addToast: (toast: Omit<Toast, 'id'>) => string;
    removeToast: (id: string) => void;
}
export declare function useToast(): ToastContextValue;
interface ToastProviderProps {
    children: ReactNode;
    /** Maximum number of toasts to show */
    maxToasts?: number;
    /** Default duration in ms */
    defaultDuration?: number;
}
export declare function ToastProvider({ children, maxToasts, defaultDuration }: ToastProviderProps): React.JSX.Element;
interface ToastActions {
    (options: Omit<Toast, 'id'>): string;
    info: (title: string, message?: string, options?: Partial<Toast>) => string;
    success: (title: string, message?: string, options?: Partial<Toast>) => string;
    warning: (title: string, message?: string, options?: Partial<Toast>) => string;
    error: (title: string, message?: string, options?: Partial<Toast>) => string;
}
/** Hook for easy toast usage */
export declare function useToastActions(): ToastActions;
export {};
//# sourceMappingURL=Toast.d.ts.map