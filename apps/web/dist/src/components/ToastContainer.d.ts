/**
 * Toast Container - Global toast notifications
 */
import React, { ReactNode } from 'react';
import { Toast } from '@sonora/ui';
interface ToastContextValue {
    toasts: Toast[];
    addToast: (toast: Omit<Toast, 'id'>) => string;
    removeToast: (id: string) => void;
}
export declare function ToastProvider({ children }: {
    children: ReactNode;
}): React.JSX.Element;
export declare function useToastContext(): ToastContextValue;
export { useToastActions } from '@sonora/ui';
//# sourceMappingURL=ToastContainer.d.ts.map