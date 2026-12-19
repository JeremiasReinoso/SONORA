import { jsx as _jsx } from "react/jsx-runtime";
/**
 * Player Provider - Initializes audio engine and provides player context
 */
import React, { useEffect, createContext, useContext } from 'react';
import { usePlayerStore } from '@sonora/player';
const PlayerContext = createContext(null);
export function PlayerProvider({ children }) {
    const initialize = usePlayerStore.getState().initialize;
    const [initialized, setInitialized] = React.useState(false);
    useEffect(() => {
        let mounted = true;
        initialize().then(() => {
            if (mounted)
                setInitialized(true);
        });
        return () => { mounted = false; };
    }, [initialize]);
    return (_jsx(PlayerContext.Provider, { value: { initialized, initialize }, children: children }));
}
export function usePlayerContext() {
    const context = useContext(PlayerContext);
    if (!context) {
        throw new Error('usePlayerContext must be used within PlayerProvider');
    }
    return context;
}
//# sourceMappingURL=PlayerProvider.js.map