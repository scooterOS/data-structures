class Node {
    constructor(value, next=null, prev=null) {
        this.value = value;
        this.next = next;
        this.prev = prev;
    }
}

class LinkedList {
    #headGate
    #tailGate
    #size

    constructor() {
        // The headGate and tailGate nodes are simply gateways to the first and last elements respectively
        this.#headGate = new Node(undefined);
        this.#tailGate = new Node(undefined);
        this.#headGate.next = this.#tailGate;
        this.#tailGate.prev = this.#headGate;
        this.#size = 0;
    }

    static fromArray(array) {
        const ll = new LinkedList();
        array.forEach(value => ll.append(value));
        return ll;
    }

    static from(iterable) {
        const ll = new LinkedList();
        for (const value of iterable) {
            ll.append(value);
        }
        return ll;
    }

    toArray() {
        let retArr = [];
        let current = this.#headGate;

        for (let i = 0; i < this.#size; i++) {
            current = current.next;
            retArr.push(current.value);
        }
        return retArr;
    }

    head() {
        return this.#headGate.next.value;
    }

    tail() {
        return this.#tailGate.prev.value;
    }

    size() {
        return this.#size;
    }

    append(value) {
        // Insert a new node before tailGate
        this.#tailGate.prev = new Node(value, this.#tailGate, this.#tailGate.prev);

        // Update the node before the new node to reference it
        this.#tailGate.prev.prev.next = this.#tailGate.prev;

        this.#size++;
    }

    prepend(value) {
        // Insert a new node after headGate
        this.#headGate.next = new Node(value, this.#headGate.next, this.#headGate);

        // Update the node after the new node to reference it
        this.#headGate.next.next.prev = this.#headGate.next;

        this.#size++;
    }

    #nodeAt(index) {
        // Returns node at index position
        // Private method performs no bounds checks, so args should be validated first
        let current;

        if (index < 0) {
            current = this.#tailGate.prev;

            for (let i = -1; i > index; i--) {
                current = current.prev;
            }
        } else {
            current = this.#headGate.next;

            for (let i = 0; i < index; i++) {
                current = current.next;
            }
        }
        return current;
    }

    at(index) {
        // Returns value at index position
        if (index >= this.#size || -index > this.#size )
            return undefined;

        return this.#nodeAt(index).value;
    }

    pop() {
        // Pops the head node and returns it
        if (this.#size === 0)
            return undefined;

        // Get the value of the popped node
        const retVal = this.#headGate.next.value;

        // Update headGate to reference the new head
        this.#headGate.next = this.#headGate.next.next;

        // Remove the new head's reference to the popped node
        // if size is 1, tailGate.prev becomes headGate
        this.#headGate.next.prev = this.#headGate;

        this.#size--;

        return retVal;
    }

    popTail() {
        // Pops the tail node and returns it
        if (this.#size === 0)
            return undefined;

        // Get the value of the popped node
        const retVal = this.#tailGate.prev.value;

        // Update tailGate to reference the new tail
        this.#tailGate.prev = this.#tailGate.prev.prev;

        // Remove the head node's reference to the popped node
        // if size is 1, headGate.next becomes tailGate
        this.#tailGate.prev.next = this.#tailGate;

        this.#size--;

        return retVal;
    }

    contains(value) {
        let current = this.#headGate;

        for (let i = 0; i < this.#size; i++) {

            current = current.next;

            if (current.value === value)
                return true;
        }
        return false;
    }

    findIndex(value) {
        let current = this.#headGate;

        for (let i = 0; i < this.#size; i++) {

            current = current.next;

            if (current.value === value)
                return i;
        }
        return -1;
    }

    insertAt(index, ...values) {
        // Inserts values such that the first value is placed at the given index
        // If index is negative, the last value is placed at the given index
        if (index > this.#size || -index > this.#size + 1)
            throw new RangeError(`Invalid index '${index}' for list of size ${this.#size}`);
        if (values.length === 0)
            return;

        let current;

        // NOTE: different impl than #nodeAt(), so don't use it here
        if (index < 0) {
            current = this.#tailGate;

            for (let i = 0; i > index; i--) {
                current = current.prev;
            }
        } else {
            current = this.#headGate;

            for (let i = 0; i < index; i++) {
                current = current.next;
            }
        }
        // Insert new nodes after current node
        for (const val of values) {

            const node = new Node(val, current.next, current);

            // Update node after new node to reference it
            current.next.prev = node;

            // Update previous node to reference new node
            current.next = node;

            // Advance to the next node
            current = node;
        }
        this.#size += values.length;
    }

    removeAt(index) {
        // Removes value at index position
        if (index >= this.#size || -index > this.#size )
            throw new RangeError(`Invalid index '${index}' for list of size ${this.#size}`);

        const node = this.#nodeAt(index);

        // Remove the node from references
        const prev = node.prev;
        node.prev.next = node.next;
        node.next.prev = prev;

        this.#size--;
    }

    matchFirst(fn) {
        // Returns the value of the first element to return true from the given function
        let current = this.#headGate;

        for (let i = 0; i < this.#size; i++) {

            current = current.next;

            if (fn(current.value))
                return current.value;
        }
        return undefined;
    }

    removeFirst(fn) {
        // Removes first value that returns true from the given function
        let current = this.#headGate;

        for (let i = 0; i < this.#size; i++) {

            current = current.next;

            if (!fn(current.value))
                continue;

            // Remove the node from references
            const prev = current.prev;
            current.prev.next = current.next;
            current.next.prev = prev;

            this.#size--;

            return true;
        }
        return false;
    }

    updateAt(index, value) {
        // Updates value at index position
        if (index >= this.#size || -index > this.#size )
            throw new RangeError(`Invalid index '${index}' for list of size ${this.#size}`);

        this.#nodeAt(index).value = value;
    }

    reduce(fn, initial) {
        // Executes a reducer function on each element that accumulates the results into a single value
        let acc = initial;
        for (const value of this) {
            acc = fn(acc, value);
        }
        return acc;
    }

    *[Symbol.iterator]() {
        let current = this.#headGate;
        for (let i = 0; i < this.#size; i++) {
            current = current.next;
            yield current.value;
        }
    }

    toString() {
        let current = this.#headGate.next;
        let strings = [`( ${current.value} )`];

        for (let i = 1; i < this.#size; i++) {
            current = current.next;
            strings.push(` <> ( ${current.value} )`);
        }
        return [...strings].join('');
    }

}

module.exports = LinkedList;