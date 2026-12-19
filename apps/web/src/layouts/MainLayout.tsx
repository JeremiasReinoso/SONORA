/**
 * Main Layout Component
 */

import React from 'react';
import { useSidebarStore } from '@/features/dashboard/SidebarStore';

interface MainLayoutProps {
  children: React.ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const { collapsed, mobileVisible } = useSidebarStore();

  return (
    <main
      className={`main-content ${collapsed ? 'sidebar-collapsed' : ''} ${mobileVisible ? 'sidebar-mobile-visible' : ''}`}
      role="main"
    >
      {children}
    </main>
  );
}