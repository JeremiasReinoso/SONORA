import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Albums Page
 */
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Grid, List, Filter } from 'lucide-react';
import { Button } from '@sonora/ui';
const MOCK_ALBUMS = Array.from({ length: 12 }, (_, i) => ({
    id: String(i + 1),
    title: `Álbum ${i + 1}`,
    artist: `Artista ${(i % 4) + 1}`,
    year: 2024 - (i % 2),
    genre: ['Indie', 'Electrónica', 'Rock', 'Pop'][i % 4],
    trackCount: 10 + i,
    duration: 2400 + i * 100,
    artwork: '/placeholder-album.jpg'
}));
function formatDuration(seconds) {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
}
function AlbumCard({ album }) {
    return (_jsxs(Link, { to: `/albums/${album.id}`, className: "media-card group", children: [_jsxs("div", { className: "relative", children: [_jsx("img", { src: album.artwork, alt: "", className: "media-card-image", loading: "lazy" }), _jsx("div", { className: "absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center", children: _jsx(Button, { variant: "primary", size: "lg", "aria-label": `Reproducir ${album.title}`, children: _jsx("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "currentColor", children: _jsx("polygon", { points: "5 3 19 12 5 21 5 3" }) }) }) })] }), _jsxs("div", { className: "media-card-content", children: [_jsx("h3", { className: "media-card-title", children: album.title }), _jsxs("p", { className: "media-card-subtitle", children: [album.artist, " \u00B7 ", album.year, " \u00B7 ", album.trackCount, " canciones"] })] })] }));
}
export function AlbumsPage() {
    const [viewMode, setViewMode] = useState('grid');
    const [sortBy, setSortBy] = useState('dateAdded');
    return (_jsxs("div", { className: "page", children: [_jsxs("header", { className: "page-header flex flex-col gap-4", children: [_jsxs("div", { children: [_jsx("h1", { className: "page-title", children: "\u00C1lbumes" }), _jsx("p", { className: "page-subtitle", children: "Tu colecci\u00F3n de \u00E1lbumes" })] }), _jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsx("label", { htmlFor: "sort-albums", className: "text-sm text-tertiary", children: "Ordenar:" }), _jsxs("select", { id: "sort-albums", value: sortBy, onChange: (e) => setSortBy(e.target.value), className: "form-input form-input-sm py-1.5 px-3 text-sm w-auto", children: [_jsx("option", { value: "dateAdded", children: "Recientes" }), _jsx("option", { value: "title", children: "T\u00EDtulo" }), _jsx("option", { value: "artist", children: "Artista" }), _jsx("option", { value: "year", children: "A\u00F1o" })] })] }), _jsxs("div", { className: "flex items-center gap-1 border border-neutral-300 dark:border-neutral-700 rounded", children: [_jsx("button", { type: "button", onClick: () => setViewMode('grid'), className: `px-3 py-1.5 rounded-l ${viewMode === 'grid' ? 'bg-primary-400 text-primary-950' : 'text-tertiary hover:text-primary'}`, "aria-label": "Cuadr\u00EDcula", children: _jsx(Grid, { size: 16 }) }), _jsx("button", { type: "button", onClick: () => setViewMode('list'), className: `px-3 py-1.5 rounded-r ${viewMode === 'list' ? 'bg-primary-400 text-primary-950' : 'text-tertiary hover:text-primary'}`, "aria-label": "Lista", children: _jsx(List, { size: 16 }) })] }), _jsx(Button, { variant: "ghost", "aria-label": "Filtros", children: _jsx(Filter, { size: 20 }) })] })] }), viewMode === 'grid' ? (_jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4", children: MOCK_ALBUMS.map(album => _jsx(AlbumCard, { album: album }, album.id)) })) : (_jsx("div", { className: "overflow-x-auto", children: _jsxs("table", { className: "w-full", role: "table", children: [_jsx("thead", { children: _jsxs("tr", { className: "border-b border-neutral-300 dark:border-neutral-700", children: [_jsx("th", { className: "text-left py-3 px-4 font-semibold text-secondary", children: "\u00C1LBUM" }), _jsx("th", { className: "text-left py-3 px-4 font-semibold text-secondary hidden md:table-cell", children: "ARTISTA" }), _jsx("th", { className: "text-left py-3 px-4 font-semibold text-secondary hidden lg:table-cell", children: "A\u00D1O" }), _jsx("th", { className: "text-left py-3 px-4 font-semibold text-secondary hidden xl:table-cell", children: "G\u00C9NERO" }), _jsx("th", { className: "text-right py-3 px-4 font-semibold text-secondary", children: "CANCIONES" }), _jsx("th", { className: "text-right py-3 px-4 font-semibold text-secondary", children: "DURACI\u00D3N" })] }) }), _jsx("tbody", { children: MOCK_ALBUMS.map(album => (_jsxs("tr", { className: "border-b border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900", children: [_jsx("td", { className: "py-3 px-4", children: _jsxs(Link, { to: `/albums/${album.id}`, className: "flex items-center gap-3", children: [_jsx("img", { src: album.artwork, alt: "", className: "w-12 h-12 rounded object-cover" }), _jsxs("div", { children: [_jsx("p", { className: "font-medium text-primary truncate max-w-xs", children: album.title }), _jsx("p", { className: "text-sm text-tertiary truncate max-w-xs", children: album.artist })] })] }) }), _jsx("td", { className: "py-3 px-4 hidden md:table-cell text-secondary", children: album.artist }), _jsx("td", { className: "py-3 px-4 hidden lg:table-cell text-tertiary", children: album.year }), _jsx("td", { className: "py-3 px-4 hidden xl:table-cell", children: _jsx("span", { className: "badge badge-secondary text-xs", children: album.genre }) }), _jsx("td", { className: "py-3 px-4 text-right text-tertiary", children: album.trackCount }), _jsx("td", { className: "py-3 px-4 text-right text-tertiary font-mono", children: formatDuration(album.duration) })] }, album.id))) })] }) }))] }));
}
//# sourceMappingURL=AlbumsPage.js.map