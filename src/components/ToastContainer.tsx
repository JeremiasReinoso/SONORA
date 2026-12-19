/**
 * Toast Container - Global toast notifications
 */

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { ToastProvider as ToastProviderImpl, useToastActions, Toast } from '@sonora/ui';

interface ToastContextValue {
  toasts: Toast[];
  addToast: (toast: Omit<Toast, 'id'>) => string;
  removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  return <ToastProviderImpl>{children}</ToastProviderImpl>;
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