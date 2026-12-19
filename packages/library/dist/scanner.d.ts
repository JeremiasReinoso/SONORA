/**
 * Audio File Scanner - Extract metadata from audio files
 * Web version using browser APIs
 */
import type { TimeSeconds, LibraryTrack, AudioMetadata, ScanResult } from './types';
/** Extract metadata from a single file */
export declare function extractMetadata(file: File): Promise<AudioMetadata>;
/** Create library track from file */
export declare function createTrackFromFile(file: File, metadata: AudioMetadata): Promise<LibraryTrack>;
/** Scan multiple files */
export declare function scanFiles(files: File[]): Promise<ScanResult>;
/** Revoke object URLs for tracks */
export declare function revokeTrackUrls(tracks: LibraryTrack[]): void;
/** Create artwork URL from metadata */
export declare function createArtworkUrl(artwork: AudioMetadata['artwork']): string | undefined;
/** Format duration for display */
export declare function formatDuration(seconds: TimeSeconds): string;
//# sourceMappingURL=scanner.d.ts.map