/**
 * Empty State Component - Neo-Brutalism Design System
 */

import React, { type ReactNode } from 'react';
import type { CSSCustomProperty } from '@sonora/shared';
import { Button } from './Button';

export interface EmptyStateProps {
  /** Icon */
  icon?: ReactNode;
  /** Title */
  title: string;
  /** Message */
  message?: string;
  /** Action button */
  action?: {
    label: string;
    onClick: () => void;
    variant?: 'primary' | 'secondary';
  };
  /** Secondary action */
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };
  /** Custom CSS variables */
  styleVars?: Record<CSSCustomProperty, string>;
  /** Additional class name */
  className?: string;
}

export function EmptyState({
  icon,
  title,
  message,
  action,
  secondaryAction,
  styleVars,
  className = ''
}: EmptyStateProps) {
  const style: React.CSSProperties = styleVars ? { ...styleVars as React.CSSProperties } : {};

  return (
    <div className={`empty-state ${className}`} style={style} role="status">
      {icon && (
        <div className="empty-state-icon" aria-hidden="true">
          {icon}
        </div>
      )}
      <h3 className="empty-state-title">{title}</h3>
      {message && <p className="empty-state-message">{message}</p>}
      {(action || secondaryAction) && (
        <div className="flex flex-col sm:flex-row items-center gap-3 mt-6 w-full max-w-xs">
          {action && (
            <Button
              className="w-full sm:w-auto"
              variant={action.variant || 'primary'}
              onClick={action.onClick}
            >
              {action.label}
            </Button>
          )}
          {secondaryAction && (
            <Button
              className="w-full sm:w-auto"
              variant="ghost"
              onClick={secondaryAction.onClick}
            >
              {secondaryAction.label}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

/** Predefined empty states */
export const EmptyStates = {
  library: () => (
    <EmptyState
      icon={
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="M6 8h12" />
          <path d="M6 12h9" />
          <path d="M6 16h6" />
        </svg>
      }
      title="Tu biblioteca está vacía"
      message="Importa tu música local o explora artistas independientes para empezar a escuchar."
      action={{ label: 'Importar música', onClick: () => {} }}
    />
  ),

  playlist: () => (
    <EmptyState
      icon={
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 4h16v16H4z" />
          <line x1="6" y1="8" x2="18" y2="8" />
          <line x1="6" y1="12" x2="14" y2="12" />
          <line x1="6" y1="16" x2="10" y2="16" />
        </svg>
      }
      title="No hay listas de reproducción"
      message="Crea tu primera playlist para organizar tu música favorita."
      action={{ label: 'Crear playlist', onClick: () => {} }}
    />
  ),

  favorites: () => (
    <EmptyState
      icon={
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      }
      title="No tienes favoritos aún"
      message="Marca canciones, álbumes y artistas como favoritos para encontrarlos aquí."
    />
  ),

  search: (query: string) => (
    <EmptyState
      icon={
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      }
      title={`No se encontraron resultados para "${query}"`}
      message="Intenta con otros términos de búsqueda o explora las secciones disponibles."
    />
  ),

  offline: () => (
    <EmptyState
      icon={
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="1" y1="1" x2="23" y2="23" />
          <path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55" />
          <path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39" />
          <path d="M10.71 5.05A16 16 0 0 1 22.58 9" />
          <path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88" />
          <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
          <line x1="12" y1="20" x2="12.01" y2="20" />
        </svg>
      }
      title="Sin conexión"
      message="No hay conexión a internet. Tu música local sigue disponible."
    />
  )
};