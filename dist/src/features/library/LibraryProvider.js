import { jsx as _jsx } from "react/jsx-runtime";
/**
 * Library Provider - Initializes library database
 */
import React, { useEffect, createContext, useContext } from 'react';
import { createIndexedDBAdapter } from '@sonora/library';
const LibraryContext = createContext(null);
export function LibraryProvider({ children }) {
    const [initialized, setInitialized] = React.useState(false);
    const [adapter, setAdapter] = React.useState(null);
    useEffect(() => {
        let mounted = true;
        createIndexedDBAdapter().then((adapter) => {
            if (mounted) {
                setAdapter(adapter);
                setInitialized(true);
            }
        }).catch((error) => {
            console.error('Failed to initialize library:', error);
            if (mounted)
                setInitialized(true);
        });
        return () => { mounted = false; };
    }, []);
    return (_jsx(LibraryContext.Provider, { value: { initialized, adapter }, children: children }));
}
export function useLibrary() {
    const context = useContext(LibraryContext);
    if (!context) {
        throw new Error('useLibrary must be used within LibraryProvider');
    }
    return context;
}
//# sourceMappingURL=LibraryProvider.js.map