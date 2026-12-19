/**
 * Library Provider - Initializes library database
 */

import React, { useEffect, createContext, useContext } from 'react';
import { createIndexedDBAdapter } from '@sonora/library';

interface LibraryContextValue {
  initialized: boolean;
  adapter: Awaited<ReturnType<typeof createIndexedDBAdapter>> | null;
}

const LibraryContext = createContext<LibraryContextValue | null>(null);

export function LibraryProvider({ children }: { children: React.ReactNode }) {
  const [initialized, setInitialized] = React.useState(false);
  const [adapter, setAdapter] = React.useState<LibraryContextValue['adapter']>(null);

  useEffect(() => {
    let mounted = true;
    createIndexedDBAdapter().then((adapter) => {
      if (mounted) {
        setAdapter(adapter);
        setInitialized(true);
      }
    }).catch((error) => {
      console.error('Failed to initialize library:', error);
      if (mounted) setInitialized(true);
    });
    return () => { mounted = false; };
  }, []);

  return (
    <LibraryContext.Provider value={{ initialized, adapter }}>
      {children}
    </LibraryContext.Provider>
  );
}

export function useLibrary() {
  const context = useContext(LibraryContext);
  if (!context) {
    throw new Error('useLibrary must be used within LibraryProvider');
  }
  return context;
}