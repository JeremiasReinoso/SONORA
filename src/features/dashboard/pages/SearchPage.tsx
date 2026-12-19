/**
 * Search Page
 */

import React, { useState, useEffect, useCallback } from 'react';
import { Search, X, Filter, Music, Album, Users, ListMusic, Heart, Clock, Loader2 } from 'lucide-react';
import { Input, Button, Tabs, TabItem } from '@sonora/ui';
import { useDebounce } from '@/hooks/useDebounce';

type SearchTab = 'all' | 'tracks' | 'albums' | 'artists' | 'playlists';

const MOCK_RESULTS = {
  tracks: [
    { id: '1', title: 'Midnight Dreams', artist: 'Luna Wave', album: 'Nocturnal', duration: 180, artwork: '/placeholder-album.svg' },
    { id: '2', title: 'Neon Streets', artist: 'Synth Rider', album: 'Electric Pulse', duration: 210, artwork: '/placeholder-album.svg' },
    { id: '3', title: 'Ocean Breeze', artist: 'Coastal Vibes', album: 'Summer Memories', duration: 195, artwork: '/placeholder-album.svg' }
  ],
  albums: [
    { id: '1', title: 'Nocturnal', artist: 'Luna Wave', year: 2024, trackCount: 12, artwork: '/placeholder-album.svg' },
    { id: '2', title: 'Electric Pulse', artist: 'Synth Rider', year: 2024, trackCount: 10, artwork: '/placeholder-album.svg' }
  ],
  artists: [
    { id: '1', name: 'Luna Wave', genre: 'Dream Pop', followers: '12.5K', artwork: '/placeholder-artist.svg' },
    { id: '2', name: 'Synth Rider', genre: 'Synthwave', followers: '8.2K', artwork: '/placeholder-artist.svg' }
  ],
  playlists: [
    { id: '1', name: 'Chill Vibes', description: 'Relajación total', trackCount: 50, artwork: '/placeholder-playlist.svg' },
    { id: '2', name: 'Workout Energy', description: 'Para entrenar', trackCount: 35, artwork: '/placeholder-playlist.svg' }
  ]
};

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function SearchResults({ query, activeTab }: { query: string; activeTab: SearchTab }) {
  if (!query.trim()) {
    return (
      <div className="empty-state">
        <Search className="empty-state-icon" size={64} />
        <h3 className="empty-state-title">Busca tu música</h3>
        <p className="empty-state-message">Escribe en la barra de búsqueda para encontrar canciones, álbumes, artistas y listas de reproducción.</p>
      </div>
    );
  }

  const tabs: TabItem[] = [
    { id: 'all', label: 'Todo', content: <AllResults query={query} /> },
    { id: 'tracks', label: `Canciones (${MOCK_RESULTS.tracks.length})`, content: <TracksResults tracks={MOCK_RESULTS.tracks} /> },
    { id: 'albums', label: `Álbumes (${MOCK_RESULTS.albums.length})`, content: <AlbumsResults albums={MOCK_RESULTS.albums} /> },
    { id: 'artists', label: `Artistas (${MOCK_RESULTS.artists.length})`, content: <ArtistsResults artists={MOCK_RESULTS.artists} /> },
    { id: 'playlists', label: `Listas (${MOCK_RESULTS.playlists.length})`, content: <PlaylistsResults playlists={MOCK_RESULTS.playlists} /> }
  ];

  return <Tabs items={tabs} defaultActive={activeTab} />;
}

function AllResults({ query }: { query: string }) {
  return (
    <div className="space-y-8">
      <TracksResults tracks={MOCK_RESULTS.tracks.slice(0, 3)} title="Canciones" />
      <AlbumsResults albums={MOCK_RESULTS.albums.slice(0, 2)} title="Álbumes" />
      <ArtistsResults artists={MOCK_RESULTS.artists.slice(0, 2)} title="Artistas" />
      <PlaylistsResults playlists={MOCK_RESULTS.playlists.slice(0, 2)} title="Listas de reproducción" />
    </div>
  );
}

