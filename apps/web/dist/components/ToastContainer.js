import { jsx as _jsx } from "react/jsx-runtime";
/**
 * Toast Container - Global toast notifications
 */
import { createContext, useContext } from 'react';
import { ToastProvider as ToastProviderImpl } from '@sonora/ui';
const ToastContext = createContext(null);
export function ToastProvider({ children }) {
    return _jsx(ToastProviderImpl, { children: children });
}
export function useToastContext() {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error('useToastContext must be used within ToastProvider');
    }
    return context;
}
// Re-export the hook from UI
export { useToastActions } from '@sonora/ui';
//# sourceMappingURL=ToastContainer.js.map