/**
 * Explore Page
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Grid, List, ChevronRight } from 'lucide-react';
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

function GenreChip({ genre, selected, onClick }: { genre: string; selected: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      className={`badge ${selected ? 'badge-primary' : 'badge-outline'} cursor-pointer transition-all`}
      onClick={onClick}
    >
      {genre}
    </button>
  );
}

function MediaCard({ item, type }: { item: any; type: 'playlist' | 'artist' }) {
  const isPlaylist = type === 'playlist';

  return (
    <Link to={`/${type}s/${item.id}`} className="media-card group">
      <div className="relative">
        <img src={item.artwork} alt="" className="media-card-image" loading="lazy" />
        <button className="btn btn-primary absolute bottom-2 right-2 opacity-0 translate-y-2 transition-all duration-fast group-hover:opacity-100 group-hover:translate-y-0" aria-label={isPlaylist ? `Reproducir ${item.name}` : `Reproducir ${item.name}`}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3" /></svg>
        </button>
        {isPlaylist && (
          <div className="absolute top-2 left-2">
            <span className="badge badge-primary badge-sm">{item.trackCount} canciones</span>
          </div>
        )}
      </div>
      <div className="media-card-content">
        <h3 className="media-card-title">{item.name}</h3>
        <p className="media-card-subtitle">
          {isPlaylist ? item.description : `${item.genre} · {item.monthlyListeners || item.followers} oyentes`}
        </p>
      </div>
    </Link>
  );
}

export function ExplorePage() {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedGenres, setSelectedGenres] = React.useState<string[]>([]);
  const [selectedMoods, setSelectedMoods] = React.useState<string[]>([]);
  const [viewMode, setViewMode] = React.useState<'grid' | 'list'>('grid');

  const toggleGenre = (genre: string) => {
    setSelectedGenres(prev => prev.includes(genre) ? prev.filter(g => g !== genre) : [...prev, genre]);
  };

  const toggleMood = (mood: string) => {
    setSelectedMoods(prev => prev.includes(mood) ? prev.filter(m => m !== mood) : [...prev, mood]);
  };

  return (
    <div className="page">
      <header className="page-header flex flex-col gap-4">
        <div>
          <h1 className="page-title">Explorar</h1>
          <p className="page-subtitle">Descubre artistas independientes y nueva música</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-tertiary" size={20} />
            <Input
              placeholder="Buscar artistas, álbumes, canciones..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              leftIcon={<Search size={20} />}
            />
          </div>
          <Button variant="ghost" aria-label="Filtros">
            <Filter size={20} />
          </Button>
          <Button variant="ghost" aria-label="Vista en cuadrícula" onClick={() => setViewMode('grid')}>
            <Grid size={20} />
          </Button>
          <Button variant="ghost" aria-label="Vista en lista" onClick={() => setViewMode('list')}>
            <List size={20} />
          </Button>
        </div>
      </header>

      {/* Filters */}
      {(selectedGenres.length > 0 || selectedMoods.length > 0) && (
        <div className="flex flex-wrap gap-2 mb-6">
          {selectedGenres.map(genre => (
            <span key={genre} className="badge badge-primary flex items-center gap-1">
              {genre}
              <button type="button" onClick={() => toggleGenre(genre)} aria-label={`Quitar filtro ${genre}`}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </span>
          ))}
          {selectedMoods.map(mood => (
            <span key={mood} className="badge badge-secondary flex items-center gap-1">
              {mood}
              <button type="button" onClick={() => toggleMood(mood)} aria-label={`Quitar filtro ${mood}`}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </span>
          ))}
        </div>
      )}

      {/* Genre Filter */}
      <section className="section">
        <div className="flex items-center justify-between mb-3">
          <h2 className="section-title">Géneros</h2>
          <Button variant="ghost" size="sm" onClick={() => setSelectedGenres([])} disabled={selectedGenres.length === 0}>
            Limpiar
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {GENRES.map(genre => (
            <GenreChip key={genre} genre={genre} selected={selectedGenres.includes(genre)} onClick={() => toggleGenre(genre)} />
          ))}
        </div>
      </section>

      {/* Mood Filter */}
      <section className="section">
        <div className="flex items-center justify-between mb-3">
          <h2 className="section-title">Estados de ánimo</h2>
          <Button variant="ghost" size="sm" onClick={() => setSelectedMoods([])} disabled={selectedMoods.length === 0}>
            Limpiar
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {MOODS.map(mood => (
            <GenreChip key={mood} genre={mood} selected={selectedMoods.includes(mood)} onClick={() => toggleMood(mood)} />
          ))}
        </div>
      </section>

      {/* Featured Playlists */}
      <section className="section">
        <h2 className="section-title mb-4">Listas destacadas</h2>
        <div className={`grid gap-4 ${viewMode === 'grid' ? 'grid-cols-2 md:grid-cols-4' : 'grid-cols-1'}`}>
          {FEATURED_PLAYLISTS.map(playlist => (
            <MediaCard key={playlist.id} item={playlist} type="playlist" />
          ))}
        </div>
      </section>

      {/* Trending Artists */}
      <section className="section">
        <h2 className="section-title mb-4">Artistas en tendencia</h2>
        <div className={`grid gap-4 ${viewMode === 'grid' ? 'grid-cols-2 md:grid-cols-4' : 'grid-cols-1'}`}>
          {TRENDING_ARTISTS.map(artist => (
            <MediaCard key={artist.id} item={artist} type="artist" />
          ))}
        </div>
      </section>

      {/* Demo Notice */}
      <section className="section">
        <div className="card card-flat p-6 border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-900">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900 flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-primary-800 dark:text-primary-200">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-primary mb-1">Modo exploración - Demo</h3>
              <p className="text-secondary text-sm">
                Esta página muestra contenido de demostración. En la versión completa, aquí aparecerán
                recomendaciones basadas en artistas independientes verificados y tu actividad de escucha local.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}