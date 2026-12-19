import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
/**
 * Sidebar Component - Neo-Brutalism Navigation
 */
import { useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, Compass, Search, Library, Album, Users, Heart, ListMusic, Settings, Plus, ChevronLeft, ChevronRight, Menu, X, User, Music } from 'lucide-react';
import { useSidebarStore } from './SidebarStore';
import { NavItem } from '@sonora/ui';
const NAV_ITEMS = [
    { section: 'home', label: 'Inicio', icon: _jsx(Home, { size: 20 }) },
    { section: 'explore', label: 'Explorar', icon: _jsx(Compass, { size: 20 }) },
    { section: 'search', label: 'Buscar', icon: _jsx(Search, { size: 20 }) },
    { section: 'library', label: 'Mi biblioteca', icon: _jsx(Library, { size: 20 }) },
    { section: 'albums', label: 'Álbumes', icon: _jsx(Album, { size: 20 }) },
    { section: 'artists', label: 'Artistas', icon: _jsx(Users, { size: 20 }) },
    { section: 'favorites', label: 'Favoritos', icon: _jsx(Heart, { size: 20 }) },
    { section: 'playlists', label: 'Listas', icon: _jsx(ListMusic, { size: 20 }) },
    { section: 'settings', label: 'Ajustes', icon: _jsx(Settings, { size: 20 }) }
];
const USER_ITEMS = [
    { section: 'profile', label: 'Perfil', icon: _jsx(User, { size: 20 }) }
];
export function Sidebar() {
    const { collapsed, mobileVisible, activeSection, toggleCollapsed, setMobileVisible, setActiveSection } = useSidebarStore();
    const location = useLocation();
    // Update active section based on route
    useEffect(() => {
        const path = location.pathname.slice(1); // Remove leading /
        const section = (path || 'home');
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
        const handleKeyDown = (e) => {
            if (e.key === 'Escape' && mobileVisible) {
                setMobileVisible(false);
            }
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [mobileVisible, setMobileVisible]);
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 1024;
    return (_jsxs(_Fragment, { children: [isMobile && mobileVisible && (_jsx("div", { className: "sidebar-overlay visible", onClick: () => setMobileVisible(false), "aria-hidden": "true" })), _jsxs("aside", { className: `sidebar ${collapsed ? 'collapsed' : ''} ${mobileVisible ? 'mobile-visible' : ''}`, role: "navigation", "aria-label": "Navegaci\u00F3n principal", "data-collapsed": collapsed, children: [_jsxs("div", { className: "flex items-center justify-between h-16 px-4 border-b border-neutral-300 dark:border-neutral-700", children: [_jsxs(NavLink, { to: "/home", className: "flex items-center gap-2 font-bold text-xl text-primary", "aria-label": "SONORA - Inicio", children: [_jsxs("svg", { width: "32", height: "32", viewBox: "0 0 32 32", fill: "none", "aria-hidden": "true", children: [_jsx("rect", { width: "32", height: "32", rx: "4", fill: "currentColor" }), _jsx("path", { d: "M8 20V12c0-2.2 1.8-4 4-4h8c2.2 0 4 1.8 4 4v8c0 2.2-1.8 4-4 4H12c-2.2 0-4-1.8-4-4z", stroke: "#D9FF43", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" }), _jsx("path", { d: "M16 8v8", stroke: "#D9FF43", strokeWidth: "2", strokeLinecap: "round" }), _jsx("path", { d: "M12 16h8", stroke: "#D9FF43", strokeWidth: "2", strokeLinecap: "round" })] }), !collapsed && _jsx("span", { children: "SONORA" })] }), !isMobile && (_jsx("button", { type: "button", className: "btn btn-ghost btn-sm p-1", onClick: toggleCollapsed, "aria-label": collapsed ? 'Expandir barra lateral' : 'Contraer barra lateral', "aria-expanded": !collapsed, children: collapsed ? (_jsx(ChevronRight, { size: 18 })) : (_jsx(ChevronLeft, { size: 18 })) }))] }), _jsx("nav", { className: "flex-1 overflow-y-auto p-3 space-y-1", "aria-label": "Secciones principales", children: NAV_ITEMS.map(({ section, label, icon }) => (_jsx(NavItem, { section: section, icon: icon, label: label, active: activeSection === section, collapsed: collapsed, onClick: () => setActiveSection(section) }, section))) }), _jsxs("div", { className: "border-t border-neutral-300 dark:border-neutral-700 p-3 space-y-2", children: [_jsxs("button", { type: "button", className: "btn btn-primary w-full justify-start gap-3", "aria-label": "Crear nueva lista de reproducci\u00F3n", children: [_jsx(Plus, { size: 18 }), !collapsed && _jsx("span", { children: "Crear playlist" })] }), _jsxs("div", { className: "flex items-center gap-3 px-2 py-1", children: [_jsx("div", { className: "avatar avatar-md bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200", children: _jsx(Music, { size: 16 }) }), !collapsed && (_jsxs("div", { className: "flex-1 min-w-0", children: [_jsx("p", { className: "font-medium text-primary truncate", children: "Usuario Invitado" }), _jsx("p", { className: "text-xs text-tertiary", children: "Modo invitado" })] }))] })] }), isMobile && mobileVisible && (_jsxs("button", { type: "button", className: "btn btn-ghost btn-sm mx-3 mb-3", onClick: () => setMobileVisible(false), "aria-label": "Cerrar men\u00FA", children: [_jsx(X, { size: 18 }), _jsx("span", { children: "Cerrar" })] }))] }), isMobile && (_jsx("button", { type: "button", className: "btn btn-primary btn-sm fixed bottom-4 left-4 z-50 mobile-only", onClick: () => setMobileVisible(true), "aria-label": "Abrir men\u00FA", "aria-expanded": mobileVisible, children: _jsx(Menu, { size: 20 }) }))] }));
}
//# sourceMappingURL=Sidebar.js.map