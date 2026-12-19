/**
 * Artists Page
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Grid, List, Filter, Music, Users } from 'lucide-react';
import { Button, Input } from '@sonora/ui';

const MOCK_ARTISTS = Array.from({ length: 12 }, (_, i) => ({
  id: String(i + 1),
  name: `Artista ${i + 1}`,
  genre: ['Indie', 'Electrónica', 'Rock', 'Pop', 'Folk', 'Ambient'][i % 6],
  monthlyListeners: `${(i + 1) * 10 + Math.floor(Math.random() * 5)}.${Math.floor(Math.random() * 9)}K`,
  albumCount: 3 + (i % 4),
  trackCount: 15 + i * 5,
  artwork: '/placeholder-artist.jpg'
}));

function ArtistCard({ artist }: { artist: any }) {
  return (
    <Link to={`/artists/${artist.id}`} className="media-card group text-center">
      <div className="relative aspect-square overflow-hidden rounded-full mx-auto mb-3" style={{ width: '160px', height: '160px' }}>
        <img src={artist.artwork} alt="" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" loading="lazy" />
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <Button variant="primary" size="lg" aria-label={`Reproducir ${artist.name}`}>
            <Music size={24} />
          </Button>
        </div>
      </div>
      <div className="media-card-content text-center">
        <h3 className="media-card-title">{artist.name}</h3>
        <p className="media-card-subtitle">{artist.genre} · {artist.monthlyListeners} oyentes mensuales</p>
      </div>
    </Link>
  );
}

export function ArtistsPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="page">
      <header className="page-header flex flex-col gap-4">
        <div>
          <h1 className="page-title">Artistas</h1>
          <p className="page-subtitle">Artistas en tu biblioteca y seguidos</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative max-w-md">
            <Input
              placeholder="Buscar artistas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              leftIcon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>}
            />
          </div>
          <div className="flex items-center gap-1 border border-neutral-300 dark:border-neutral-700 rounded">
            <button type="button" onClick={() => setViewMode('grid')} className={`px-3 py-1.5 rounded-l ${viewMode === 'grid' ? 'bg-primary-400 text-primary-950' : 'text-tertiary hover:text-primary'}`} aria-label="Cuadrícula"><Grid size={16} /></button>
            <button type="button" onClick={() => setViewMode('list')} className={`px-3 py-1.5 rounded-r ${viewMode === 'list' ? 'bg-primary-400 text-primary-950' : 'text-tertiary hover:text-primary'}`} aria-label="Lista"><List size={16} /></button>
          </div>
          <Button variant="ghost" aria-label="Filtros"><Filter size={20} /></Button>
        </div>
      </header>

      {viewMode === 'grid' ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {MOCK_ARTISTS.map(artist => <ArtistCard key={artist.id} artist={artist} />)}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full" role="table">
            <thead>
              <tr className="border-b border-neutral-300 dark:border-neutral-700">
                <th className="text-left py-3 px-4 font-semibold text-secondary">ARTISTA</th>
                <th className="text-left py-3 px-4 font-semibold text-secondary hidden md:table-cell">GÉNERO</th>
                <th className="text-left py-3 px-4 font-semibold text-secondary hidden lg:table-cell">OYENTES</th>
                <th className="text-right py-3 px-4 font-semibold text-secondary">ÁLBUMES</th>
                <th className="text-right py-3 px-4 font-semibold text-secondary">CANCIONES</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_ARTISTS.map(artist => (
                <tr key={artist.id} className="border-b border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900">
                  <td className="py-3 px-4">
                    <Link to={`/artists/${artist.id}`} className="flex items-center gap-3">
                      <img src={artist.artwork} alt="" className="w-10 h-10 rounded-full object-cover" />
                      <div>
                        <p className="font-medium text-primary truncate max-w-xs">{artist.name}</p>
                        <p className="text-sm text-tertiary">{artist.genre}</p>
                      </div>
                    </Link>
                  </td>
                  <td className="py-3 px-4 hidden md:table-cell text-secondary">{artist.genre}</td>
                  <td className="py-3 px-4 hidden lg:table-cell text-tertiary">{artist.monthlyListeners}</td>
                  <td className="py-3 px-4 text-right text-tertiary">{artist.albumCount}</td>
                  <td className="py-3 px-4 text-right text-tertiary">{artist.trackCount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}