/**
 * Player Provider - Initializes audio engine and provides player context
 */
import React from 'react';
interface PlayerContextValue {
    initialized: boolean;
    initialize: () => Promise<void>;
}
export declare function PlayerProvider({ children }: {
    children: React.ReactNode;
}): React.JSX.Element;
export declare function usePlayerContext(): PlayerContextValue;
export {};
//# sourceMappingURL=PlayerProvider.d.ts.map