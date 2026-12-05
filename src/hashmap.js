const LinkedList = require('./linked-list.js');


function hash(key) {
    if (!Object.isFrozen(key))
        throw TypeError('Cannot hash mutable type!');
    if (key === null || key === undefined)
        throw TypeError('Cannot hash null or undefined');

    if (Number.isInteger(key))
        return key;

    const bytes = new TextEncoder().encode(key.toString());

    const magicNum1 = 55_813_881;
    const magicNum2 = 53_489_857;

    return bytes.reduce((acc, val) => {
        return 37*(acc + val) ^ magicNum1;
    }, magicNum2);
}


class Entry {
    constructor(key, value) {
        this.key = key;
        this.value = value;
    }
}


class HashMap {
    #length
    #capacity
    #loadFactor
    #resizeEnabled
    #buckets

    constructor(initialCapacity=16) {
        this.#length = 0;
        this.#capacity = initialCapacity;
        this.#loadFactor = 0.75;
        this.#resizeEnabled = true;
        this.#buckets = Array.from(
            { length: initialCapacity },
            () => new LinkedList()
        );
    }

    static fromObject(object) {
        const entries = Object.entries(object);
        const hm = new HashMap(2*entries.length);

        for (const [key, value] of entries) {
            hm.set(key, value);
        }
        return hm;
    }

    length() {
        return this.#length;
    }

    capacity() {
        return this.#capacity;
    }

    set(key, value) {
        let bucketIndex = Math.abs(hash(key)) % this.#capacity;
        let bucket = this.#buckets[bucketIndex];
        const match = bucket.matchFirst((entry) => entry.key === key);

        if (match) {
            match.value = value;
            return;
        }

        if (this.#resizeEnabled && this.#length + 1 > this.#capacity * this.#loadFactor) {
            this.#expand();

            // #expand() replaces #buckets, so the previously captured bucket
            // now belongs to the old array. Recompute it after resizing.
            bucketIndex = Math.abs(hash(key)) % this.#capacity;
            bucket = this.#buckets[bucketIndex];
        }

        bucket.append(new Entry(key, value));
        this.#length++;
    }

    get(key) {
        const bucketIndex = Math.abs(hash(key)) % this.#capacity;
        const bucket = this.#buckets[bucketIndex];
        const match = bucket.matchFirst((entry) => entry.key === key);

        return match.value;
    }

    has(key) {
        const bucketIndex = Math.abs(hash(key)) % this.#capacity;
        const bucket = this.#buckets[bucketIndex];
        const match = bucket.matchFirst((entry) => entry.key === key);

        return match !== undefined;
    }

    remove(key) {
        const bucketIndex = Math.abs(hash(key)) % this.#capacity;
        const bucket = this.#buckets[bucketIndex];
        const isRemoved = bucket.removeFirst((entry) => entry.key === key);
        this.#length -= isRemoved;

        return isRemoved;
    }

    clear() {
        this.#length = 0;
        this.#buckets = Array.from(
            { length: this.#capacity },
            () => new LinkedList()
        );
    }

    keys() {
        let keys = [];
        for (const bucket of this.#buckets) {
            for (const entry of bucket) {
                keys.push(entry.key);
            }
        }
        return keys;
    }

    values() {
        let values = [];
        for (const bucket of this.#buckets) {
            for (const entry of bucket) {
                values.push(entry.value);
            }
        }
        return values;
    }

    entries() {
        let entries = [];
        for (const bucket of this.#buckets) {
            for (const entry of bucket) {
                entries.push([entry.key, entry.value]);
            }
        }
        return entries;
    }

    extend(map) {
        for (const [key, value] of map.entries()) {
            this.set(key, value);
        }
    }

    copy() {
        // returns a shallow copy of this HashMap
        const hm = new HashMap(this.#capacity);

        for (const bucket of this.#buckets) {
            for (const entry of bucket) {
                hm.set(entry.key, entry.value)
            }
        }
        return hm;
    }

    #expand() {
        this.#capacity *= 2;
        const oldBuckets = this.#buckets;

        this.clear();

        for (const bucket of oldBuckets) {
            for (const entry of bucket) {
                this.set(entry.key, entry.value);
            }
        }
    }

    toString() {
        let strings = []

        for (const bucket of this.#buckets) {
            for (const entry of bucket) {
                strings.push(`${entry.key}: ${entry.value}`);
            }
        }
        return '{ ' + strings.join(', ') + ' }';
    }
}

module.exports = { HashMap, hash };