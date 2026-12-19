import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
/**
 * SONORA - Main App Component
 */
import { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Sidebar } from '@/features/dashboard/Sidebar';
import { PlayerBar } from '@/features/player/PlayerBar';
import { MainLayout } from '@/layouts/MainLayout';
import { PageLoader } from '@/components/PageLoader';
// Lazy load pages
const HomePage = lazy(() => import('@/features/dashboard/pages/HomePage').then(m => ({ default: m.HomePage })));
const ExplorePage = lazy(() => import('@/features/dashboard/pages/ExplorePage').then(m => ({ default: m.ExplorePage })));
const SearchPage = lazy(() => import('@/features/dashboard/pages/SearchPage').then(m => ({ default: m.SearchPage })));
const LibraryPage = lazy(() => import('@/features/library/LibraryPage').then(m => ({ default: m.LibraryPage })));
const AlbumsPage = lazy(() => import('@/features/albums/AlbumsPage').then(m => ({ default: m.AlbumsPage })));
const ArtistsPage = lazy(() => import('@/features/artists/ArtistsPage').then(m => ({ default: m.ArtistsPage })));
const FavoritesPage = lazy(() => import('@/features/favorites/FavoritesPage').then(m => ({ default: m.FavoritesPage })));
const PlaylistsPage = lazy(() => import('@/features/playlists/PlaylistsPage').then(m => ({ default: m.PlaylistsPage })));
const SettingsPage = lazy(() => import('@/features/settings/SettingsPage').then(m => ({ default: m.SettingsPage })));
// Auth pages
const LoginPage = lazy(() => import('@/features/authentication/pages/LoginPage').then(m => ({ default: m.LoginPage })));
const RegisterPage = lazy(() => import('@/features/authentication/pages/RegisterPage').then(m => ({ default: m.RegisterPage })));
const RecoveryPage = lazy(() => import('@/features/authentication/pages/RecoveryPage').then(m => ({ default: m.RecoveryPage })));
const VerifyPage = lazy(() => import('@/features/authentication/pages/VerifyPage').then(m => ({ default: m.VerifyPage })));
function App() {
    return (_jsxs(_Fragment, { children: [_jsx(Sidebar, {}), _jsx(MainLayout, { children: _jsx(Suspense, { fallback: _jsx(PageLoader, {}), children: _jsxs(Routes, { children: [_jsx(Route, { path: "/login", element: _jsx(LoginPage, {}) }), _jsx(Route, { path: "/register", element: _jsx(RegisterPage, {}) }), _jsx(Route, { path: "/recovery", element: _jsx(RecoveryPage, {}) }), _jsx(Route, { path: "/verify", element: _jsx(VerifyPage, {}) }), _jsxs(Route, { path: "/", element: _jsx(Navigate, { to: "/home", replace: true }), children: [_jsx(Route, { index: true, element: _jsx(Navigate, { to: "/home", replace: true }) }), _jsx(Route, { path: "home", element: _jsx(HomePage, {}) }), _jsx(Route, { path: "explore", element: _jsx(ExplorePage, {}) }), _jsx(Route, { path: "search", element: _jsx(SearchPage, {}) }), _jsx(Route, { path: "library", element: _jsx(LibraryPage, {}) }), _jsx(Route, { path: "albums", element: _jsx(AlbumsPage, {}) }), _jsx(Route, { path: "artists", element: _jsx(ArtistsPage, {}) }), _jsx(Route, { path: "favorites", element: _jsx(FavoritesPage, {}) }), _jsx(Route, { path: "playlists", element: _jsx(PlaylistsPage, {}) }), _jsx(Route, { path: "settings", element: _jsx(SettingsPage, {}) })] }), _jsx(Route, { path: "*", element: _jsx(Navigate, { to: "/home", replace: true }) })] }) }) }), _jsx(PlayerBar, {})] }));
}
export { App };
//# sourceMappingURL=App.js.map