import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Playlists Page
 */
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Heart, MoreVertical, Grid, List, Filter, Search, Edit, Trash2, Play, Share2 } from 'lucide-react';
import { Button, Input, Modal, Dropdown } from '@sonora/ui';
const MOCK_PLAYLISTS = Array.from({ length: 8 }, (_, i) => ({
    id: String(i + 1),
    name: `Mi Playlist ${i + 1}`,
    description: i % 2 === 0 ? 'Descripción de la playlist' : '',
    trackCount: 15 + i * 5,
    totalDuration: 3600 + i * 600,
    artwork: '/placeholder-playlist.jpg',
    isOwner: true,
    createdAt: Date.now() - i * 86400000,
    updatedAt: Date.now() - i * 86400000
}));
function formatDuration(seconds) {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
}
function formatDate(timestamp) {
    return new Date(timestamp).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
}
function PlaylistCard({ playlist }) {
    const dropdownItems = [
        { id: 'play', label: 'Reproducir', icon: _jsx(Play, { size: 14 }), onClick: () => { } },
        { id: 'edit', label: 'Editar', icon: _jsx(Edit, { size: 14 }), onClick: () => { } },
        { id: 'share', label: 'Compartir', icon: _jsx(Share2, { size: 14 }), onClick: () => { } },
        { id: 'favorite', label: 'Añadir a favoritos', icon: _jsx(Heart, { size: 14 }), onClick: () => { } },
        { id: 'delete', label: 'Eliminar', icon: _jsx(Trash2, { size: 14 }), onClick: () => { }, danger: true }
    ];
    return (_jsxs(Link, { to: `/playlists/${playlist.id}`, className: "media-card group relative", children: [_jsxs("div", { className: "relative", children: [_jsx("img", { src: playlist.artwork, alt: "", className: "media-card-image", loading: "lazy" }), _jsx("div", { className: "absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center", children: _jsx(Button, { variant: "primary", size: "lg", "aria-label": `Reproducir ${playlist.name}`, children: _jsx(Play, { size: 24 }) }) }), _jsx("div", { className: "absolute top-2 left-2", children: _jsxs("span", { className: "badge badge-primary badge-sm", children: [playlist.trackCount, " canciones"] }) }), _jsx("div", { className: "absolute top-2 right-2", children: _jsx(Dropdown, { trigger: _jsx(Button, { variant: "ghost", size: "sm", className: "bg-neutral-900/50", "aria-label": "M\u00E1s opciones", children: _jsx(MoreVertical, { size: 16 }) }), items: dropdownItems, align: "right" }) })] }), _jsxs("div", { className: "media-card-content", children: [_jsx("h3", { className: "media-card-title", children: playlist.name }), _jsx("p", { className: "media-card-subtitle", children: playlist.description || `${playlist.trackCount} canciones · ${formatDuration(playlist.totalDuration)}` })] })] }));
}
function CreatePlaylistModal({ open, onClose, onCreate }) {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const handleSubmit = (e) => {
        e.preventDefault();
        if (name.trim()) {
            onCreate(name.trim(), description.trim());
            setName('');
            setDescription('');
            onClose();
        }
    };
    return (_jsx(Modal, { open: open, onClose: onClose, title: "Crear nueva lista de reproducci\u00F3n", size: "sm", children: _jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [_jsxs("div", { children: [_jsx("label", { htmlFor: "playlist-name", className: "form-label", children: "Nombre *" }), _jsx(Input, { id: "playlist-name", value: name, onChange: (e) => setName(e.target.value), placeholder: "Nombre de la playlist", required: true, autoFocus: true })] }), _jsxs("div", { children: [_jsx("label", { htmlFor: "playlist-description", className: "form-label", children: "Descripci\u00F3n (opcional)" }), _jsx(Input, { id: "playlist-description", value: description, onChange: (e) => setDescription(e.target.value), placeholder: "Describe tu playlist", as: "textarea", rows: 3 })] }), _jsxs("div", { className: "modal-footer", children: [_jsx(Button, { type: "button", variant: "secondary", onClick: onClose, children: "Cancelar" }), _jsx(Button, { type: "submit", variant: "primary", disabled: !name.trim(), children: "Crear" })] })] }) }));
}
export function PlaylistsPage() {
    const [viewMode, setViewMode] = useState('grid');
    const [searchQuery, setSearchQuery] = useState('');
    const [createModalOpen, setCreateModalOpen] = useState(false);
    const handleCreate = (name, description) => {
        console.log('Create playlist:', name, description);
    };
    return (_jsxs("div", { className: "page", children: [_jsxs("header", { className: "page-header flex flex-col gap-4", children: [_jsxs("div", { children: [_jsx("h1", { className: "page-title", children: "Listas de reproducci\u00F3n" }), _jsx("p", { className: "page-subtitle", children: "Tus playlists y colaborativas" })] }), _jsxs("div", { className: "flex flex-col sm:flex-row gap-3", children: [_jsxs("div", { className: "flex-1 relative max-sm:hidden", children: [_jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 text-tertiary", size: 20 }), _jsx(Input, { placeholder: "Buscar playlists...", value: searchQuery, onChange: (e) => setSearchQuery(e.target.value), className: "pl-10", leftIcon: _jsx(Search, { size: 20 }) })] }), _jsxs("div", { className: "flex items-center gap-1 border border-neutral-300 dark:border-neutral-700 rounded", children: [_jsx("button", { type: "button", onClick: () => setViewMode('grid'), className: `px-3 py-1.5 rounded-l ${viewMode === 'grid' ? 'bg-primary-400 text-primary-950' : 'text-tertiary hover:text-primary'}`, "aria-label": "Cuadr\u00EDcula", children: _jsx(Grid, { size: 16 }) }), _jsx("button", { type: "button", onClick: () => setViewMode('list'), className: `px-3 py-1.5 rounded-r ${viewMode === 'list' ? 'bg-primary-400 text-primary-950' : 'text-tertiary hover:text-primary'}`, "aria-label": "Lista", children: _jsx(List, { size: 16 }) })] }), _jsx(Button, { variant: "ghost", "aria-label": "Filtros", children: _jsx(Filter, { size: 20 }) }), _jsx(Button, { variant: "primary", leftIcon: _jsx(Plus, { size: 18 }), onClick: () => setCreateModalOpen(true), children: "Crear playlist" })] })] }), viewMode === 'grid' ? (_jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4", children: MOCK_PLAYLISTS.map(playlist => _jsx(PlaylistCard, { playlist: playlist }, playlist.id)) })) : (_jsx("div", { className: "overflow-x-auto", children: _jsxs("table", { className: "w-full", role: "table", children: [_jsx("thead", { children: _jsxs("tr", { className: "border-b border-neutral-300 dark:border-neutral-700", children: [_jsx("th", { className: "text-left py-3 px-4 font-semibold text-secondary", children: "LISTA" }), _jsx("th", { className: "text-left py-3 px-4 font-semibold text-secondary hidden md:table-cell", children: "CANCIONES" }), _jsx("th", { className: "text-left py-3 px-4 font-semibold text-secondary hidden lg:table-cell", children: "DURACI\u00D3N" }), _jsx("th", { className: "text-left py-3 px-4 font-semibold text-secondary hidden xl:table-cell", children: "CREADA" }), _jsx("th", { className: "text-left py-3 px-4 font-semibold text-secondary hidden xl:table-cell", children: "ACTUALIZADA" }), _jsx("th", { className: "text-right py-3 px-4 font-semibold text-secondary", children: "ACCIONES" })] }) }), _jsx("tbody", { children: MOCK_PLAYLISTS.map(playlist => (_jsxs("tr", { className: "border-b border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900", children: [_jsx("td", { className: "py-3 px-4", children: _jsxs(Link, { to: `/playlists/${playlist.id}`, className: "flex items-center gap-3", children: [_jsx("img", { src: playlist.artwork, alt: "", className: "w-10 h-10 rounded object-cover" }), _jsxs("div", { children: [_jsx("p", { className: "font-medium text-primary truncate max-w-xs", children: playlist.name }), playlist.description && _jsx("p", { className: "text-sm text-tertiary truncate max-w-xs", children: playlist.description })] })] }) }), _jsx("td", { className: "py-3 px-4 hidden md:table-cell text-tertiary", children: playlist.trackCount }), _jsx("td", { className: "py-3 px-4 hidden lg:table-cell text-tertiary font-mono", children: formatDuration(playlist.totalDuration) }), _jsx("td", { className: "py-3 px-4 hidden xl:table-cell text-tertiary text-sm", children: formatDate(playlist.createdAt) }), _jsx("td", { className: "py-3 px-4 hidden xl:table-cell text-tertiary text-sm", children: formatDate(playlist.updatedAt) }), _jsx("td", { className: "py-3 px-4 text-right", children: _jsx(Dropdown, { trigger: _jsx(Button, { variant: "ghost", size: "sm", "aria-label": "M\u00E1s opciones", children: _jsx(MoreVertical, { size: 16 }) }), items: [
                                                { id: 'play', label: 'Reproducir', icon: _jsx(Play, { size: 14 }), onClick: () => { } },
                                                { id: 'edit', label: 'Editar', icon: _jsx(Edit, { size: 14 }), onClick: () => { } },
                                                { id: 'share', label: 'Compartir', icon: _jsx(Share2, { size: 14 }), onClick: () => { } },
                                                { id: 'favorite', label: 'Favorito', icon: _jsx(Heart, { size: 14 }), onClick: () => { } },
                                                { id: 'delete', label: 'Eliminar', icon: _jsx(Trash2, { size: 14 }), onClick: () => { }, danger: true }
                                            ], align: "right" }) })] }, playlist.id))) })] }) })), _jsx(CreatePlaylistModal, { open: createModalOpen, onClose: () => setCreateModalOpen(false), onCreate: handleCreate })] }));
}
//# sourceMappingURL=PlaylistsPage.js.map