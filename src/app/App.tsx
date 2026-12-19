/**
 * SONORA - Main App Component
 */

import React, { Suspense, lazy } from 'react';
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
// const SettingsPage = lazy(() => import('@/features/settings/SettingsPage').then(m => ({ default: m.SettingsPage }))); // Temporarily disabled

// Auth pages
const LoginPage = lazy(() => import('@/features/authentication/pages/LoginPage').then(m => ({ default: m.LoginPage })));
const RegisterPage = lazy(() => import('@/features/authentication/pages/RegisterPage').then(m => ({ default: m.RegisterPage })));
const RecoveryPage = lazy(() => import('@/features/authentication/pages/RecoveryPage').then(m => ({ default: m.RecoveryPage })));
const VerifyPage = lazy(() => import('@/features/authentication/pages/VerifyPage').then(m => ({ default: m.VerifyPage })));

function App() {
  return (
    <>
      <Sidebar />
      <MainLayout>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* Public routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/recovery" element={<RecoveryPage />} />
            <Route path="/verify" element={<VerifyPage />} />

            {/* Protected routes (require auth or guest mode) */}
            <Route path="/" element={<Navigate to="/home" replace />}>
              <Route index element={<Navigate to="/home" replace />} />
              <Route path="home" element={<HomePage />} />
              <Route path="explore" element={<ExplorePage />} />
              <Route path="search" element={<SearchPage />} />
              <Route path="library" element={<LibraryPage />} />
              <Route path="albums" element={<AlbumsPage />} />
              <Route path="artists" element={<ArtistsPage />} />
              <Route path="favorites" element={<FavoritesPage />} />
              <Route path="playlists" element={<PlaylistsPage />} />
              {/* <Route path="settings" element={<SettingsPage />} /> */}
            </Route>

            {/* Catch all */}
            <Route path="*" element={<Navigate to="/home" replace />} />
          </Routes>
        </Suspense>
      </MainLayout>
      <PlayerBar />
    </>
  );
}

export { App };