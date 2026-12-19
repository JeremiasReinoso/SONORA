/**
 * Library Types - Music Library Management
 */
import type { ID, Timestamp, TimeSeconds, AudioFormat, ImageFormat, ImportStatus, SortConfig, PaginationParams, PaginatedResponse } from '@sonora/shared';
export type { ID, Timestamp, TimeSeconds, AudioFormat, ImageFormat, ImportStatus, SortConfig, PaginationParams, PaginatedResponse } from '@sonora/shared';
/** Track in library */
export interface LibraryTrack {
    id: ID;
    title: string;
    artist: string;
    artistId: ID;
    album?: string;
    albumId?: ID;
    trackNumber?: number;
    discNumber?: number;
    duration: TimeSeconds;
    genre?: string;
    year?: number;
    artworkUrl?: string;
    audioUrl: string;
    format: AudioFormat;
    fileSize: number;
    dateAdded: Timestamp;
    dateModified: Timestamp;
    /** For local files */
    filePath?: string;
    /** File object for web */
    file?: File;
    /** Object URL */
    objectUrl?: string;
    /** Play count (local only) */
    playCount: number;
    /** Last played */
    lastPlayed?: Timestamp;
    /** Favorite */
    favorite: boolean;
    /** Source */
    source: 'local' | 'remote';
}
/** Album in library */
export interface LibraryAlbum {
    id: ID;
    title: string;
    artist: string;
    artistId: ID;
    year?: number;
    genre?: string;
    artworkUrl?: string;
    trackCount: number;
    totalDuration: TimeSeconds;
    dateAdded: Timestamp;
    dateModified: Timestamp;
    source: 'local' | 'remote';
    /** Tracks (populated when needed) */
    tracks?: LibraryTrack[];
}
/** Artist in library */
export interface LibraryArtist {
    id: ID;
    name: string;
    artworkUrl?: string;
    albumCount: number;
    trackCount: number;
    totalDuration: TimeSeconds;
    dateAdded: Timestamp;
    dateModified: Timestamp;
    source: 'local' | 'remote';
    /** Albums (populated when needed) */
    albums?: LibraryAlbum[];
}
/** Playlist */
export interface LibraryPlaylist {
    id: ID;
    name: string;
    description?: string;
    artworkUrl?: string;
    trackIds: ID[];
    trackCount: number;
    totalDuration: TimeSeconds;
    isSmart: boolean;
    smartCriteria?: SmartPlaylistCriteria;
    dateCreated: Timestamp;
    dateModified: Timestamp;
    /** Owner (for shared playlists) */
    ownerId?: ID;
    /** Collaborative */
    collaborative: boolean;
}
/** Smart playlist criteria */
export interface SmartPlaylistCriteria {
    rules: SmartRule[];
    matchAll: boolean;
    limit?: number;
    sortBy?: SortConfig<keyof LibraryTrack>;
}
/** Smart rule */
export interface SmartRule {
    field: keyof LibraryTrack | 'playCount' | 'lastPlayed' | 'dateAdded';
    operator: 'equals' | 'notEquals' | 'contains' | 'notContains' | 'greaterThan' | 'lessThan' | 'inRange' | 'isEmpty' | 'isNotEmpty';
    value: unknown;
}
/** Import job */
export interface ImportJob {
    id: ID;
    status: ImportStatus;
    files: ImportFile[];
    totalFiles: number;
    processedFiles: number;
    successfulImports: number;
    failedImports: number;
    errors: ImportError[];
    startedAt: Timestamp;
    completedAt?: Timestamp;
}
/** Import file */
export interface ImportFile {
    file: File;
    status: ImportStatus;
    track?: LibraryTrack;
    error?: string;
    progress: number;
}
/** Import error */
export interface ImportError {
    fileName: string;
    error: string;
    timestamp: Timestamp;
}
/** Library statistics */
export interface LibraryStats {
    trackCount: number;
    albumCount: number;
    artistCount: number;
    playlistCount: number;
    totalDuration: TimeSeconds;
    totalSize: number;
    genres: string[];
    years: number[];
    sources: {
        local: number;
        remote: number;
    };
}
/** Library filters */
export interface LibraryFilters {
    query?: string;
    artistIds?: ID[];
    albumIds?: ID[];
    genre?: string;
    year?: number;
    source?: 'local' | 'remote';
    favorite?: boolean;
    dateAddedRange?: {
        start: Timestamp;
        end: Timestamp;
    };
}
/** Library sort options */
export type LibrarySortField = 'title' | 'artist' | 'album' | 'trackNumber' | 'duration' | 'dateAdded' | 'playCount' | 'lastPlayed';
/** Search result */
export interface SearchResult {
    tracks: LibraryTrack[];
    albums: LibraryAlbum[];
    artists: LibraryArtist[];
    playlists: LibraryPlaylist[];
    total: number;
}
/** Storage adapter interface */
export interface StorageAdapter {
    /** Initialize storage */
    initialize(): Promise<void>;
    /** Close storage */
    close(): Promise<void>;
    getTrack(id: ID): Promise<LibraryTrack | null>;
    getTracks(ids: ID[]): Promise<LibraryTrack[]>;
    getAllTracks(filters?: LibraryFilters, pagination?: PaginationParams, sort?: SortConfig<LibrarySortField>): Promise<PaginatedResponse<LibraryTrack>>;
    saveTrack(track: LibraryTrack): Promise<void>;
    saveTracks(tracks: LibraryTrack[]): Promise<void>;
    deleteTrack(id: ID): Promise<void>;
    deleteTracks(ids: ID[]): Promise<void>;
    searchTracks(query: string, limit?: number): Promise<LibraryTrack[]>;
    getAlbum(id: ID): Promise<LibraryAlbum | null>;
    getAlbums(ids: ID[]): Promise<LibraryAlbum[]>;
    getAllAlbums(filters?: LibraryFilters, pagination?: PaginationParams, sort?: SortConfig<LibrarySortField>): Promise<PaginatedResponse<LibraryAlbum>>;
    saveAlbum(album: LibraryAlbum): Promise<void>;
    saveAlbums(albums: LibraryAlbum[]): Promise<void>;
    deleteAlbum(id: ID): Promise<void>;
    getAlbumTracks(albumId: ID): Promise<LibraryTrack[]>;
    getArtist(id: ID): Promise<LibraryArtist | null>;
    getArtists(ids: ID[]): Promise<LibraryArtist[]>;
    getAllArtists(filters?: LibraryFilters, pagination?: PaginationParams, sort?: SortConfig<LibrarySortField>): Promise<PaginatedResponse<LibraryArtist>>;
    saveArtist(artist: LibraryArtist): Promise<void>;
    saveArtists(artists: LibraryArtist[]): Promise<void>;
    deleteArtist(id: ID): Promise<void>;
    getArtistAlbums(artistId: ID): Promise<LibraryAlbum[]>;
    getArtistTracks(artistId: ID): Promise<LibraryTrack[]>;
    getPlaylist(id: ID): Promise<LibraryPlaylist | null>;
    getAllPlaylists(pagination?: PaginationParams): Promise<PaginatedResponse<LibraryPlaylist>>;
    savePlaylist(playlist: LibraryPlaylist): Promise<void>;
    deletePlaylist(id: ID): Promise<void>;
    getPlaylistTracks(playlistId: ID): Promise<LibraryTrack[]>;
    getFavorites(): Promise<ID[]>;
    addFavorite(trackId: ID): Promise<void>;
    removeFavorite(trackId: ID): Promise<void>;
    getStats(): Promise<LibraryStats>;
    saveImportJob(job: ImportJob): Promise<void>;
    getImportJob(id: ID): Promise<ImportJob | null>;
    getImportJobs(): Promise<ImportJob[]>;
}
/** Metadata extracted from audio file */
export interface AudioMetadata {
    title?: string;
    artist?: string;
    album?: string;
    trackNumber?: number;
    discNumber?: number;
    duration?: TimeSeconds;
    genre?: string;
    year?: number;
    artwork?: {
        data: ArrayBuffer;
        format: ImageFormat;
    };
    format: AudioFormat;
}
/** File scan result */
export interface ScanResult {
    tracks: LibraryTrack[];
    albums: LibraryAlbum[];
    artists: LibraryArtist[];
    errors: {
        file: File;
        error: string;
    }[];
}
//# sourceMappingURL=types.d.ts.map