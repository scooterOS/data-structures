class Node {
    constructor(value) {
        this.value = value
        this.left = null;
        this.right = null;
    }
}


class NodeProxy {
    #node

    constructor(node) {
        this.#node = node;
    }

    value() {
        return this.#node.value;
    }

    left() {
        if (this.#node.left)
            return new NodeProxy(this.#node.left);
    }

    right() {
        if (this.#node.right)
            return new NodeProxy(this.#node.right);
    }
}


const prettyFormat = (strings, node, prefix = '', isLeft = true) => {
    if (node == null)
        return;

    prettyFormat(strings, node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
    strings.push(`${prefix}${isLeft ? '└── ' : '┌── '}${node.value}`);
    prettyFormat(strings, node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
}


class BTree {
    #root
    #size

    constructor(array) {
        this.#root = this.#buildTree(array);
    }

    #buildTree(array) {
        array.sort((a, b) => a - b);

        let last = null;
        const set = array.reduce((acc, value) => {
            if (last !== value)
                acc.push(value);
            last = value;
            return acc;
        }, []);

        this.#size = set.length;

        return this.#sortedSetToBTree(set, 0, set.length - 1);
    }

    #sortedSetToBTree(set, start, end) {
        if (start > end) return null;

        let mid = Math.floor(start + (end - start) / 2);
        let root = new Node(set[mid]);

        // Divide from middle element
        root.left = this.#sortedSetToBTree(set, start, mid - 1);
        root.right = this.#sortedSetToBTree(set, mid + 1, end);

        return root;
    }

    #getNode(value) {
        let current = this.#root;

        while (current) {
            if (current.value === value)
                return current;

            current = value < current.value ? current.left : current.right;
        }
        return null;
    }

    #replaceNode(node, newNode, parent) {
        if (parent.left === node)
            parent.left = newNode;
        else
            parent.right = newNode;
    }

    size() {
        return this.#size;
    }

    includes(value) {
        let current = this.#root;

        while (current) {
            if (current.value === value)
                return true;

            current = value < current.value ? current.left : current.right;
        }
        return false;
    }

    insert(value) {
        let current = this.#root;
        let parent = null;

        while (current) {
            if (current.value === value) return;

            parent = current;
            current = value < current.value ? current.left : current.right;
        }

        if (value < parent.value)
            parent.left = new Node(value);
        else
            parent.right = new Node(value);

        this.#size++;
    }

    deleteItem(value) {
        let current = this.#root;
        let parent = null;

        while (current) {
            if (current.value === value) break;

            parent = current;
            current = value < current.value ? current.left : current.right;
        }
        if (!current) return; // Item not found

        if (current.left && current.right) {
            // Replace value with inorder successor, then delete the successor node.
            let successorParent = current;
            let successor = current.right;

            while (successor.left) {
                successorParent = successor;
                successor = successor.left;
            }
            current.value = successor.value;

            const successorChild = successor.right; // successor has no left child

            if (successorParent.left === successor)
                successorParent.left = successorChild;
            else
                successorParent.right = successorChild;
        } else {
            // Remove node with 0 or 1 child (also handles root deletion).
            const child = current.left ?? current.right;
            if (!parent)
                this.#root = child;
            else
                this.#replaceNode(current, child, parent);
        }
        this.#size--;
    }

    #maxHeight(node, h) {
        if (!node) return h - 1;
        return Math.max(
            this.#maxHeight(node.left, h + 1),
            this.#maxHeight(node.right, h + 1)
        );
    }

    #minHeight(node) {
        let nodes = [node];
        let children = [];
        let level = 0;
        let loop = true;

        while (loop) {
            children = [];

            for (const node of nodes) {

                if (node.left)
                    children.push(node.left);
                else {
                    loop = false;
                    break;
                }
                if (node.right)
                    children.push(node.right);
                else {
                    loop = false;
                    break;
                }
            }
            nodes = children;
            level++;
        }
        return level;
    }

    height(value) {
        const height = this.#maxHeight(this.#getNode(value), 0);
        return height !== -1 ? height : undefined;
    }

    depth(value) {
        let current = this.#root;
        let depth = 0;

        while (current) {
            if (current.value === value)
                return depth;

            current = value < current.value ? current.left : current.right;
            depth++;
        }
        return undefined;
    }

    *#preOrder(node) {
        if (!node) return;

        yield node.value;
        yield* this.#preOrder(node.left);
        yield* this.#preOrder(node.right);
    }

    *#inOrder(node) {
        if (!node) return;

        yield* this.#inOrder(node.left);
        yield node.value;
        yield* this.#inOrder(node.right);
    }

    *#postOrder(node) {
        if (!node) return;

        yield* this.#postOrder(node.left);
        yield* this.#postOrder(node.right);
        yield node.value;
    }

    *#levelOrder(node) {
        let nodes = [node];
        let children;

        do {
            children = [];

            for (const node of nodes) {
                yield node.value;

                if (node.left)
                    children.push(node.left);
                if (node.right)
                    children.push(node.right);
            }
            nodes = children;

        } while (children.length !== 0);
    }

    preOrderForEach(callback) {
        if (typeof callback !== 'function')
            throw TypeError(`Expected a callback function. Received: ${callback}`);

        for (const value of this.#preOrder(this.#root)) {
            callback(value);
        }
    }

    inOrderForEach(callback) {
        if (typeof callback !== 'function')
            throw TypeError(`Expected a callback function. Received: ${callback}`);

        for (const value of this.#inOrder(this.#root)) {
            callback(value);
        }
    }

    postOrderForEach(callback) {
        if (typeof callback !== 'function')
            throw TypeError(`Expected a callback function. Received: ${callback}`);

        for (const value of this.#postOrder(this.#root)) {
            callback(value);
        }
    }

    levelOrderForEach(callback) {
        if (typeof callback !== 'function')
            throw TypeError(`Expected a callback function. Received: ${callback}`);

        for (const value of this.#levelOrder(this.#root)) {
            callback(value);
        }
    }

    isBalanced() {
        if (this.#size === 0) return true;

        // just trust me bro
        return Math.log2(this.#size) >= this.#maxHeight(this.#root, 0) &&
               Math.log2(this.#size) - 1 <= this.#minHeight(this.#root);
    }

    rebalance() {
        const nodes = [];
        this.inOrderForEach((value) => nodes.push(value));
        this.#root = this.#buildTree(nodes);
    }

    proxy() {
        return new NodeProxy(this.#root);
    }

    getProxy(value) {
        const node = this.#getNode(value);
        return node ? new NodeProxy(node) : undefined;
    }

    prettyPrint() {
        const strings = []
        prettyFormat(strings, this.#root);
        console.log(strings.join('\n'));
    }
}

module.exports = BTree;