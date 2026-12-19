/**
 * Albums Page
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Grid, List, Filter, ChevronRight } from 'lucide-react';
import { Button } from '@sonora/ui';

const MOCK_ALBUMS = Array.from({ length: 12 }, (_, i) => ({
  id: String(i + 1),
  title: `Álbum ${i + 1}`,
  artist: `Artista ${(i % 4) + 1}`,
  year: 2024 - (i % 2),
  genre: ['Indie', 'Electrónica', 'Rock', 'Pop'][i % 4],
  trackCount: 10 + i,
  duration: 2400 + i * 100,
  artwork: '/placeholder-album.svg'
}));

function formatDuration(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
}

function AlbumCard({ album }: { album: any }) {
  return (
    <Link to={`/albums/${album.id}`} className="media-card group">
      <div className="relative">
        <img src={album.artwork} alt="" className="media-card-image" loading="lazy" />
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <Button variant="primary" size="lg" aria-label={`Reproducir ${album.title}`}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3" /></svg>
          </Button>
        </div>
      </div>
      <div className="media-card-content">
        <h3 className="media-card-title">{album.title}</h3>
        <p className="media-card-subtitle">{album.artist} · {album.year} · {album.trackCount} canciones</p>
      </div>
    </Link>
  );
}

export function AlbumsPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('dateAdded');

  return (
    <div className="page">
      <header className="page-header flex flex-col gap-4">
        <div>
          <h1 className="page-title">Álbumes</h1>
          <p className="page-subtitle">Tu colección de álbumes</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <label htmlFor="sort-albums" className="text-sm text-tertiary">Ordenar:</label>
            <select
              id="sort-albums"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="form-input form-input-sm py-1.5 px-3 text-sm w-auto"
            >
              <option value="dateAdded">Recientes</option>
              <option value="title">Título</option>
              <option value="artist">Artista</option>
              <option value="year">Año</option>
            </select>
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
          {MOCK_ALBUMS.map(album => <AlbumCard key={album.id} album={album} />)}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full" role="table">
            <thead>
              <tr className="border-b border-neutral-300 dark:border-neutral-700">
                <th className="text-left py-3 px-4 font-semibold text-secondary">ÁLBUM</th>
                <th className="text-left py-3 px-4 font-semibold text-secondary hidden md:table-cell">ARTISTA</th>
                <th className="text-left py-3 px-4 font-semibold text-secondary hidden lg:table-cell">AÑO</th>
                <th className="text-left py-3 px-4 font-semibold text-secondary hidden xl:table-cell">GÉNERO</th>
                <th className="text-right py-3 px-4 font-semibold text-secondary">CANCIONES</th>
                <th className="text-right py-3 px-4 font-semibold text-secondary">DURACIÓN</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_ALBUMS.map(album => (
                <tr key={album.id} className="border-b border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900">
                  <td className="py-3 px-4">
                    <Link to={`/albums/${album.id}`} className="flex items-center gap-3">
                      <img src={album.artwork} alt="" className="w-12 h-12 rounded object-cover" />
                      <div>
                        <p className="font-medium text-primary truncate max-w-xs">{album.title}</p>
                        <p className="text-sm text-tertiary truncate max-w-xs">{album.artist}</p>
                      </div>
                    </Link>
                  </td>
                  <td className="py-3 px-4 hidden md:table-cell text-secondary">{album.artist}</td>
                  <td className="py-3 px-4 hidden lg:table-cell text-tertiary">{album.year}</td>
                  <td className="py-3 px-4 hidden xl:table-cell">
                    <span className="badge badge-secondary text-xs">{album.genre}</span>
                  </td>
                  <td className="py-3 px-4 text-right text-tertiary">{album.trackCount}</td>
                  <td className="py-3 px-4 text-right text-tertiary font-mono">{formatDuration(album.duration)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}