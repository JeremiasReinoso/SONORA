/**
 * Sidebar Store - Zustand
 */
import type { SidebarState, NavSection } from '@sonora/shared';
interface SidebarStore {
    state: SidebarState;
    collapsed: boolean;
    mobileVisible: boolean;
    activeSection: NavSection;
    setCollapsed: (collapsed: boolean) => void;
    toggleCollapsed: () => void;
    setMobileVisible: (visible: boolean) => void;
    toggleMobile: () => void;
    setActiveSection: (section: NavSection) => void;
    setState: (state: SidebarState) => void;
}
export declare const useSidebarStore: import("zustand").UseBoundStore<Omit<import("zustand").StoreApi<SidebarStore>, "persist"> & {
    persist: {
        setOptions: (options: Partial<import("zustand/middleware").PersistOptions<SidebarStore, {
            collapsed: boolean;
            activeSection: NavSection;
        }>>) => void;
        clearStorage: () => void;
        rehydrate: () => Promise<void> | void;
        hasHydrated: () => boolean;
        onHydrate: (fn: (state: SidebarStore) => void) => () => void;
        onFinishHydration: (fn: (state: SidebarStore) => void) => () => void;
        getOptions: () => Partial<import("zustand/middleware").PersistOptions<SidebarStore, {
            collapsed: boolean;
            activeSection: NavSection;
        }>>;
    };
}>;
export {};
//# sourceMappingURL=SidebarStore.d.ts.map