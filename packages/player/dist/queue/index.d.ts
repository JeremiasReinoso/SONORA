/**
 * Queue Management
 */
import type { ID, QueueItem, PlayableTrack, ShuffleState } from '../types';
/** Queue manager class */
export declare class QueueManager {
    private items;
    private history;
    private shuffleIndices;
    private shuffleEnabled;
    /** Get all queue items */
    getQueue(): QueueItem[];
    /** Get queue length */
    getLength(): number;
    /** Check if queue is empty */
    isEmpty(): boolean;
    /** Get item at index */
    getItem(index: number): QueueItem | undefined;
    /** Get current shuffle state */
    getShuffleEnabled(): ShuffleState;
    /** Set shuffle state */
    setShuffle(enabled: ShuffleState): void;
    /** Toggle shuffle */
    toggleShuffle(): ShuffleState;
    /** Generate shuffle indices */
    private generateShuffleIndices;
    /** Get next index in shuffle mode */
    getShuffleNext(currentIndex: number): number;
    /** Get previous index in shuffle mode */
    getShufflePrevious(currentIndex: number): number;
    /** Add track to queue */
    addTrack(track: PlayableTrack, position?: number): QueueItem;
    /** Add multiple tracks */
    addTracks(tracks: PlayableTrack[], position?: number): QueueItem[];
    /** Remove track at index */
    removeTrack(index: number): QueueItem | undefined;
    /** Clear queue */
    clear(): QueueItem[];
    /** Set entire queue */
    setQueue(tracks: PlayableTrack[], startIndex?: number): QueueItem[];
    /** Reorder queue */
    reorder(fromIndex: number, toIndex: number): boolean;
    /** Move item to new position */
    moveItem(itemId: ID, newIndex: number): boolean;
    /** Find index by track ID */
    findIndexById(id: ID): number;
    /** Get history */
    getHistory(): QueueItem[];
    /** Clear history */
    clearHistory(): void;
    /** Update positions after index */
    private updatePositions;
    /** Serialize queue for persistence */
    serialize(): string;
    /** Deserialize queue */
    static deserialize(data: string): {
        items: PlayableTrack[];
        shuffleEnabled: ShuffleState;
    };
}
//# sourceMappingURL=index.d.ts.map