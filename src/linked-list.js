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
        this.#tailGate.prev = new Node(value, null, this.#tailGate.prev);

        // Update the node before the new node to reference it
        this.#tailGate.prev.prev.next = this.#tailGate.prev;

        this.#size++;
    }

    prepend(value) {
        // Insert a new node after headGate
        this.#headGate.next = new Node(value, this.#headGate.next);

        // Update the node after the new node to reference it
        this.#headGate.next.next.prev = this.#headGate.next;

        this.#size++;
    }

    at(index) {
        // Returns value at index position
        if (index >= this.#size || -index > this.#size )
            return undefined;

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
        return current.value;
    }

    pop() {
        // Pops the head node and returns it
        if (this.#size === 0)
            return undefined;

        // Get the value of the popped node
        const retVal = this.#headGate.next.value;

        // Update headGate to reference the new head
        this.#headGate.next = this.#headGate.next.next;

        // Remove the head node's reference to the popped node, if any
        if (this.#headGate.next)
            this.#headGate.next.prev = null;
        // If empty, connect tailGate and headGate
        else
            this.#tailGate.prev = this.#headGate;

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

        // Remove the head node's reference to the popped node, if any
        if (this.#tailGate.prev)
            this.#tailGate.prev.next = null;
        // If empty, connect tailGate and headGate
        else
            this.#headGate.next = this.#tailGate;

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

module.exports = { LinkedList, Node };