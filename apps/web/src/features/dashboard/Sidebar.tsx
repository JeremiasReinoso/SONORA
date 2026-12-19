/**
 * Sidebar Component - Neo-Brutalism Navigation
 */

import React, { useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  Home,
  Compass,
  Search,
  Library,
  Album,
  Users,
  Heart,
  ListMusic,
  Settings,
  Plus,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  User,
  Music,
  Headphones
} from 'lucide-react';
import { useSidebarStore } from './SidebarStore';
import { NavItem } from '@sonora/ui';
import type { NavSection } from '@sonora/shared';

const NAV_ITEMS: { section: NavSection; label: string; icon: React.ReactNode }[] = [
  { section: 'home', label: 'Inicio', icon: <Home size={20} /> },
  { section: 'explore', label: 'Explorar', icon: <Compass size={20} /> },
  { section: 'search', label: 'Buscar', icon: <Search size={20} /> },
  { section: 'library', label: 'Mi biblioteca', icon: <Library size={20} /> },
  { section: 'albums', label: 'Álbumes', icon: <Album size={20} /> },
  { section: 'artists', label: 'Artistas', icon: <Users size={20} /> },
  { section: 'favorites', label: 'Favoritos', icon: <Heart size={20} /> },
  { section: 'playlists', label: 'Listas', icon: <ListMusic size={20} /> },
  { section: 'settings', label: 'Ajustes', icon: <Settings size={20} /> }
];

const USER_ITEMS: { section: string; label: string; icon: React.ReactNode }[] = [
  { section: 'profile', label: 'Perfil', icon: <User size={20} /> }
];

export function Sidebar() {
  const {
    collapsed,
    mobileVisible,
    activeSection,
    toggleCollapsed,
    setMobileVisible,
    setActiveSection
  } = useSidebarStore();

  const location = useLocation();

  // Update active section based on route
  useEffect(() => {
    const path = location.pathname.slice(1); // Remove leading /
    const section = (path || 'home') as NavSection;
    if (NAV_ITEMS.some(item => item.section === section)) {
      setActiveSection(section);
    }
  }, [location.pathname, setActiveSection]);

  // Close mobile sidebar on route change
  useEffect(() => {
    if (mobileVisible) {
      setMobileVisible(false);
    }
  }, [location.pathname, mobileVisible, setMobileVisible]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileVisible) {
        setMobileVisible(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileVisible, setMobileVisible]);

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 1024;

  return (
    <>
      {/* Mobile Overlay */}
      {isMobile && mobileVisible && (
        <div
          className="sidebar-overlay visible"
          onClick={() => setMobileVisible(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`sidebar ${collapsed ? 'collapsed' : ''} ${mobileVisible ? 'mobile-visible' : ''}`}
        role="navigation"
        aria-label="Navegación principal"
        data-collapsed={collapsed}
      >
        {/* Logo */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-neutral-300 dark:border-neutral-700">
          <NavLink
            to="/home"
            className="flex items-center gap-2 font-bold text-xl text-primary"
            aria-label="SONORA - Inicio"
          >
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <rect width="32" height="32" rx="4" fill="currentColor" />
              <path d="M8 20V12c0-2.2 1.8-4 4-4h8c2.2 0 4 1.8 4 4v8c0 2.2-1.8 4-4 4H12c-2.2 0-4-1.8-4-4z" stroke="#D9FF43" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <path d="M16 8v8" stroke="#D9FF43" strokeWidth="2" strokeLinecap="round" />
              <path d="M12 16h8" stroke="#D9FF43" strokeWidth="2" strokeLinecap="round" />
            </svg>
            {!collapsed && <span>SONORA</span>}
          </NavLink>

          {/* Collapse/Expand Button */}
          {!isMobile && (
            <button
              type="button"
              className="btn btn-ghost btn-sm p-1"
              onClick={toggleCollapsed}
              aria-label={collapsed ? 'Expandir barra lateral' : 'Contraer barra lateral'}
              aria-expanded={!collapsed}
            >
              {collapsed ? (
                <ChevronRight size={18} />
              ) : (
                <ChevronLeft size={18} />
              )}
            </button>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-1" aria-label="Secciones principales">
          {NAV_ITEMS.map(({ section, label, icon }) => (
            <NavItem
              key={section}
              section={section}
              icon={icon}
              label={label}
              active={activeSection === section}
              collapsed={collapsed}
              onClick={() => setActiveSection(section)}
            />
          ))}
        </nav>

        {/* User Section */}
        <div className="border-t border-neutral-300 dark:border-neutral-700 p-3 space-y-2">
          {/* Create Playlist Button */}
          <button
            type="button"
            className="btn btn-primary w-full justify-start gap-3"
            aria-label="Crear nueva lista de reproducción"
          >
            <Plus size={18} />
            {!collapsed && <span>Crear playlist</span>}
          </button>

          {/* User Menu */}
          <div className="flex items-center gap-3 px-2 py-1">
            <div className="avatar avatar-md bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200">
              <Music size={16} />
            </div>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="font-medium text-primary truncate">Usuario Invitado</p>
                <p className="text-xs text-tertiary">Modo invitado</p>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Close Button */}
        {isMobile && mobileVisible && (
          <button
            type="button"
            className="btn btn-ghost btn-sm mx-3 mb-3"
            onClick={() => setMobileVisible(false)}
            aria-label="Cerrar menú"
          >
            <X size={18} />
            <span>Cerrar</span>
          </button>
        )}
      </aside>

      {/* Mobile Menu Button */}
      {isMobile && (
        <button
          type="button"
          className="btn btn-primary btn-sm fixed bottom-4 left-4 z-50 mobile-only"
          onClick={() => setMobileVisible(true)}
          aria-label="Abrir menú"
          aria-expanded={mobileVisible}
        >
          <Menu size={20} />
        </button>
      )}
    </>
  );
}