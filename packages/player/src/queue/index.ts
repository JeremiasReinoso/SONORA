/**
 * Queue Management
 */

import type { ID, QueueItem, PlayableTrack, Timestamp, ShuffleState } from '../types';
import { createId, createTimestamp } from '@sonora/shared';

/** Queue manager class */
export class QueueManager {
  private items: QueueItem[] = [];
  private history: QueueItem[] = [];
  private shuffleIndices: number[] = [];
  private shuffleEnabled: ShuffleState = false;

  /** Get all queue items */
  getQueue(): QueueItem[] {
    return [...this.items];
  }

  /** Get queue length */
  getLength(): number {
    return this.items.length;
  }

  /** Check if queue is empty */
  isEmpty(): boolean {
    return this.items.length === 0;
  }

  /** Get item at index */
  getItem(index: number): QueueItem | undefined {
    return this.items[index];
  }

  /** Get current shuffle state */
  getShuffleEnabled(): ShuffleState {
    return this.shuffleEnabled;
  }

  /** Set shuffle state */
  setShuffle(enabled: ShuffleState): void {
    this.shuffleEnabled = enabled;
    if (enabled) {
      this.generateShuffleIndices();
    } else {
      this.shuffleIndices = [];
    }
  }

  /** Toggle shuffle */
  toggleShuffle(): ShuffleState {
    this.setShuffle(!this.shuffleEnabled);
    return this.shuffleEnabled;
  }

  /** Generate shuffle indices */
  private generateShuffleIndices(): void {
    this.shuffleIndices = this.items
      .map((_, index) => index)
      .sort(() => Math.random() - 0.5);
  }

  /** Get next index in shuffle mode */
  getShuffleNext(currentIndex: number): number {
    if (!this.shuffleEnabled || this.shuffleIndices.length === 0) {
      return currentIndex + 1;
    }

    const currentPosition = this.shuffleIndices.indexOf(currentIndex);
    if (currentPosition === -1 || currentPosition === this.shuffleIndices.length - 1) {
      return this.shuffleIndices[0] ?? 0;
    }
    return this.shuffleIndices[currentPosition + 1];
  }

  /** Get previous index in shuffle mode */
  getShufflePrevious(currentIndex: number): number {
    if (!this.shuffleEnabled || this.shuffleIndices.length === 0) {
      return currentIndex - 1;
    }

    const currentPosition = this.shuffleIndices.indexOf(currentIndex);
    if (currentPosition <= 0) {
      return this.shuffleIndices[this.shuffleIndices.length - 1] ?? 0;
    }
    return this.shuffleIndices[currentPosition - 1];
  }

  /** Add track to queue */
  addTrack(track: PlayableTrack, position?: number): QueueItem {
    const queueItem: QueueItem = {
      ...track,
      position: position ?? this.items.length,
      addedAt: createTimestamp()
    };

    if (position !== undefined && position >= 0 && position <= this.items.length) {
      this.items.splice(position, 0, queueItem);
      this.updatePositions(position);
    } else {
      this.items.push(queueItem);
    }

    if (this.shuffleEnabled) {
      this.generateShuffleIndices();
    }

    return queueItem;
  }

  /** Add multiple tracks */
  addTracks(tracks: PlayableTrack[], position?: number): QueueItem[] {
    const newItems: QueueItem[] = tracks.map((track, index) => ({
      ...track,
      position: (position ?? this.items.length) + index,
      addedAt: createTimestamp()
    }));

    if (position !== undefined && position >= 0 && position <= this.items.length) {
      this.items.splice(position, 0, ...newItems);
      this.updatePositions(position);
    } else {
      this.items.push(...newItems);
    }

    if (this.shuffleEnabled) {
      this.generateShuffleIndices();
    }

    return newItems;
  }

  /** Remove track at index */
  removeTrack(index: number): QueueItem | undefined {
    if (index < 0 || index >= this.items.length) return undefined;

    const [removed] = this.items.splice(index, 1);
    if (removed) {
      this.updatePositions(index);
      this.history.unshift(removed);
      if (this.history.length > 50) this.history.pop();

      if (this.shuffleEnabled) {
        this.generateShuffleIndices();
      }
    }

    return removed;
  }

  /** Clear queue */
  clear(): QueueItem[] {
    const cleared = [...this.items];
    this.items = [];
    this.shuffleIndices = [];
    return cleared;
  }

  /** Set entire queue */
  setQueue(tracks: PlayableTrack[], startIndex = 0): QueueItem[] {
    this.items = tracks.map((track, index) => ({
      ...track,
      position: index,
      addedAt: createTimestamp()
    }));
    this.shuffleIndices = [];

    if (this.shuffleEnabled) {
      this.generateShuffleIndices();
    }

    return this.items;
  }

  /** Reorder queue */
  reorder(fromIndex: number, toIndex: number): boolean {
    if (fromIndex < 0 || fromIndex >= this.items.length) return false;
    if (toIndex < 0 || toIndex >= this.items.length) return false;
    if (fromIndex === toIndex) return true;

    const [item] = this.items.splice(fromIndex, 1);
    this.items.splice(toIndex, 0, item);
    this.updatePositions(Math.min(fromIndex, toIndex));

    if (this.shuffleEnabled) {
      this.generateShuffleIndices();
    }

    return true;
  }

  /** Move item to new position */
  moveItem(itemId: ID, newIndex: number): boolean {
    const currentIndex = this.items.findIndex((item) => item.id === itemId);
    if (currentIndex === -1) return false;
    return this.reorder(currentIndex, newIndex);
  }

  /** Find index by track ID */
  findIndexById(id: ID): number {
    return this.items.findIndex((item) => item.id === id);
  }

  /** Get history */
  getHistory(): QueueItem[] {
    return [...this.history];
  }

  /** Clear history */
  clearHistory(): void {
    this.history = [];
  }

  /** Update positions after index */
  private updatePositions(startIndex: number): void {
    for (let i = startIndex; i < this.items.length; i++) {
      this.items[i].position = i;
    }
  }

  /** Serialize queue for persistence */
  serialize(): string {
    return JSON.stringify({
      items: this.items.map((item) => ({
        ...item,
        file: undefined, // Don't serialize File objects
        objectUrl: undefined
      })),
      shuffleEnabled: this.shuffleEnabled
    });
  }

  /** Deserialize queue */
  static deserialize(data: string): { items: PlayableTrack[]; shuffleEnabled: ShuffleState } {
    try {
      const parsed = JSON.parse(data);
      return {
        items: parsed.items || [],
        shuffleEnabled: parsed.shuffleEnabled || false
      };
    } catch {
      return { items: [], shuffleEnabled: false };
    }
  }
}