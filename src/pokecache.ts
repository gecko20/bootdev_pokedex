export type CacheEntry<T> = {
    createdAt: number;
    val: T;
};

export class Cache {
    #cache = new Map<string, CacheEntry<any>>();
    #reapIntervalId: NodeJS.Timeout | undefined = undefined;
    #interval: number;

    constructor(interval: number = 1000) {
        this.#interval = interval;

        this.#startReapLoop();
    }

    add<T>(key: string, val: T) {
        const createdAt = Date.now();
        const entry: CacheEntry<T> = {
            createdAt: createdAt,
            val: val
        };

        this.#cache.set(key, entry);
    }

    get<T>(key: string) {
        const entry = this.#cache.get(key);

        if(!entry) return undefined;

        return entry.val;
    }

    stopReapLoop() {
        clearInterval(this.#reapIntervalId);

        this.#reapIntervalId = undefined;
    }

    #startReapLoop() {
        const intervalId = setInterval(() => this.#reap(), this.#interval);

        this.#reapIntervalId = intervalId;
    }

    #reap() {
        const now = Date.now();

        for(let [key, value] of this.#cache) {
            if(value.createdAt <= (now - this.#interval)) {
                this.#cache.delete(key);
            }
        }
    }
}
