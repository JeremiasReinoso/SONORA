import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Explore Page
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Grid, List } from 'lucide-react';
import { Button, Input } from '@sonora/ui';
const GENRES = [
    'Electrónica', 'Indie', 'Rock', 'Pop', 'Hip Hop', 'Jazz', 'Clásica', 'Ambient',
    'Folk', 'Metal', 'Reggae', 'Country', 'R&B', 'Funk', 'Soul', 'Experimental'
];
const MOODS = [
    'Relajado', 'Enérgico', 'Melancólico', 'Feliz', 'Concentración', 'Fiesta',
    'Noche', 'Mañana', 'Entrenamiento', 'Estudio', 'Viaje', 'Romántico'
];
const FEATURED_PLAYLISTS = [
    { id: '1', name: 'Descubrimiento Semanal', description: 'Nueva música personalizada', trackCount: 30, artwork: '/placeholder-playlist.jpg' },
    { id: '2', name: 'Radar Indie', description: 'Lo mejor del indie actual', trackCount: 50, artwork: '/placeholder-playlist.jpg' },
    { id: '3', name: 'Electrónica Underground', description: 'Sonidos del underground', trackCount: 40, artwork: '/placeholder-playlist.jpg' },
    { id: '4', name: 'Sesiones Acústicas', description: 'Versiones íntimas', trackCount: 25, artwork: '/placeholder-playlist.jpg' }
];
const TRENDING_ARTISTS = [
    { id: '1', name: 'Aurora Echo', genre: 'Dream Pop', monthlyListeners: '45.2K', artwork: '/placeholder-artist.jpg' },
    { id: '2', name: 'Neon Drift', genre: 'Synthwave', monthlyListeners: '38.7K', artwork: '/placeholder-artist.jpg' },
    { id: '3', name: 'Mountain Sage', genre: 'Indie Folk', monthlyListeners: '52.1K', artwork: '/placeholder-artist.jpg' },
    { id: '4', name: 'Digital Shaman', genre: 'Experimental', monthlyListeners: '29.4K', artwork: '/placeholder-artist.jpg' }
];
function GenreChip({ genre, selected, onClick }) {
    return (_jsx("button", { type: "button", className: `badge ${selected ? 'badge-primary' : 'badge-outline'} cursor-pointer transition-all`, onClick: onClick, children: genre }));
}
function MediaCard({ item, type }) {
    const isPlaylist = type === 'playlist';
    return (_jsxs(Link, { to: `/${type}s/${item.id}`, className: "media-card group", children: [_jsxs("div", { className: "relative", children: [_jsx("img", { src: item.artwork, alt: "", className: "media-card-image", loading: "lazy" }), _jsx("button", { className: "btn btn-primary absolute bottom-2 right-2 opacity-0 translate-y-2 transition-all duration-fast group-hover:opacity-100 group-hover:translate-y-0", "aria-label": isPlaylist ? `Reproducir ${item.name}` : `Reproducir ${item.name}`, children: _jsx("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "currentColor", children: _jsx("polygon", { points: "5 3 19 12 5 21 5 3" }) }) }), isPlaylist && (_jsx("div", { className: "absolute top-2 left-2", children: _jsxs("span", { className: "badge badge-primary badge-sm", children: [item.trackCount, " canciones"] }) }))] }), _jsxs("div", { className: "media-card-content", children: [_jsx("h3", { className: "media-card-title", children: item.name }), _jsx("p", { className: "media-card-subtitle", children: isPlaylist ? item.description : `${item.genre} · {item.monthlyListeners || item.followers} oyentes` })] })] }));
}
export function ExplorePage() {
    const [searchQuery, setSearchQuery] = React.useState('');
    const [selectedGenres, setSelectedGenres] = React.useState([]);
    const [selectedMoods, setSelectedMoods] = React.useState([]);
    const [viewMode, setViewMode] = React.useState('grid');
    const toggleGenre = (genre) => {
        setSelectedGenres(prev => prev.includes(genre) ? prev.filter(g => g !== genre) : [...prev, genre]);
    };
    const toggleMood = (mood) => {
        setSelectedMoods(prev => prev.includes(mood) ? prev.filter(m => m !== mood) : [...prev, mood]);
    };
    return (_jsxs("div", { className: "page", children: [_jsxs("header", { className: "page-header flex flex-col gap-4", children: [_jsxs("div", { children: [_jsx("h1", { className: "page-title", children: "Explorar" }), _jsx("p", { className: "page-subtitle", children: "Descubre artistas independientes y nueva m\u00FAsica" })] }), _jsxs("div", { className: "flex flex-col sm:flex-row gap-3", children: [_jsxs("div", { className: "flex-1 relative", children: [_jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 text-tertiary", size: 20 }), _jsx(Input, { placeholder: "Buscar artistas, \u00E1lbumes, canciones...", value: searchQuery, onChange: (e) => setSearchQuery(e.target.value), className: "pl-10", leftIcon: _jsx(Search, { size: 20 }) })] }), _jsx(Button, { variant: "ghost", "aria-label": "Filtros", children: _jsx(Filter, { size: 20 }) }), _jsx(Button, { variant: "ghost", "aria-label": "Vista en cuadr\u00EDcula", onClick: () => setViewMode('grid'), children: _jsx(Grid, { size: 20 }) }), _jsx(Button, { variant: "ghost", "aria-label": "Vista en lista", onClick: () => setViewMode('list'), children: _jsx(List, { size: 20 }) })] })] }), (selectedGenres.length > 0 || selectedMoods.length > 0) && (_jsxs("div", { className: "flex flex-wrap gap-2 mb-6", children: [selectedGenres.map(genre => (_jsxs("span", { className: "badge badge-primary flex items-center gap-1", children: [genre, _jsx("button", { type: "button", onClick: () => toggleGenre(genre), "aria-label": `Quitar filtro ${genre}`, children: _jsxs("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [_jsx("line", { x1: "18", y1: "6", x2: "6", y2: "18" }), _jsx("line", { x1: "6", y1: "6", x2: "18", y2: "18" })] }) })] }, genre))), selectedMoods.map(mood => (_jsxs("span", { className: "badge badge-secondary flex items-center gap-1", children: [mood, _jsx("button", { type: "button", onClick: () => toggleMood(mood), "aria-label": `Quitar filtro ${mood}`, children: _jsxs("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [_jsx("line", { x1: "18", y1: "6", x2: "6", y2: "18" }), _jsx("line", { x1: "6", y1: "6", x2: "18", y2: "18" })] }) })] }, mood)))] })), _jsxs("section", { className: "section", children: [_jsxs("div", { className: "flex items-center justify-between mb-3", children: [_jsx("h2", { className: "section-title", children: "G\u00E9neros" }), _jsx(Button, { variant: "ghost", size: "sm", onClick: () => setSelectedGenres([]), disabled: selectedGenres.length === 0, children: "Limpiar" })] }), _jsx("div", { className: "flex flex-wrap gap-2", children: GENRES.map(genre => (_jsx(GenreChip, { genre: genre, selected: selectedGenres.includes(genre), onClick: () => toggleGenre(genre) }, genre))) })] }), _jsxs("section", { className: "section", children: [_jsxs("div", { className: "flex items-center justify-between mb-3", children: [_jsx("h2", { className: "section-title", children: "Estados de \u00E1nimo" }), _jsx(Button, { variant: "ghost", size: "sm", onClick: () => setSelectedMoods([]), disabled: selectedMoods.length === 0, children: "Limpiar" })] }), _jsx("div", { className: "flex flex-wrap gap-2", children: MOODS.map(mood => (_jsx(GenreChip, { genre: mood, selected: selectedMoods.includes(mood), onClick: () => toggleMood(mood) }, mood))) })] }), _jsxs("section", { className: "section", children: [_jsx("h2", { className: "section-title mb-4", children: "Listas destacadas" }), _jsx("div", { className: `grid gap-4 ${viewMode === 'grid' ? 'grid-cols-2 md:grid-cols-4' : 'grid-cols-1'}`, children: FEATURED_PLAYLISTS.map(playlist => (_jsx(MediaCard, { item: playlist, type: "playlist" }, playlist.id))) })] }), _jsxs("section", { className: "section", children: [_jsx("h2", { className: "section-title mb-4", children: "Artistas en tendencia" }), _jsx("div", { className: `grid gap-4 ${viewMode === 'grid' ? 'grid-cols-2 md:grid-cols-4' : 'grid-cols-1'}`, children: TRENDING_ARTISTS.map(artist => (_jsx(MediaCard, { item: artist, type: "artist" }, artist.id))) })] }), _jsx("section", { className: "section", children: _jsx("div", { className: "card card-flat p-6 border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-900", children: _jsxs("div", { className: "flex items-start gap-4", children: [_jsx("div", { className: "flex-shrink-0 w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900 flex items-center justify-center", children: _jsxs("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", className: "text-primary-800 dark:text-primary-200", children: [_jsx("circle", { cx: "11", cy: "11", r: "8" }), _jsx("line", { x1: "21", y1: "21", x2: "16.65", y2: "16.65" })] }) }), _jsxs("div", { children: [_jsx("h3", { className: "font-semibold text-primary mb-1", children: "Modo exploraci\u00F3n - Demo" }), _jsx("p", { className: "text-secondary text-sm", children: "Esta p\u00E1gina muestra contenido de demostraci\u00F3n. En la versi\u00F3n completa, aqu\u00ED aparecer\u00E1n recomendaciones basadas en artistas independientes verificados y tu actividad de escucha local." })] })] }) }) })] }));
}
//# sourceMappingURL=ExplorePage.js.map