function TracksResults({ tracks, title }: { tracks: any[]; title?: string }) {
  if (tracks.length === 0) return null;

  return (
    <section>
      {title && <h3 className="section-title mb-3">{title}</h3>}
      <div className="overflow-x-auto">
        <table className="w-full" role="table">
          <thead>
            <tr className="border-b border-neutral-300 dark:border-neutral-700">
              <th className="text-left py-2 px-3 font-semibold text-secondary">TÍTULO</th>
              <th className="text-left py-2 px-3 font-semibold text-secondary hidden sm:table-cell">ARTISTA</th>
              <th className="text-left py-2 px-3 font-semibold text-secondary hidden md:table-cell">ÁLBUM</th>
              <th className="text-right py-2 px-3 font-semibold text-secondary">DURACIÓN</th>
              <th className="text-right py-2 px-3 font-semibold text-secondary">ACCIONES</th>
            </tr>
          </thead>
          <tbody>
            {tracks.map((track, i) => (
              <tr key={track.id} className="border-b border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900">
                <td className="py-2 px-3">
                  <div className="flex items-center gap-3">
                    <img src={track.artwork} alt="" className="w-10 h-10 rounded object-cover" />
                    <div>
                      <p className="font-medium text-primary truncate max-w-xs">{track.title}</p>
                      <p className="text-sm text-tertiary truncate max-w-xs">{track.artist}</p>
                    </div>
                  </div>
                </td>
                <td className="py-2 px-3 hidden sm:table-cell text-secondary truncate max-w-xs">{track.artist}</td>
                <td className="py-2 px-3 hidden md:table-cell text-tertiary truncate max-w-xs">{track.album}</td>
                <td className="py-2 px-3 text-right text-tertiary font-mono">{formatDuration(track.duration)}</td>
                <td className="py-2 px-3 text-right">
                  <Button variant="ghost" size="sm" aria-label={`Reproducir ${track.title}`}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3" /></svg>
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function AlbumsResults({ albums, title }: { albums: any[]; title?: string }) {
  if (albums.length === 0) return null;

  return (
    <section>
      {title && <h3 className="section-title mb-3">{title}</h3>}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {albums.map(album => (
          <Link key={album.id} to={`/albums/${album.id}`} className="media-card group">
            <img src={album.artwork} alt="" className="media-card-image" loading="lazy" />
            <div className="media-card-content">
              <h4 className="media-card-title">{album.title}</h4>
              <p className="media-card-subtitle">{album.artist} · {album.year} · {album.trackCount} canciones</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function ArtistsResults({ artists, title }: { artists: any[]; title?: string }) {
  if (artists.length === 0) return null;

  return (
    <section>
      {title && <h3 className="section-title mb-3">{title}</h3>}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {artists.map(artist => (
          <Link key={artist.id} to={`/artists/${artist.id}`} className="media-card group">
            <div className="relative aspect-square overflow-hidden rounded-full">
              <img src={artist.artwork} alt="" className="w-full h-full object-cover" loading="lazy" />
            </div>
            <div className="media-card-content text-center">
              <h4 className="media-card-title">{artist.name}</h4>
              <p className="media-card-subtitle">{artist.genre} · {artist.followers} seguidores</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function PlaylistsResults({ playlists, title }: { playlists: any[]; title?: string }) {
  if (playlists.length === 0) return null;

  return (
    <section>
      {title && <h3 className="section-title mb-3">{title}</h3>}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {playlists.map(playlist => (
          <Link key={playlist.id} to={`/playlists/${playlist.id}`} className="media-card group">
            <div className="relative">
              <img src={playlist.artwork} alt="" className="media-card-image" loading="lazy" />
              <div className="absolute top-2 left-2">
                <span className="badge badge-primary badge-sm">{playlist.trackCount} canciones</span>
              </div>
            </div>
            <div className="media-card-content">
              <h4 className="media-card-title">{playlist.name}</h4>
              <p className="media-card-subtitle">{playlist.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

// Need to import Link
import { Link } from 'react-router-dom';

export function SearchPage() {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<SearchTab>('all');
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const debouncedQuery = useDebounce(query, 300);

  const handleSearch = (searchQuery: string) => {
    setQuery(searchQuery);
    if (searchQuery.trim() && !recentSearches.includes(searchQuery)) {
      setRecentSearches(prev => [searchQuery, ...prev.slice(0, 4)]);
    }
  };

  const clearQuery = () => {
    setQuery('');
    setActiveTab('all');
  };

  return (
    <div className="page">
      <header className="page-header">
        <h1 className="page-title">Buscar</h1>
        <p className="page-subtitle">Encuentra canciones, álbumes, artistas y listas de reproducción</p>
      </header>

      {/* Search Bar */}
      <div className="mb-8">
        <div className="relative max-w-3xl">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-tertiary" size={22} />
          <Input
            placeholder="Buscar en tu biblioteca y artistas independientes..."
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            className="pl-12 pr-12 text-lg h-14"
            leftIcon={<Search size={22} />}
          />
          {query && (
            <button
              type="button"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-tertiary hover:text-primary"
              onClick={clearQuery}
              aria-label="Limpiar búsqueda"
            >
              <X size={22} />
            </button>
          )}
        </div>

        {/* Recent Searches */}
        {recentSearches.length > 0 && !query && (
          <div className="mt-4">
            <p className="text-sm text-tertiary mb-2">Búsquedas recientes</p>
            <div className="flex flex-wrap gap-2">
              {recentSearches.slice(0, 5).map((search, i) => (
                <Button
                  key={i}
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSearch(search)}
                  leftIcon={<Clock size={14} />}
                >
                  {search}
                </Button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Search Tabs */}
      <Tabs
        items={[
          { id: 'all', label: 'Todo', content: <AllResults query={debouncedQuery} /> },
          { id: 'tracks', label: 'Canciones', content: <TracksResults tracks={MOCK_RESULTS.tracks} /> },
          { id: 'albums', label: 'Álbumes', content: <AlbumsResults albums={MOCK_RESULTS.albums} /> },
          { id: 'artists', label: 'Artistas', content: <ArtistsResults artists={MOCK_RESULTS.artists} /> },
          { id: 'playlists', label: 'Listas', content: <PlaylistsResults playlists={MOCK_RESULTS.playlists} /> }
        ]}
        defaultActive={activeTab}
        onChange={setActiveTab}
        variant="line"
      />

      {/* Demo Notice */}
      <section className="section">
        <div className="card card-flat p-6 border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-900">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900 flex items-center justify-center">
              <Music size={20} className="text-primary-800 dark:text-primary-200" />
            </div>
            <div>
              <h3 className="font-semibold text-primary mb-1">Búsqueda - Demo</h3>
              <p className="text-secondary text-sm">
                Los resultados mostrados son ficticios. La búsqueda real consultará tu biblioteca local
                y el catálogo de artistas independientes cuando se implemente el backend.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}