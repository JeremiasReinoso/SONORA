import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Search Page
 */
import { useState } from 'react';
import { Search, X, Music, Clock } from 'lucide-react';
import { Input, Button, Tabs } from '@sonora/ui';
import { useDebounce } from '@/hooks/useDebounce';
const MOCK_RESULTS = {
    tracks: [
        { id: '1', title: 'Midnight Dreams', artist: 'Luna Wave', album: 'Nocturnal', duration: 180, artwork: '/placeholder-album.jpg' },
        { id: '2', title: 'Neon Streets', artist: 'Synth Rider', album: 'Electric Pulse', duration: 210, artwork: '/placeholder-album.jpg' },
        { id: '3', title: 'Ocean Breeze', artist: 'Coastal Vibes', album: 'Summer Memories', duration: 195, artwork: '/placeholder-album.jpg' }
    ],
    albums: [
        { id: '1', title: 'Nocturnal', artist: 'Luna Wave', year: 2024, trackCount: 12, artwork: '/placeholder-album.jpg' },
        { id: '2', title: 'Electric Pulse', artist: 'Synth Rider', year: 2024, trackCount: 10, artwork: '/placeholder-album.jpg' }
    ],
    artists: [
        { id: '1', name: 'Luna Wave', genre: 'Dream Pop', followers: '12.5K', artwork: '/placeholder-artist.jpg' },
        { id: '2', name: 'Synth Rider', genre: 'Synthwave', followers: '8.2K', artwork: '/placeholder-artist.jpg' }
    ],
    playlists: [
        { id: '1', name: 'Chill Vibes', description: 'Relajación total', trackCount: 50, artwork: '/placeholder-playlist.jpg' },
        { id: '2', name: 'Workout Energy', description: 'Para entrenar', trackCount: 35, artwork: '/placeholder-playlist.jpg' }
    ]
};
function formatDuration(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}
function SearchResults({ query, activeTab }) {
    if (!query.trim()) {
        return (_jsxs("div", { className: "empty-state", children: [_jsx(Search, { className: "empty-state-icon", size: 64 }), _jsx("h3", { className: "empty-state-title", children: "Busca tu m\u00FAsica" }), _jsx("p", { className: "empty-state-message", children: "Escribe en la barra de b\u00FAsqueda para encontrar canciones, \u00E1lbumes, artistas y listas de reproducci\u00F3n." })] }));
    }
    const tabs = [
        { id: 'all', label: 'Todo', content: _jsx(AllResults, { query: query }) },
        { id: 'tracks', label: `Canciones (${MOCK_RESULTS.tracks.length})`, content: _jsx(TracksResults, { tracks: MOCK_RESULTS.tracks }) },
        { id: 'albums', label: `Álbumes (${MOCK_RESULTS.albums.length})`, content: _jsx(AlbumsResults, { albums: MOCK_RESULTS.albums }) },
        { id: 'artists', label: `Artistas (${MOCK_RESULTS.artists.length})`, content: _jsx(ArtistsResults, { artists: MOCK_RESULTS.artists }) },
        { id: 'playlists', label: `Listas (${MOCK_RESULTS.playlists.length})`, content: _jsx(PlaylistsResults, { playlists: MOCK_RESULTS.playlists }) }
    ];
    return _jsx(Tabs, { items: tabs, defaultActive: activeTab });
}
function AllResults({ query }) {
    return (_jsxs("div", { className: "space-y-8", children: [_jsx(TracksResults, { tracks: MOCK_RESULTS.tracks.slice(0, 3), title: "Canciones" }), _jsx(AlbumsResults, { albums: MOCK_RESULTS.albums.slice(0, 2), title: "\u00C1lbumes" }), _jsx(ArtistsResults, { artists: MOCK_RESULTS.artists.slice(0, 2), title: "Artistas" }), _jsx(PlaylistsResults, { playlists: MOCK_RESULTS.playlists.slice(0, 2), title: "Listas de reproducci\u00F3n" })] }));
}
function TracksResults({ tracks, title }) {
    if (tracks.length === 0)
        return null;
    return (_jsxs("section", { children: [title && _jsx("h3", { className: "section-title mb-3", children: title }), _jsx("div", { className: "overflow-x-auto", children: _jsxs("table", { className: "w-full", role: "table", children: [_jsx("thead", { children: _jsxs("tr", { className: "border-b border-neutral-300 dark:border-neutral-700", children: [_jsx("th", { className: "text-left py-2 px-3 font-semibold text-secondary", children: "T\u00CDTULO" }), _jsx("th", { className: "text-left py-2 px-3 font-semibold text-secondary hidden sm:table-cell", children: "ARTISTA" }), _jsx("th", { className: "text-left py-2 px-3 font-semibold text-secondary hidden md:table-cell", children: "\u00C1LBUM" }), _jsx("th", { className: "text-right py-2 px-3 font-semibold text-secondary", children: "DURACI\u00D3N" }), _jsx("th", { className: "text-right py-2 px-3 font-semibold text-secondary", children: "ACCIONES" })] }) }), _jsx("tbody", { children: tracks.map((track, i) => (_jsxs("tr", { className: "border-b border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900", children: [_jsx("td", { className: "py-2 px-3", children: _jsxs("div", { className: "flex items-center gap-3", children: [_jsx("img", { src: track.artwork, alt: "", className: "w-10 h-10 rounded object-cover" }), _jsxs("div", { children: [_jsx("p", { className: "font-medium text-primary truncate max-w-xs", children: track.title }), _jsx("p", { className: "text-sm text-tertiary truncate max-w-xs", children: track.artist })] })] }) }), _jsx("td", { className: "py-2 px-3 hidden sm:table-cell text-secondary truncate max-w-xs", children: track.artist }), _jsx("td", { className: "py-2 px-3 hidden md:table-cell text-tertiary truncate max-w-xs", children: track.album }), _jsx("td", { className: "py-2 px-3 text-right text-tertiary font-mono", children: formatDuration(track.duration) }), _jsx("td", { className: "py-2 px-3 text-right", children: _jsx(Button, { variant: "ghost", size: "sm", "aria-label": `Reproducir ${track.title}`, children: _jsx("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "currentColor", children: _jsx("polygon", { points: "5 3 19 12 5 21 5 3" }) }) }) })] }, track.id))) })] }) })] }));
}
function AlbumsResults({ albums, title }) {
    if (albums.length === 0)
        return null;
    return (_jsxs("section", { children: [title && _jsx("h3", { className: "section-title mb-3", children: title }), _jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-3", children: albums.map(album => (_jsxs(Link, { to: `/albums/${album.id}`, className: "media-card group", children: [_jsx("img", { src: album.artwork, alt: "", className: "media-card-image", loading: "lazy" }), _jsxs("div", { className: "media-card-content", children: [_jsx("h4", { className: "media-card-title", children: album.title }), _jsxs("p", { className: "media-card-subtitle", children: [album.artist, " \u00B7 ", album.year, " \u00B7 ", album.trackCount, " canciones"] })] })] }, album.id))) })] }));
}
function ArtistsResults({ artists, title }) {
    if (artists.length === 0)
        return null;
    return (_jsxs("section", { children: [title && _jsx("h3", { className: "section-title mb-3", children: title }), _jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-3", children: artists.map(artist => (_jsxs(Link, { to: `/artists/${artist.id}`, className: "media-card group", children: [_jsx("div", { className: "relative aspect-square overflow-hidden rounded-full", children: _jsx("img", { src: artist.artwork, alt: "", className: "w-full h-full object-cover", loading: "lazy" }) }), _jsxs("div", { className: "media-card-content text-center", children: [_jsx("h4", { className: "media-card-title", children: artist.name }), _jsxs("p", { className: "media-card-subtitle", children: [artist.genre, " \u00B7 ", artist.followers, " seguidores"] })] })] }, artist.id))) })] }));
}
function PlaylistsResults({ playlists, title }) {
    if (playlists.length === 0)
        return null;
    return (_jsxs("section", { children: [title && _jsx("h3", { className: "section-title mb-3", children: title }), _jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-3", children: playlists.map(playlist => (_jsxs(Link, { to: `/playlists/${playlist.id}`, className: "media-card group", children: [_jsxs("div", { className: "relative", children: [_jsx("img", { src: playlist.artwork, alt: "", className: "media-card-image", loading: "lazy" }), _jsx("div", { className: "absolute top-2 left-2", children: _jsxs("span", { className: "badge badge-primary badge-sm", children: [playlist.trackCount, " canciones"] }) })] }), _jsxs("div", { className: "media-card-content", children: [_jsx("h4", { className: "media-card-title", children: playlist.name }), _jsx("p", { className: "media-card-subtitle", children: playlist.description })] })] }, playlist.id))) })] }));
}
// Need to import Link
import { Link } from 'react-router-dom';
export function SearchPage() {
    const [query, setQuery] = useState('');
    const [activeTab, setActiveTab] = useState('all');
    const [recentSearches, setRecentSearches] = useState([]);
    const debouncedQuery = useDebounce(query, 300);
    const handleSearch = (searchQuery) => {
        setQuery(searchQuery);
        if (searchQuery.trim() && !recentSearches.includes(searchQuery)) {
            setRecentSearches(prev => [searchQuery, ...prev.slice(0, 4)]);
        }
    };
    const clearQuery = () => {
        setQuery('');
        setActiveTab('all');
    };
    return (_jsxs("div", { className: "page", children: [_jsxs("header", { className: "page-header", children: [_jsx("h1", { className: "page-title", children: "Buscar" }), _jsx("p", { className: "page-subtitle", children: "Encuentra canciones, \u00E1lbumes, artistas y listas de reproducci\u00F3n" })] }), _jsxs("div", { className: "mb-8", children: [_jsxs("div", { className: "relative max-w-3xl", children: [_jsx(Search, { className: "absolute left-4 top-1/2 -translate-y-1/2 text-tertiary", size: 22 }), _jsx(Input, { placeholder: "Buscar en tu biblioteca y artistas independientes...", value: query, onChange: (e) => handleSearch(e.target.value), className: "pl-12 pr-12 text-lg h-14", leftIcon: _jsx(Search, { size: 22 }) }), query && (_jsx("button", { type: "button", className: "absolute right-4 top-1/2 -translate-y-1/2 text-tertiary hover:text-primary", onClick: clearQuery, "aria-label": "Limpiar b\u00FAsqueda", children: _jsx(X, { size: 22 }) }))] }), recentSearches.length > 0 && !query && (_jsxs("div", { className: "mt-4", children: [_jsx("p", { className: "text-sm text-tertiary mb-2", children: "B\u00FAsquedas recientes" }), _jsx("div", { className: "flex flex-wrap gap-2", children: recentSearches.slice(0, 5).map((search, i) => (_jsx(Button, { variant: "ghost", size: "sm", onClick: () => handleSearch(search), leftIcon: _jsx(Clock, { size: 14 }), children: search }, i))) })] }))] }), _jsx(Tabs, { items: [
                    { id: 'all', label: 'Todo', content: _jsx(AllResults, { query: debouncedQuery }) },
                    { id: 'tracks', label: 'Canciones', content: _jsx(TracksResults, { tracks: MOCK_RESULTS.tracks }) },
                    { id: 'albums', label: 'Álbumes', content: _jsx(AlbumsResults, { albums: MOCK_RESULTS.albums }) },
                    { id: 'artists', label: 'Artistas', content: _jsx(ArtistsResults, { artists: MOCK_RESULTS.artists }) },
                    { id: 'playlists', label: 'Listas', content: _jsx(PlaylistsResults, { playlists: MOCK_RESULTS.playlists }) }
                ], defaultActive: activeTab, onChange: setActiveTab, variant: "line" }), _jsx("section", { className: "section", children: _jsx("div", { className: "card card-flat p-6 border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-900", children: _jsxs("div", { className: "flex items-start gap-4", children: [_jsx("div", { className: "flex-shrink-0 w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900 flex items-center justify-center", children: _jsx(Music, { size: 20, className: "text-primary-800 dark:text-primary-200" }) }), _jsxs("div", { children: [_jsx("h3", { className: "font-semibold text-primary mb-1", children: "B\u00FAsqueda - Demo" }), _jsx("p", { className: "text-secondary text-sm", children: "Los resultados mostrados son ficticios. La b\u00FAsqueda real consultar\u00E1 tu biblioteca local y el cat\u00E1logo de artistas independientes cuando se implemente el backend." })] })] }) }) })] }));
}
//# sourceMappingURL=SearchPage.js.map