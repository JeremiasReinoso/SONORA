import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Library Page - Main Library View
 */
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Music, Album, Users, Heart, ListMusic, Plus, Grid, List, Search, MoreVertical } from 'lucide-react';
import { Button, Input, Tabs, Dropdown } from '@sonora/ui';
const TABS = [
    { id: 'tracks', label: 'Canciones', icon: _jsx(Music, { size: 18 }) },
    { id: 'albums', label: 'Álbumes', icon: _jsx(Album, { size: 18 }) },
    { id: 'artists', label: 'Artistas', icon: _jsx(Users, { size: 18 }) },
    { id: 'playlists', label: 'Listas', icon: _jsx(ListMusic, { size: 18 }) },
    { id: 'favorites', label: 'Favoritos', icon: _jsx(Heart, { size: 18 }) }
];
const SORT_OPTIONS = [
    { value: 'title', label: 'Título' },
    { value: 'artist', label: 'Artista' },
    { value: 'album', label: 'Álbum' },
    { value: 'dateAdded', label: 'Fecha añadida' },
    { value: 'duration', label: 'Duración' }
];
const MOCK_TRACKS = Array.from({ length: 12 }, (_, i) => ({
    id: String(i + 1),
    title: `Canción ${i + 1}`,
    artist: `Artista ${(i % 4) + 1}`,
    album: `Álbum ${(i % 3) + 1}`,
    duration: 180 + i * 10,
    artwork: '/placeholder-album.jpg'
}));
const MOCK_ALBUMS = Array.from({ length: 8 }, (_, i) => ({
    id: String(i + 1),
    title: `Álbum ${i + 1}`,
    artist: `Artista ${(i % 4) + 1}`,
    year: 2024,
    trackCount: 10 + i,
    artwork: '/placeholder-album.jpg'
}));
const MOCK_ARTISTS = Array.from({ length: 6 }, (_, i) => ({
    id: String(i + 1),
    name: `Artista ${i + 1}`,
    genre: ['Indie', 'Electrónica', 'Rock', 'Pop'][i % 4],
    followers: `${(i + 1) * 10}.${i}K`,
    artwork: '/placeholder-artist.jpg'
}));
function formatDuration(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}
function LibraryHeader() {
    return (_jsxs("header", { className: "page-header flex flex-col gap-4", children: [_jsxs("div", { children: [_jsx("h1", { className: "page-title", children: "Mi biblioteca" }), _jsx("p", { className: "page-subtitle", children: "Tu m\u00FAsica local y artistas guardados" })] }), _jsxs("div", { className: "flex flex-col sm:flex-row gap-3", children: [_jsxs("div", { className: "flex-1 relative max-sm:hidden", children: [_jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 text-tertiary", size: 20 }), _jsx(Input, { placeholder: "Filtrar biblioteca...", className: "pl-10", leftIcon: _jsx(Search, { size: 20 }) })] }), _jsx(Button, { variant: "secondary", leftIcon: _jsx(Plus, { size: 18 }), asChild: true, children: _jsx(Link, { to: "/library/import", children: "Importar m\u00FAsica" }) }), _jsx(Button, { variant: "ghost", "aria-label": "M\u00E1s opciones", children: _jsx(MoreVertical, { size: 20 }) })] })] }));
}
function TracksTab() {
    const [sortBy, setSortBy] = useState('dateAdded');
    const [sortDir, setSortDir] = useState('desc');
    const [viewMode, setViewMode] = useState('table');
    return (_jsxs("div", { children: [_jsxs("div", { className: "flex flex-wrap items-center gap-3 mb-4", children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsx("label", { htmlFor: "sort-tracks", className: "text-sm text-tertiary", children: "Ordenar por:" }), _jsx("select", { id: "sort-tracks", value: sortBy, onChange: (e) => setSortBy(e.target.value), className: "form-input form-input-sm py-1.5 px-3 text-sm w-auto", children: SORT_OPTIONS.map(opt => _jsx("option", { value: opt.value, children: opt.label }, opt.value)) }), _jsx("button", { type: "button", onClick: () => setSortDir(d => d === 'asc' ? 'desc' : 'asc'), className: "btn btn-ghost btn-sm p-1", "aria-label": sortDir === 'asc' ? 'Orden descendente' : 'Orden ascendente', children: sortDir === 'asc' ? (_jsx("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: _jsx("path", { d: "M18 15l-6-6-6 6" }) })) : (_jsx("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: _jsx("path", { d: "M6 9l6 6 6-6" }) })) })] }), _jsxs("div", { className: "flex items-center gap-1 border border-neutral-300 dark:border-neutral-700 rounded", children: [_jsx("button", { type: "button", onClick: () => setViewMode('table'), className: `px-3 py-1.5 rounded-l ${viewMode === 'table' ? 'bg-primary-400 text-primary-950' : 'text-tertiary hover:text-primary'}`, "aria-label": "Vista tabla", children: _jsx(List, { size: 16 }) }), _jsx("button", { type: "button", onClick: () => setViewMode('grid'), className: `px-3 py-1.5 rounded-r ${viewMode === 'grid' ? 'bg-primary-400 text-primary-950' : 'text-tertiary hover:text-primary'}`, "aria-label": "Vista cuadr\u00EDcula", children: _jsx(Grid, { size: 16 }) })] })] }), viewMode === 'table' ? (_jsx("div", { className: "overflow-x-auto", children: _jsxs("table", { className: "w-full", role: "table", children: [_jsx("thead", { children: _jsxs("tr", { className: "border-b border-neutral-300 dark:border-neutral-700", children: [_jsx("th", { className: "text-left py-2 px-3 font-semibold text-secondary", children: "#" }), _jsx("th", { className: "text-left py-2 px-3 font-semibold text-secondary", children: "T\u00CDTULO" }), _jsx("th", { className: "text-left py-2 px-3 font-semibold text-secondary hidden sm:table-cell", children: "ARTISTA" }), _jsx("th", { className: "text-left py-2 px-3 font-semibold text-secondary hidden md:table-cell", children: "\u00C1LBUM" }), _jsx("th", { className: "text-right py-2 px-3 font-semibold text-secondary", children: "DURACI\u00D3N" }), _jsx("th", { className: "text-right py-2 px-3 font-semibold text-secondary", children: "ACCIONES" })] }) }), _jsx("tbody", { children: MOCK_TRACKS.map((track, i) => (_jsxs("tr", { className: "border-b border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900", children: [_jsx("td", { className: "py-2 px-3 text-tertiary font-mono", children: i + 1 }), _jsx("td", { className: "py-2 px-3", children: _jsxs("div", { className: "flex items-center gap-3", children: [_jsx("img", { src: track.artwork, alt: "", className: "w-10 h-10 rounded object-cover" }), _jsxs("div", { children: [_jsx("p", { className: "font-medium text-primary truncate max-w-xs", children: track.title }), _jsx("p", { className: "text-sm text-tertiary truncate max-w-xs", children: track.artist })] })] }) }), _jsx("td", { className: "py-2 px-3 hidden sm:table-cell text-secondary truncate max-w-xs", children: track.artist }), _jsx("td", { className: "py-2 px-3 hidden md:table-cell text-tertiary truncate max-w-xs", children: track.album }), _jsx("td", { className: "py-2 px-3 text-right text-tertiary font-mono", children: formatDuration(track.duration) }), _jsx("td", { className: "py-2 px-3 text-right", children: _jsx(Dropdown, { trigger: _jsx("button", { className: "btn btn-ghost btn-sm p-1", "aria-label": "M\u00E1s opciones", children: _jsx(MoreVertical, { size: 16 }) }), items: [
                                                { id: 'play', label: 'Reproducir', icon: _jsx("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "currentColor", children: _jsx("polygon", { points: "5 3 19 12 5 21 5 3" }) }), onClick: () => { } },
                                                { id: 'queue', label: 'Añadir a la cola', icon: _jsx(ListMusic, { size: 14 }), onClick: () => { } },
                                                { id: 'playlist', label: 'Añadir a lista', icon: _jsx(Plus, { size: 14 }), onClick: () => { } },
                                                { id: 'favorite', label: 'Favorito', icon: _jsx(Heart, { size: 14 }), onClick: () => { } },
                                                { id: 'info', label: 'Información', icon: _jsxs("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [_jsx("circle", { cx: "12", cy: "12", r: "10" }), _jsx("line", { x1: "12", y1: "16", x2: "12", y2: "12" }), _jsx("line", { x1: "12", y1: "8", x2: "12.01", y2: "8" })] }), onClick: () => { } }
                                            ], align: "right" }) })] }, track.id))) })] }) })) : (_jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-3", children: MOCK_TRACKS.map(track => (_jsx(MediaCard, { item: track, type: "album" }, track.id))) }))] }));
}
function AlbumsTab() {
    return (_jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3", children: MOCK_ALBUMS.map(album => (_jsx(MediaCard, { item: album, type: "album" }, album.id))) }));
}
function ArtistsTab() {
    return (_jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3", children: MOCK_ARTISTS.map(artist => (_jsx(MediaCard, { item: artist, type: "artist" }, artist.id))) }));
}
function PlaylistsTab() {
    return (_jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-3", children: Array.from({ length: 4 }, (_, i) => (_jsx(MediaCard, { item: {
                id: String(i + 1),
                name: `Playlist ${i + 1}`,
                description: 'Mi lista personalizada',
                trackCount: 20 + i * 5,
                artwork: '/placeholder-playlist.jpg'
            }, type: "playlist" }, i))) }));
}
function FavoritesTab() {
    return (_jsxs("div", { className: "empty-state", children: [_jsx(Heart, { className: "empty-state-icon", size: 64 }), _jsx("h3", { className: "empty-state-title", children: "No hay favoritos a\u00FAn" }), _jsx("p", { className: "empty-state-message", children: "Marca canciones, \u00E1lbumes y artistas como favoritos para encontrarlos aqu\u00ED." }), _jsx(Button, { variant: "primary", leftIcon: _jsx(Music, { size: 18 }), asChild: true, children: _jsx(Link, { to: "/explore", children: "Explorar m\u00FAsica" }) })] }));
}
function MediaCard({ item, type }) {
    const isPlaylist = type === 'playlist';
    const isArtist = type === 'artist';
    return (_jsxs(Link, { to: `/${type}s/${item.id}`, className: "media-card group", children: [_jsxs("div", { className: "relative", children: [_jsx("img", { src: item.artwork, alt: "", className: "media-card-image", loading: "lazy" }), _jsx("button", { className: "btn btn-primary absolute bottom-2 right-2 opacity-0 translate-y-2 transition-all duration-fast group-hover:opacity-100 group-hover:translate-y-0", "aria-label": isPlaylist ? `Reproducir ${item.name}` : `Reproducir ${isArtist ? item.name : item.title}`, children: _jsx("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "currentColor", children: _jsx("polygon", { points: "5 3 19 12 5 21 5 3" }) }) }), isPlaylist && (_jsx("div", { className: "absolute top-2 left-2", children: _jsxs("span", { className: "badge badge-primary badge-sm", children: [item.trackCount, " canciones"] }) }))] }), _jsxs("div", { className: "media-card-content", children: [_jsx("h3", { className: "media-card-title", children: isArtist ? item.name : item.title || item.name }), _jsx("p", { className: "media-card-subtitle", children: isPlaylist ? item.description : isArtist ? `${item.genre} · {item.followers} oyentes` : `${item.artist} · {item.year}` })] })] }));
}
export function LibraryPage() {
    const [activeTab, setActiveTab] = useState('tracks');
    const tabs = TABS.map(tab => ({
        id: tab.id,
        label: tab.label,
        content: React.createElement(tab.id === 'tracks' ? TracksTab :
            tab.id === 'albums' ? AlbumsTab :
                tab.id === 'artists' ? ArtistsTab :
                    tab.id === 'playlists' ? PlaylistsTab :
                        FavoritesTab)
    }));
    return (_jsxs("div", { className: "page", children: [_jsx(LibraryHeader, {}), _jsx(Tabs, { items: tabs, defaultActive: activeTab, onChange: setActiveTab, variant: "line" })] }));
}
//# sourceMappingURL=LibraryPage.js.map