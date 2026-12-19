/**
 * Library Provider - Initializes library database
 */
import React from 'react';
import { createIndexedDBAdapter } from '@sonora/library';
interface LibraryContextValue {
    initialized: boolean;
    adapter: Awaited<ReturnType<typeof createIndexedDBAdapter>> | null;
}
export declare function LibraryProvider({ children }: {
    children: React.ReactNode;
}): React.JSX.Element;
export declare function useLibrary(): LibraryContextValue;
export {};
//# sourceMappingURL=LibraryProvider.d.ts.map