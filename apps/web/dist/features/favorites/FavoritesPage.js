import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Favorites Page
 */
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Music, Album, Users, ListMusic } from 'lucide-react';
import { Button, Tabs } from '@sonora/ui';
const TABS = [
    { id: 'tracks', label: 'Canciones', icon: _jsx(Music, { size: 18 }) },
    { id: 'albums', label: 'Álbumes', icon: _jsx(Album, { size: 18 }) },
    { id: 'artists', label: 'Artistas', icon: _jsx(Users, { size: 18 }) },
    { id: 'playlists', label: 'Listas', icon: _jsx(ListMusic, { size: 18 }) }
];
const MOCK_FAVORITES = {
    tracks: Array.from({ length: 8 }, (_, i) => ({
        id: String(i + 1),
        title: `Canción favorita ${i + 1}`,
        artist: `Artista ${(i % 3) + 1}`,
        album: `Álbum ${(i % 2) + 1}`,
        duration: 180 + i * 15,
        artwork: '/placeholder-album.jpg',
        addedAt: Date.now() - i * 86400000
    })),
    albums: Array.from({ length: 6 }, (_, i) => ({
        id: String(i + 1),
        title: `Álbum favorito ${i + 1}`,
        artist: `Artista ${(i % 3) + 1}`,
        year: 2024,
        trackCount: 10 + i,
        artwork: '/placeholder-album.jpg',
        addedAt: Date.now() - i * 86400000
    })),
    artists: Array.from({ length: 4 }, (_, i) => ({
        id: String(i + 1),
        name: `Artista favorito ${i + 1}`,
        genre: ['Indie', 'Electrónica', 'Rock', 'Pop'][i % 4],
        followers: `${(i + 1) * 15}.${i}K`,
        artwork: '/placeholder-artist.jpg',
        addedAt: Date.now() - i * 86400000
    })),
    playlists: Array.from({ length: 3 }, (_, i) => ({
        id: String(i + 1),
        name: `Playlist favorita ${i + 1}`,
        description: 'Mi lista favorita',
        trackCount: 20 + i * 10,
        artwork: '/placeholder-playlist.jpg',
        addedAt: Date.now() - i * 86400000
    }))
};
function formatDate(timestamp) {
    return new Date(timestamp).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
}
function TracksTab() {
    return (_jsx("div", { className: "overflow-x-auto", children: _jsxs("table", { className: "w-full", role: "table", children: [_jsx("thead", { children: _jsxs("tr", { className: "border-b border-neutral-300 dark:border-neutral-700", children: [_jsx("th", { className: "text-left py-2 px-3 font-semibold text-secondary", children: "T\u00CDTULO" }), _jsx("th", { className: "text-left py-2 px-3 font-semibold text-secondary hidden sm:table-cell", children: "ARTISTA" }), _jsx("th", { className: "text-left py-2 px-3 font-semibold text-secondary hidden md:table-cell", children: "\u00C1LBUM" }), _jsx("th", { className: "text-right py-2 px-3 font-semibold text-secondary", children: "A\u00D1ADIDO" }), _jsx("th", { className: "text-right py-2 px-3 font-semibold text-secondary", children: "DURACI\u00D3N" }), _jsx("th", { className: "text-right py-2 px-3 font-semibold text-secondary", children: "ACCIONES" })] }) }), _jsx("tbody", { children: MOCK_FAVORITES.tracks.map((track, i) => (_jsxs("tr", { className: "border-b border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900", children: [_jsx("td", { className: "py-2 px-3", children: _jsxs(Link, { to: `/tracks/${track.id}`, className: "flex items-center gap-3", children: [_jsx("img", { src: track.artwork, alt: "", className: "w-10 h-10 rounded object-cover" }), _jsxs("div", { children: [_jsx("p", { className: "font-medium text-primary truncate max-w-xs", children: track.title }), _jsx("p", { className: "text-sm text-tertiary truncate max-w-xs", children: track.artist })] })] }) }), _jsx("td", { className: "py-2 px-3 hidden sm:table-cell text-secondary", children: track.artist }), _jsx("td", { className: "py-2 px-3 hidden md:table-cell text-tertiary", children: track.album }), _jsx("td", { className: "py-2 px-3 text-right text-tertiary text-sm", children: formatDate(track.addedAt) }), _jsxs("td", { className: "py-2 px-3 text-right text-tertiary font-mono", children: [Math.floor(track.duration / 60), ":", String(track.duration % 60).padStart(2, '0')] }), _jsx("td", { className: "py-2 px-3 text-right", children: _jsx(Button, { variant: "ghost", size: "sm", "aria-label": "Quitar de favoritos", children: _jsx(Heart, { size: 16, className: "text-error" }) }) })] }, track.id))) })] }) }));
}
function AlbumsTab() {
    return (_jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3", children: MOCK_FAVORITES.albums.map(album => (_jsxs(Link, { to: `/albums/${album.id}`, className: "media-card group relative", children: [_jsx("img", { src: album.artwork, alt: "", className: "media-card-image", loading: "lazy" }), _jsx("div", { className: "absolute top-2 right-2", children: _jsx(Button, { variant: "ghost", size: "sm", "aria-label": "Quitar de favoritos", children: _jsx(Heart, { size: 16, className: "text-error" }) }) }), _jsxs("div", { className: "media-card-content", children: [_jsx("h3", { className: "media-card-title", children: album.title }), _jsxs("p", { className: "media-card-subtitle", children: [album.artist, " \u00B7 ", album.year, " \u00B7 ", album.trackCount, " canciones"] })] })] }, album.id))) }));
}
function ArtistsTab() {
    return (_jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3", children: MOCK_FAVORITES.artists.map(artist => (_jsxs(Link, { to: `/artists/${artist.id}`, className: "media-card group text-center relative", children: [_jsxs("div", { className: "relative aspect-square overflow-hidden rounded-full mx-auto mb-3", style: { width: '140px', height: '140px' }, children: [_jsx("img", { src: artist.artwork, alt: "", className: "w-full h-full object-cover", loading: "lazy" }), _jsx("div", { className: "absolute top-2 right-2", children: _jsx(Button, { variant: "ghost", size: "sm", "aria-label": "Quitar de favoritos", children: _jsx(Heart, { size: 16, className: "text-error" }) }) })] }), _jsxs("div", { className: "media-card-content text-center", children: [_jsx("h3", { className: "media-card-title", children: artist.name }), _jsxs("p", { className: "media-card-subtitle", children: [artist.genre, " \u00B7 ", artist.followers, " oyentes"] })] })] }, artist.id))) }));
}
function PlaylistsTab() {
    return (_jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 gap-3", children: MOCK_FAVORITES.playlists.map(playlist => (_jsxs(Link, { to: `/playlists/${playlist.id}`, className: "media-card group relative", children: [_jsxs("div", { className: "relative", children: [_jsx("img", { src: playlist.artwork, alt: "", className: "media-card-image", loading: "lazy" }), _jsx("div", { className: "absolute top-2 right-2", children: _jsx(Button, { variant: "ghost", size: "sm", "aria-label": "Quitar de favoritos", children: _jsx(Heart, { size: 16, className: "text-error" }) }) }), _jsx("div", { className: "absolute top-2 left-2", children: _jsxs("span", { className: "badge badge-primary badge-sm", children: [playlist.trackCount, " canciones"] }) })] }), _jsxs("div", { className: "media-card-content", children: [_jsx("h3", { className: "media-card-title", children: playlist.name }), _jsx("p", { className: "media-card-subtitle", children: playlist.description })] })] }, playlist.id))) }));
}
function EmptyFavorites() {
    return (_jsxs("div", { className: "empty-state", children: [_jsx(Heart, { className: "empty-state-icon", size: 64 }), _jsx("h3", { className: "empty-state-title", children: "No tienes favoritos a\u00FAn" }), _jsx("p", { className: "empty-state-message", children: "Marca canciones, \u00E1lbumes, artistas y listas de reproducci\u00F3n como favoritos para acceder r\u00E1pidamente a ellos desde aqu\u00ED." }), _jsx(Button, { variant: "primary", leftIcon: _jsx(Music, { size: 18 }), asChild: true, children: _jsx(Link, { to: "/explore", children: "Explorar m\u00FAsica" }) })] }));
}
export function FavoritesPage() {
    const [activeTab, setActiveTab] = useState('tracks');
    const tabs = TABS.map(tab => ({
        id: tab.id,
        label: tab.label,
        content: React.createElement(tab.id === 'tracks' ? TracksTab :
            tab.id === 'albums' ? AlbumsTab :
                tab.id === 'artists' ? ArtistsTab :
                    PlaylistsTab)
    }));
    return (_jsxs("div", { className: "page", children: [_jsxs("header", { className: "page-header", children: [_jsx("h1", { className: "page-title", children: "Favoritos" }), _jsx("p", { className: "page-subtitle", children: "Tu m\u00FAsica favorita en un solo lugar" })] }), Object.values(MOCK_FAVORITES).every(arr => arr.length === 0) ? (_jsx(EmptyFavorites, {})) : (_jsx(Tabs, { items: tabs, defaultActive: activeTab, onChange: setActiveTab, variant: "line" }))] }));
}
//# sourceMappingURL=FavoritesPage.js.map