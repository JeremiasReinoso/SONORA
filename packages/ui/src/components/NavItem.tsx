/**
 * Navigation Item Component - Neo-Brutalism Design System
 */

import React, { forwardRef, type ReactNode } from 'react';
import type { CSSCustomProperty, NavSection } from '@sonora/shared';

export interface NavItemProps {
  /** Section identifier */
  section: NavSection;
  /** Icon */
  icon: ReactNode;
  /** Label */
  label: string;
  /** Active state */
  active?: boolean;
  /** Badge count */
  badge?: number;
  /** Click handler */
  onClick?: () => void;
  /** Collapsed state (sidebar collapsed) */
  collapsed?: boolean;
  /** Custom CSS variables */
  styleVars?: Record<CSSCustomProperty, string>;
}

export const NavItem = forwardRef<HTMLButtonElement, NavItemProps>(
  (
    {
      section,
      icon,
      label,
      active = false,
      badge,
      onClick,
      collapsed = false,
      styleVars,
      ...props
    },
    ref
  ) => {
    const style: React.CSSProperties = styleVars ? { ...styleVars as React.CSSProperties } : {};

    return (
      <button
        ref={ref}
        type="button"
        className={`nav-item ${active ? 'active' : ''} ${collapsed ? 'justify-center px-3' : ''}`}
        onClick={onClick}
        aria-current={active ? 'page' : undefined}
        aria-label={collapsed ? label : undefined}
        {...props}
      >
        <span className="nav-item-icon flex-shrink-0" aria-hidden="true">
          {icon}
        </span>
        {!collapsed && (
          <>
            <span className="flex-1 truncate">{label}</span>
            {badge !== undefined && badge > 0 && (
              <span className="badge badge-primary badge-sm ml-auto">{badge > 99 ? '99+' : badge}</span>
            )}
          </>
        )}
      </button>
    );
  }
);

NavItem.displayName = 'NavItem';