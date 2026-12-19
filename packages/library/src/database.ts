/**
 * IndexedDB Storage Adapter for Web
 * Uses idb library for type-safe IndexedDB access
 */

import { openDB, type DBSchema, type IDBPDatabase } from 'idb';
import type {
  ID,
  Timestamp,
  TimeSeconds,
  LibraryTrack,
  LibraryAlbum,
  LibraryArtist,
  LibraryPlaylist,
  ImportJob,
  LibraryFilters,
  LibrarySortField,
  PaginationParams,
  PaginatedResponse,
  SortConfig,
  LibraryStats,
  StorageAdapter
} from './types';
import { createId, createTimestamp, now, clamp } from '@sonora/shared';

/** Database schema */
// @ts-expect-error - idb DBSchema index types are complex
interface SonoraDBSchema extends DBSchema {
  tracks: {
    key: ID;
    value: LibraryTrack;
    indexes: { 'by-artist': ID; 'by-album': ID; 'by-date-added': Timestamp; 'by-favorite': boolean; 'by-source': string };
  };
  albums: {
    key: ID;
    value: LibraryAlbum;
    indexes: { 'by-artist': ID; 'by-date-added': Timestamp; 'by-source': string };
  };
  artists: {
    key: ID;
    value: LibraryArtist;
    indexes: { 'by-date-added': Timestamp; 'by-source': string };
  };
  playlists: {
    key: ID;
    value: LibraryPlaylist;
    indexes: { 'by-date-modified': Timestamp };
  };
  importJobs: {
    key: ID;
    value: ImportJob;
    indexes: { 'by-status': string; 'by-started-at': Timestamp };
  };
  favorites: {
    key: ID;
    value: { id: ID; trackId: ID; addedAt: Timestamp };
    indexes: { 'by-track': ID; 'by-added-at': Timestamp };
  };
  metadata: {
    key: string;
    value: { key: string; value: unknown; updatedAt: Timestamp };
  };
}

/** Database name and version */
const DB_NAME = 'sonora-library';
const DB_VERSION = 1;

/** Storage adapter implementation */
export class IndexedDBAdapter implements StorageAdapter {
  private db: IDBPDatabase<SonoraDBSchema> | null = null;
  private initialized = false;

