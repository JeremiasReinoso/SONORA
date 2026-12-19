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
} from 'lucide-react';
import { useSidebarStore } from './SidebarStore';
import type { NavSection } from '@sonora/shared';

const NAV_ITEMS: { section: NavSection; label: string; icon: React.ReactNode }[] = [
  { section: 'home', label: 'Inicio', icon: <Home size={20} strokeWidth={2.5} /> },
  { section: 'explore', label: 'Explorar', icon: <Compass size={20} strokeWidth={2.5} /> },
  { section: 'search', label: 'Buscar', icon: <Search size={20} strokeWidth={2.5} /> },
  { section: 'library', label: 'Mi biblioteca', icon: <Library size={20} strokeWidth={2.5} /> },
  { section: 'albums', label: 'Álbumes', icon: <Album size={20} strokeWidth={2.5} /> },
  { section: 'artists', label: 'Artistas', icon: <Users size={20} strokeWidth={2.5} /> },
  { section: 'favorites', label: 'Favoritos', icon: <Heart size={20} strokeWidth={2.5} /> },
  { section: 'playlists', label: 'Listas', icon: <ListMusic size={20} strokeWidth={2.5} /> },
  { section: 'settings', label: 'Ajustes', icon: <Settings size={20} strokeWidth={2.5} /> },
];

export function Sidebar() {
  const {
    collapsed,
    mobileVisible,
    activeSection,
    toggleCollapsed,
    setMobileVisible,
    setActiveSection,
  } = useSidebarStore();

  const location = useLocation();

  // Update active section based on route
  useEffect(() => {
    const path = location.pathname.slice(1);
    const section = (path || 'home') as NavSection;
    if (NAV_ITEMS.some((item) => item.section === section)) {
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
      >
        {/* Logo */}
        <div
          className={`flex items-center h-16 px-3 border-b-2 border-[color:var(--border-primary)] ${
            collapsed ? 'justify-center' : 'justify-between'
          }`}
        >
          <NavLink
            to="/home"
            className="flex items-center gap-2.5 min-w-0"
            aria-label="SONORA - Inicio"
          >
            <span
              className="flex items-center justify-center w-9 h-9 shrink-0 rounded-lg bg-[color:var(--accent-primary)] border-2 border-[color:var(--border-primary)] shadow-[2px_2px_0_0_var(--shadow-color)]"
              aria-hidden="true"
            >
              <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
                <rect x="4" y="4" width="24" height="24" rx="5" fill="none" stroke="#171717" strokeWidth="2.5" />
                <path d="M11 20v-8c0-1.4 1.1-2.5 2.5-2.5h5c1.4 0 2.5 1.1 2.5 2.5v8c0 1.4-1.1 2.5-2.5 2.5h-5c-1.4 0-2.5-1.1-2.5-2.5z" fill="#171717" />
                <circle cx="16" cy="16" r="2" fill="#D9FF43" />
              </svg>
            </span>
            {!collapsed && (
              <span className="brand-wordmark text-lg select-none">SONORA</span>
            )}
          </NavLink>

          {/* Collapse/Expand Button */}
          {!isMobile && !collapsed && (
            <button
              type="button"
              className="btn btn-ghost btn-sm btn-icon"
              onClick={toggleCollapsed}
              aria-label="Contraer barra lateral"
            >
              <ChevronLeft size={16} strokeWidth={3} />
            </button>
          )}
        </div>

        {/* Expand button when collapsed */}
        {!isMobile && collapsed && (
          <div className="flex justify-center pt-3">
            <button
              type="button"
              className="btn btn-ghost btn-sm btn-icon"
              onClick={toggleCollapsed}
              aria-label="Expandir barra lateral"
            >
              <ChevronRight size={16} strokeWidth={3} />
            </button>
          </div>
        )}

        {/* Navigation */}
        <nav
          className={`flex-1 overflow-y-auto py-4 ${collapsed ? 'px-2' : 'px-3'} space-y-1.5`}
          aria-label="Secciones principales"
        >
          {NAV_ITEMS.map(({ section, label, icon }) => (
            <NavLink
              key={section}
              to={`/${section}`}
              className={`nav-item ${activeSection === section ? 'active' : ''} ${
                collapsed ? 'justify-center px-0' : ''
              }`}
              aria-label={collapsed ? label : undefined}
              title={collapsed ? label : undefined}
              onClick={() => setActiveSection(section)}
            >
              <span className="nav-item-icon">{icon}</span>
              {!collapsed && <span className="truncate">{label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Bottom Section */}
        <div className="border-t-2 border-[color:var(--border-primary)] p-3 space-y-3">
          {/* Create Playlist Button */}
          <NavLink
            to="/playlists"
            className={`btn btn-primary w-full ${collapsed ? 'btn-icon mx-auto' : 'justify-start'}`}
            aria-label="Crear nueva lista de reproducción"
            title={collapsed ? 'Crear playlist' : undefined}
          >
            <Plus size={18} strokeWidth={3} />
            {!collapsed && <span>Crear playlist</span>}
          </NavLink>

          {/* Guest User */}
          <div
            className={`flex items-center gap-2.5 rounded-lg p-1.5 border-2 border-[color:var(--border-secondary)] bg-[color:var(--bg-tertiary)] ${
              collapsed ? 'justify-center' : ''
            }`}
          >
            <span
              className="flex items-center justify-center w-8 h-8 shrink-0 rounded-full border-2 border-[color:var(--border-primary)] bg-[color:var(--accent-primary)] text-[#171717]"
              aria-hidden="true"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </span>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-[color:var(--text-primary)] truncate leading-tight">
                  Invitado
                </p>
                <p className="text-xs text-[color:var(--text-tertiary)]">Modo local</p>
              </div>
            )}
          </div>

          {/* Mobile Close Button */}
          {isMobile && mobileVisible && (
            <button
              type="button"
              className="btn btn-secondary w-full"
              onClick={() => setMobileVisible(false)}
              aria-label="Cerrar menú"
            >
              <X size={18} strokeWidth={3} />
              <span>Cerrar</span>
            </button>
          )}
        </div>
      </aside>

      {/* Mobile Menu Button */}
      {isMobile && (
        <button
          type="button"
          className="btn btn-primary btn-icon fixed bottom-24 left-4 z-50 shadow-[4px_4px_0_0_var(--shadow-color)]"
          onClick={() => setMobileVisible(true)}
          aria-label="Abrir menú"
        >
          <Menu size={20} strokeWidth={3} />
        </button>
      )}
    </>
  );
}