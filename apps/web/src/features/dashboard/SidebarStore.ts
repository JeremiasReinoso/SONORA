/**
 * Sidebar Store - Zustand
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { SidebarState, NavSection } from '@sonora/shared';

interface SidebarStore {
  state: SidebarState;
  collapsed: boolean;
  mobileVisible: boolean;
  activeSection: NavSection;

  // Actions
  setCollapsed: (collapsed: boolean) => void;
  toggleCollapsed: () => void;
  setMobileVisible: (visible: boolean) => void;
  toggleMobile: () => void;
  setActiveSection: (section: NavSection) => void;
  setState: (state: SidebarState) => void;
}

export const useSidebarStore = create<SidebarStore>()(
  persist(
    (set) => ({
      state: 'expanded',
      collapsed: false,
      mobileVisible: false,
      activeSection: 'home',

      setCollapsed: (collapsed) => set({ collapsed, state: collapsed ? 'collapsed' : 'expanded' }),
      toggleCollapsed: () => set((s) => ({ collapsed: !s.collapsed, state: s.collapsed ? 'expanded' : 'collapsed' })),
      setMobileVisible: (mobileVisible) => set({ mobileVisible, state: mobileVisible ? 'mobile-visible' : 'mobile-hidden' }),
      toggleMobile: () => set((s) => ({ mobileVisible: !s.mobileVisible, state: s.mobileVisible ? 'mobile-hidden' : 'mobile-visible' })),
      setActiveSection: (activeSection) => set({ activeSection }),
      setState: (state) => set({ state })
    }),
    {
      name: 'sonora-sidebar',
      partialize: (state) => ({ collapsed: state.collapsed, activeSection: state.activeSection })
    }
  )
);