  async initialize(): Promise<void> {
    if (this.initialized) return;

    this.db = await openDB<SonoraDBSchema>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        // Tracks store
        const trackStore = db.createObjectStore('tracks', { keyPath: 'id' });
        trackStore.createIndex('by-artist', 'artistId');
        trackStore.createIndex('by-album', 'albumId');
        trackStore.createIndex('by-date-added', 'dateAdded');
        trackStore.createIndex('by-favorite', 'favorite');
        trackStore.createIndex('by-source', 'source');

        // Albums store
        const albumStore = db.createObjectStore('albums', { keyPath: 'id' });
        albumStore.createIndex('by-artist', 'artistId');
        albumStore.createIndex('by-date-added', 'dateAdded');
        albumStore.createIndex('by-source', 'source');

        // Artists store
        const artistStore = db.createObjectStore('artists', { keyPath: 'id' });
        artistStore.createIndex('by-date-added', 'dateAdded');
        artistStore.createIndex('by-source', 'source');

        // Playlists store
        const playlistStore = db.createObjectStore('playlists', { keyPath: 'id' });
        playlistStore.createIndex('by-date-modified', 'dateModified');

        // Import jobs store
        const jobStore = db.createObjectStore('importJobs', { keyPath: 'id' });
        jobStore.createIndex('by-status', 'status');
        jobStore.createIndex('by-started-at', 'startedAt');

        // Favorites store
        const favStore = db.createObjectStore('favorites', { keyPath: 'id' });
        favStore.createIndex('by-track', 'trackId');
        favStore.createIndex('by-added-at', 'addedAt');

        // Metadata store
        db.createObjectStore('metadata', { keyPath: 'key' });
      }
    });

    this.initialized = true;
  }

  async close(): Promise<void> {
    if (this.db) {
      this.db.close();
      this.db = null;
      this.initialized = false;
    }
  }

  private assertDb(): IDBPDatabase<SonoraDBSchema> {
    if (!this.db) throw new Error('Database not initialized');
    return this.db;
  }

  // ========================================================================
  // Tracks
  // ========================================================================

  async getTrack(id: ID): Promise<LibraryTrack | null> {
    const result = await this.assertDb().get('tracks', id);
    return result ?? null;
  }

  async getTracks(ids: ID[]): Promise<LibraryTrack[]> {
    const db = this.assertDb();
    const results = await Promise.all(ids.map((id) => db.get('tracks', id)));
    return results.filter((t): t is LibraryTrack => t !== undefined);
  }

  async getAllTracks(
    filters?: LibraryFilters,
    pagination?: PaginationParams,
    sort?: SortConfig<LibrarySortField>
  ): Promise<PaginatedResponse<LibraryTrack>> {
    const db = this.assertDb();
    const tx = db.transaction('tracks', 'readonly');
    const store = tx.objectStore('tracks');

    let cursor: IDBCursorWithValue | null;
    // @ts-expect-error - idb index types are complex
    let index: IDBIndex | IDBObjectStore = store;

    // Apply filters
    if (filters?.artistIds?.length) {
      // @ts-expect-error - idb index types are complex
      index = store.index('by-artist');
      // @ts-expect-error - idb index/cursor types are complex
      cursor = await index.openCursor(IDBKeyRange.only(filters.artistIds[0]));
    } else if (filters?.albumIds?.length) {
      // @ts-expect-error - idb index types are complex
      index = store.index('by-album');
      // @ts-expect-error - idb index/cursor types are complex
      cursor = await index.openCursor(IDBKeyRange.only(filters.albumIds[0]));
    } else if (filters?.favorite !== undefined) {
      // @ts-expect-error - idb index types are complex
      index = store.index('by-favorite');
      // @ts-expect-error - idb index/cursor types are complex
      cursor = await index.openCursor(IDBKeyRange.only(filters.favorite));
    } else if (filters?.source) {
      // @ts-expect-error - idb index types are complex
      index = store.index('by-source');
      // @ts-expect-error - idb index/cursor types are complex
      cursor = await index.openCursor(IDBKeyRange.only(filters.source));
    } else {
      // @ts-expect-error - idb cursor types are complex
      cursor = await store.openCursor();
    }

    const results: LibraryTrack[] = [];
    let skipped = 0;
    const offset = pagination ? (pagination.page - 1) * pagination.limit : 0;
    const limit = pagination?.limit || 100;

    while (cursor && results.length < limit) {
      const track = cursor.value;

      if (this.matchesFilters(track, filters)) {
        if (skipped >= offset) {
          results.push(track);
        }
        skipped++;
      }

      // @ts-expect-error - idb cursor types are complex
      cursor = await cursor.continue();
    }

    await tx.done;

    // Apply sorting
    if (sort) {
      results.sort((a, b) => this.compareTracks(a, b, sort.field, sort.direction));
    } else {
      // Default sort by date added descending
      results.sort((a, b) => b.dateAdded - a.dateAdded);
    }

    // Get total count (simplified - in production use count index)
    const total = await db.count('tracks');

    return {
      items: results,
      total,
      page: pagination?.page || 1,
      limit,
      totalPages: Math.ceil(total / limit),
      hasNext: offset + results.length < total,
      hasPrev: offset > 0
    };
  }

  async saveTrack(track: LibraryTrack): Promise<void> {
    await this.assertDb().put('tracks', track);
  }

  async saveTracks(tracks: LibraryTrack[]): Promise<void> {
    const db = this.assertDb();
    const tx = db.transaction('tracks', 'readwrite');
    await Promise.all(tracks.map((track) => tx.store.put(track)));
    await tx.done;
  }

  async deleteTrack(id: ID): Promise<void> {
    await this.assertDb().delete('tracks', id);
  }

  async deleteTracks(ids: ID[]): Promise<void> {
    const db = this.assertDb();
    const tx = db.transaction('tracks', 'readwrite');
    await Promise.all(ids.map((id) => tx.store.delete(id)));
    await tx.done;
  }

  async searchTracks(query: string, limit = 50): Promise<LibraryTrack[]> {
    const db = this.assertDb();
    const lowerQuery = query.toLowerCase();
    const allTracks = await db.getAll('tracks');

    return allTracks
      .filter(
        (track) =>
          track.title.toLowerCase().includes(lowerQuery) ||
          track.artist.toLowerCase().includes(lowerQuery) ||
          track.album?.toLowerCase().includes(lowerQuery)
      )
      .slice(0, limit);
  }

  // ========================================================================
  // Albums
  // ========================================================================

  async getAlbum(id: ID): Promise<LibraryAlbum | null> {
    const result = await this.assertDb().get('albums', id);
    return result ?? null;
  }

  async getAlbums(ids: ID[]): Promise<LibraryAlbum[]> {
    const db = this.assertDb();
    const results = await Promise.all(ids.map((id) => db.get('albums', id)));
    return results.filter((a): a is LibraryAlbum => a !== undefined);
  }

  async getAllAlbums(
    filters?: LibraryFilters,
    pagination?: PaginationParams,
    sort?: SortConfig<LibrarySortField>
  ): Promise<PaginatedResponse<LibraryAlbum>> {
    const db = this.assertDb();
    const tx = db.transaction('albums', 'readonly');
    const store = tx.objectStore('albums');

    let cursor: IDBCursorWithValue | null;

    if (filters?.artistIds?.length) {
      const index = store.index('by-artist');
      // @ts-expect-error - idb index/cursor types are complex
      cursor = await index.openCursor(IDBKeyRange.only(filters.artistIds[0]));
    } else if (filters?.source) {
      const index = store.index('by-source');
      // @ts-expect-error - idb index/cursor types are complex
      cursor = await index.openCursor(IDBKeyRange.only(filters.source));
    } else {
      // @ts-expect-error - idb cursor types are complex
      cursor = await store.openCursor();
    }

    const results: LibraryAlbum[] = [];
    let skipped = 0;
    const offset = pagination ? (pagination.page - 1) * pagination.limit : 0;
    const limit = pagination?.limit || 50;

    while (cursor && results.length < limit) {
      const album = cursor.value;

      if (this.matchesAlbumFilters(album, filters)) {
        if (skipped >= offset) {
          results.push(album);
        }
        skipped++;
      }

      // @ts-expect-error - idb cursor types are complex
      cursor = await cursor.continue();
    }

    await tx.done;

    if (sort) {
      results.sort((a, b) => this.compareAlbums(a, b, sort.field, sort.direction));
    } else {
      results.sort((a, b) => b.dateAdded - a.dateAdded);
    }

    const total = await db.count('albums');

    return {
      items: results,
      total,
      page: pagination?.page || 1,
      limit,
      totalPages: Math.ceil(total / limit),
      hasNext: offset + results.length < total,
      hasPrev: offset > 0
    };
  }

  async saveAlbum(album: LibraryAlbum): Promise<void> {
    await this.assertDb().put('albums', album);
  }

  async saveAlbums(albums: LibraryAlbum[]): Promise<void> {
    const db = this.assertDb();
    const tx = db.transaction('albums', 'readwrite');
    await Promise.all(albums.map((album) => tx.store.put(album)));
    await tx.done;
  }

  async deleteAlbum(id: ID): Promise<void> {
    await this.assertDb().delete('albums', id);
  }

  async getAlbumTracks(albumId: ID): Promise<LibraryTrack[]> {
    const db = this.assertDb();
    const index = db.transaction('tracks', 'readonly').store.index('by-album');
    return index.getAll(IDBKeyRange.only(albumId));
  }

  // ========================================================================
  // Artists
  // ========================================================================

  async getArtist(id: ID): Promise<LibraryArtist | null> {
    const result = await this.assertDb().get('artists', id);
    return result ?? null;
  }

  async getArtists(ids: ID[]): Promise<LibraryArtist[]> {
    const db = this.assertDb();
    const results = await Promise.all(ids.map((id) => db.get('artists', id)));
    return results.filter((a): a is LibraryArtist => a !== undefined);
  }

  async getAllArtists(
    filters?: LibraryFilters,
    pagination?: PaginationParams,
    sort?: SortConfig<LibrarySortField>
  ): Promise<PaginatedResponse<LibraryArtist>> {
    const db = this.assertDb();
    const tx = db.transaction('artists', 'readonly');
    const store = tx.objectStore('artists');

    let cursor: IDBCursorWithValue | null;

    if (filters?.source) {
      const index = store.index('by-source');
      // @ts-expect-error - idb index/cursor types are complex
      cursor = await index.openCursor(IDBKeyRange.only(filters.source));
    } else {
      // @ts-expect-error - idb cursor types are complex
      cursor = await store.openCursor();
    }

    const results: LibraryArtist[] = [];
    let skipped = 0;
    const offset = pagination ? (pagination.page - 1) * pagination.limit : 0;
    const limit = pagination?.limit || 50;

    while (cursor && results.length < limit) {
      const artist = cursor.value;

      if (this.matchesArtistFilters(artist, filters)) {
        if (skipped >= offset) {
          results.push(artist);
        }
        skipped++;
      }

      // @ts-expect-error - idb cursor types are complex
      cursor = await cursor.continue();
    }

    await tx.done;

    if (sort) {
      results.sort((a, b) => this.compareArtists(a, b, sort.field, sort.direction));
    } else {
      results.sort((a, b) => b.dateAdded - a.dateAdded);
    }

    const total = await db.count('artists');

    return {
      items: results,
      total,
      page: pagination?.page || 1,
      limit,
      totalPages: Math.ceil(total / limit),
      hasNext: offset + results.length < total,
      hasPrev: offset > 0
    };
  }

  async saveArtist(artist: LibraryArtist): Promise<void> {
    await this.assertDb().put('artists', artist);
  }

  async saveArtists(artists: LibraryArtist[]): Promise<void> {
    const db = this.assertDb();
    const tx = db.transaction('artists', 'readwrite');
    await Promise.all(artists.map((artist) => tx.store.put(artist)));
    await tx.done;
  }

  async deleteArtist(id: ID): Promise<void> {
    await this.assertDb().delete('artists', id);
  }

  async getArtistAlbums(artistId: ID): Promise<LibraryAlbum[]> {
    const db = this.assertDb();
    const index = db.transaction('albums', 'readonly').store.index('by-artist');
    return index.getAll(IDBKeyRange.only(artistId));
  }

  async getArtistTracks(artistId: ID): Promise<LibraryTrack[]> {
    const db = this.assertDb();
    const index = db.transaction('tracks', 'readonly').store.index('by-artist');
    return index.getAll(IDBKeyRange.only(artistId));
  }

  // ========================================================================
  // Playlists
  // ========================================================================

  async getPlaylist(id: ID): Promise<LibraryPlaylist | null> {
    const result = await this.assertDb().get('playlists', id);
    return result ?? null;
  }

  async getAllPlaylists(pagination?: PaginationParams): Promise<PaginatedResponse<LibraryPlaylist>> {
    const db = this.assertDb();
    const index = db.transaction('playlists', 'readonly').store.index('by-date-modified');
    const all = await index.getAll();

    const limit = pagination?.limit || 50;
    const offset = pagination ? (pagination.page - 1) * limit : 0;
    const items = all.slice(offset, offset + limit);

    return {
      items,
      total: all.length,
      page: pagination?.page || 1,
      limit,
      totalPages: Math.ceil(all.length / limit),
      hasNext: offset + items.length < all.length,
      hasPrev: offset > 0
    };
  }

  async savePlaylist(playlist: LibraryPlaylist): Promise<void> {
    await this.assertDb().put('playlists', playlist);
  }

  async deletePlaylist(id: ID): Promise<void> {
    await this.assertDb().delete('playlists', id);
  }

  async getPlaylistTracks(playlistId: ID): Promise<LibraryTrack[]> {
    const playlist = await this.getPlaylist(playlistId);
    if (!playlist) return [];
    return this.getTracks(playlist.trackIds);
  }

  // ========================================================================
  // Favorites
  // ========================================================================

  async getFavorites(): Promise<ID[]> {
    const db = this.assertDb();
    const favorites = await db.getAllFromIndex('favorites', 'by-added-at');
    return favorites.map((f) => f.trackId);
  }

  async addFavorite(trackId: ID): Promise<void> {
    const db = this.assertDb();
    const existing = await db.getFromIndex('favorites', 'by-track', trackId);
    if (!existing) {
      await db.put('favorites', {
        id: createId(),
        trackId,
        addedAt: now()
      });
    }
  }

  async removeFavorite(trackId: ID): Promise<void> {
    const db = this.assertDb();
    const existing = await db.getFromIndex('favorites', 'by-track', trackId);
    if (existing) {
      await db.delete('favorites', existing.id);
    }
  }

  // ========================================================================
  // Stats
  // ========================================================================

  async getStats(): Promise<LibraryStats> {
    const db = this.assertDb();

    const [tracks, albums, artists, playlists] = await Promise.all([
      db.count('tracks'),
      db.count('albums'),
      db.count('artists'),
      db.count('playlists')
    ]);

    // Get all tracks for detailed stats
    const allTracks = await db.getAll('tracks');
    const totalDuration = allTracks.reduce((sum, t) => sum + t.duration, 0) as TimeSeconds;
    const totalSize = allTracks.reduce((sum, t) => sum + t.fileSize, 0);
    const genres = [...new Set(allTracks.map((t) => t.genre).filter(Boolean))] as string[];
    const years = [...new Set(allTracks.map((t) => t.year).filter(Boolean))] as number[];
    const sources = {
      local: allTracks.filter((t) => t.source === 'local').length,
      remote: allTracks.filter((t) => t.source === 'remote').length
    };

    return {
      trackCount: tracks,
      albumCount: albums,
      artistCount: artists,
      playlistCount: playlists,
      totalDuration,
      totalSize,
      genres,
      years,
      sources
    };
  }

  // ========================================================================
  // Import Jobs
  // ========================================================================

  async saveImportJob(job: ImportJob): Promise<void> {
    await this.assertDb().put('importJobs', job);
  }

  async getImportJob(id: ID): Promise<ImportJob | null> {
    const result = await this.assertDb().get('importJobs', id);
    return result ?? null;
  }

  async getImportJobs(): Promise<ImportJob[]> {
    const db = this.assertDb();
    const index = db.transaction('importJobs', 'readonly').store.index('by-started-at');
    return index.getAll();
  }

  // ========================================================================
  // Helpers
  // ========================================================================

  private matchesFilters(track: LibraryTrack, filters?: LibraryFilters): boolean {
    if (!filters) return true;

    if (filters.query) {
      const q = filters.query.toLowerCase();
      if (
        !track.title.toLowerCase().includes(q) &&
        !track.artist.toLowerCase().includes(q) &&
        !track.album?.toLowerCase().includes(q)
      ) {
        return false;
      }
    }

    if (filters.genre && track.genre !== filters.genre) return false;
    if (filters.year && track.year !== filters.year) return false;
    if (filters.source && track.source !== filters.source) return false;
    if (filters.favorite !== undefined && track.favorite !== filters.favorite) return false;
    if (filters.dateAddedRange) {
      if (track.dateAdded < filters.dateAddedRange.start || track.dateAdded > filters.dateAddedRange.end) {
        return false;
      }
    }

    return true;
  }

  private matchesAlbumFilters(album: LibraryAlbum, filters?: LibraryFilters): boolean {
    if (!filters) return true;
    if (filters.genre && album.genre !== filters.genre) return false;
    if (filters.year && album.year !== filters.year) return false;
    if (filters.source && album.source !== filters.source) return false;
    return true;
  }

  private matchesArtistFilters(artist: LibraryArtist, filters?: LibraryFilters): boolean {
    if (!filters) return true;
    if (filters.source && artist.source !== filters.source) return false;
    return true;
  }

  private compareTracks(a: LibraryTrack, b: LibraryTrack, field: LibrarySortField, direction: 'asc' | 'desc'): number {
    let aVal: unknown = a[field];
    let bVal: unknown = b[field];

    // Handle special fields
    if (field === 'artist') {
      aVal = a.artist;
      bVal = b.artist;
    } else if (field === 'album') {
      aVal = a.album || '';
      bVal = b.album || '';
    } else if (field === 'playCount') {
      aVal = a.playCount;
      bVal = b.playCount;
    } else if (field === 'lastPlayed') {
      aVal = a.lastPlayed || 0;
      bVal = b.lastPlayed || 0;
    } else if (field === 'dateAdded') {
      aVal = a.dateAdded;
      bVal = b.dateAdded;
    }

    const multiplier = direction === 'asc' ? 1 : -1;

    if (typeof aVal === 'string' && typeof bVal === 'string') {
      return aVal.localeCompare(bVal) * multiplier;
    }
    if (typeof aVal === 'number' && typeof bVal === 'number') {
      return (aVal - bVal) * multiplier;
    }
    return 0;
  }

  private compareAlbums(a: LibraryAlbum, b: LibraryAlbum, field: LibrarySortField, direction: 'asc' | 'desc'): number {
    const multiplier = direction === 'asc' ? 1 : -1;

    if (field === 'title' || field === 'artist') {
      const aVal = field === 'title' ? a.title : a.artist;
      const bVal = field === 'title' ? b.title : b.artist;
      return aVal.localeCompare(bVal) * multiplier;
    }
    if (field === 'dateAdded') {
      return (a.dateAdded - b.dateAdded) * multiplier;
    }
    return 0;
  }

  private compareArtists(a: LibraryArtist, b: LibraryArtist, field: LibrarySortField, direction: 'asc' | 'desc'): number {
    const multiplier = direction === 'asc' ? 1 : -1;

    if (field === 'title' || field === 'artist') {
      return a.name.localeCompare(b.name) * multiplier;
    }
    if (field === 'dateAdded') {
      return (a.dateAdded - b.dateAdded) * multiplier;
    }
    return 0;
  }
}

/** Create and initialize adapter */
export async function createIndexedDBAdapter(): Promise<IndexedDBAdapter> {
  const adapter = new IndexedDBAdapter();
  await adapter.initialize();
  return adapter;
}