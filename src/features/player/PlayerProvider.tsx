/**
 * Player Provider - Initializes audio engine and provides player context
 */

import React, { useEffect, createContext, useContext } from 'react';
import { usePlayerStore } from '@sonora/player';

interface PlayerContextValue {
  initialized: boolean;
  initialize: () => Promise<void>;
}

const PlayerContext = createContext<PlayerContextValue | null>(null);

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const initialize = usePlayerStore.getState().initialize;
  const [initialized, setInitialized] = React.useState(false);

  useEffect(() => {
    let mounted = true;
    initialize().then(() => {
      if (mounted) setInitialized(true);
    });
    return () => { mounted = false; };
  }, [initialize]);

  return (
    <PlayerContext.Provider value={{ initialized, initialize }}>
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayerContext() {
  const context = useContext(PlayerContext);
  if (!context) {
    throw new Error('usePlayerContext must be used within PlayerProvider');
  }
  return context;
}