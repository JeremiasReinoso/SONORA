import { jsx as _jsx } from "react/jsx-runtime";
import { useSidebarStore } from '@/features/dashboard/SidebarStore';
export function MainLayout({ children }) {
    const { collapsed, mobileVisible } = useSidebarStore();
    return (_jsx("main", { className: `main-content ${collapsed ? 'sidebar-collapsed' : ''} ${mobileVisible ? 'sidebar-mobile-visible' : ''}`, role: "main", children: children }));
}
//# sourceMappingURL=MainLayout.js.map