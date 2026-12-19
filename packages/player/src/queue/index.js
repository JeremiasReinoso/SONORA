/**
 * Queue Management
 */
import { createTimestamp } from '@sonora/shared';
/** Queue manager class */
export class QueueManager {
    items = [];
    history = [];
    shuffleIndices = [];
    shuffleEnabled = false;
    /** Get all queue items */
    getQueue() {
        return [...this.items];
    }
    /** Get queue length */
    getLength() {
        return this.items.length;
    }
    /** Check if queue is empty */
    isEmpty() {
        return this.items.length === 0;
    }
    /** Get item at index */
    getItem(index) {
        return this.items[index];
    }
    /** Get current shuffle state */
    getShuffleEnabled() {
        return this.shuffleEnabled;
    }
    /** Set shuffle state */
    setShuffle(enabled) {
        this.shuffleEnabled = enabled;
        if (enabled) {
            this.generateShuffleIndices();
        }
        else {
            this.shuffleIndices = [];
        }
    }
    /** Toggle shuffle */
    toggleShuffle() {
        this.setShuffle(!this.shuffleEnabled);
        return this.shuffleEnabled;
    }
    /** Generate shuffle indices */
    generateShuffleIndices() {
        this.shuffleIndices = this.items
            .map((_, index) => index)
            .sort(() => Math.random() - 0.5);
    }
    /** Get next index in shuffle mode */
    getShuffleNext(currentIndex) {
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
    getShufflePrevious(currentIndex) {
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
    addTrack(track, position) {
        const queueItem = {
            ...track,
            position: position ?? this.items.length,
            addedAt: createTimestamp()
        };
        if (position !== undefined && position >= 0 && position <= this.items.length) {
            this.items.splice(position, 0, queueItem);
            this.updatePositions(position);
        }
        else {
            this.items.push(queueItem);
        }
        if (this.shuffleEnabled) {
            this.generateShuffleIndices();
        }
        return queueItem;
    }
    /** Add multiple tracks */
    addTracks(tracks, position) {
        const newItems = tracks.map((track, index) => ({
            ...track,
            position: (position ?? this.items.length) + index,
            addedAt: createTimestamp()
        }));
        if (position !== undefined && position >= 0 && position <= this.items.length) {
            this.items.splice(position, 0, ...newItems);
            this.updatePositions(position);
        }
        else {
            this.items.push(...newItems);
        }
        if (this.shuffleEnabled) {
            this.generateShuffleIndices();
        }
        return newItems;
    }
    /** Remove track at index */
    removeTrack(index) {
        if (index < 0 || index >= this.items.length)
            return undefined;
        const [removed] = this.items.splice(index, 1);
        if (removed) {
            this.updatePositions(index);
            this.history.unshift(removed);
            if (this.history.length > 50)
                this.history.pop();
            if (this.shuffleEnabled) {
                this.generateShuffleIndices();
            }
        }
        return removed;
    }
    /** Clear queue */
    clear() {
        const cleared = [...this.items];
        this.items = [];
        this.shuffleIndices = [];
        return cleared;
    }
    /** Set entire queue */
    setQueue(tracks, startIndex = 0) {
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
    reorder(fromIndex, toIndex) {
        if (fromIndex < 0 || fromIndex >= this.items.length)
            return false;
        if (toIndex < 0 || toIndex >= this.items.length)
            return false;
        if (fromIndex === toIndex)
            return true;
        const [item] = this.items.splice(fromIndex, 1);
        this.items.splice(toIndex, 0, item);
        this.updatePositions(Math.min(fromIndex, toIndex));
        if (this.shuffleEnabled) {
            this.generateShuffleIndices();
        }
        return true;
    }
    /** Move item to new position */
    moveItem(itemId, newIndex) {
        const currentIndex = this.items.findIndex((item) => item.id === itemId);
        if (currentIndex === -1)
            return false;
        return this.reorder(currentIndex, newIndex);
    }
    /** Find index by track ID */
    findIndexById(id) {
        return this.items.findIndex((item) => item.id === id);
    }
    /** Get history */
    getHistory() {
        return [...this.history];
    }
    /** Clear history */
    clearHistory() {
        this.history = [];
    }
    /** Update positions after index */
    updatePositions(startIndex) {
        for (let i = startIndex; i < this.items.length; i++) {
            this.items[i].position = i;
        }
    }
    /** Serialize queue for persistence */
    serialize() {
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
    static deserialize(data) {
        try {
            const parsed = JSON.parse(data);
            return {
                items: parsed.items || [],
                shuffleEnabled: parsed.shuffleEnabled || false
            };
        }
        catch {
            return { items: [], shuffleEnabled: false };
        }
    }
}
//# sourceMappingURL=index.js.map