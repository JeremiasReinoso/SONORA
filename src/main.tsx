/**
 * SONORA - Main Entry Point
 * Music belongs to you
 */

import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { TooltipProvider } from '@radix-ui/react-tooltip';

import { App } from './app/App';
import { ThemeProvider } from './features/settings/ThemeProvider';
import { PlayerProvider } from './features/player/PlayerProvider';
import { LibraryProvider } from './features/library/LibraryProvider';
import { ToastProvider } from './components/ToastContainer';
import './styles/globals.css';

// Create query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
      refetchOnWindowFocus: false
    }
  }
});

// Initialize theme before rendering
import { initTheme } from '@sonora/themes';
initTheme();

const root = createRoot(document.getElementById('root')!);

root.render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <TooltipProvider>
          <ThemeProvider>
            <LibraryProvider>
              <PlayerProvider>
                <ToastProvider>
                  <App />
                </ToastProvider>
              </PlayerProvider>
            </LibraryProvider>
          </ThemeProvider>
        </TooltipProvider>
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>
);