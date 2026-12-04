const { describe, test, expect } = require('@jest/globals');
const LinkedList = require('/src/linked-list.js');


describe('Linked List Tests', () => {
    test('Read Empty List', () => {
        const ll = new LinkedList();
        expect(ll.head()).toBeUndefined();
        expect(ll.tail()).toBeUndefined();
        expect(ll.size()).toBe(0);
    })
    test('Append to List', () => {
        const ll = new LinkedList();
        ll.append('Hello');
        ll.append('World');
        expect(ll.head()).toBe('Hello');
        expect(ll.tail()).toBe('World');
        expect(ll.size()).toBe(2);
    });
    test('Prepend to List', () => {
        const ll = new LinkedList();
        ll.prepend('there is a leak');
        ll.prepend('Methinks');
        expect(ll.head()).toBe('Methinks');
        expect(ll.tail()).toBe('there is a leak');
        expect(ll.size()).toBe(2);
    });
    test('Cast Array into Linked List', () => {
        const ll = LinkedList.fromArray([1,2,3,4,5]);
        expect(ll.head()).toBe(1);
        expect(ll.tail()).toBe(5);
        expect(ll.size()).toBe(5);
    });
    test('Cast Linked List into Array', () => {
        const ll  = new LinkedList();
        ll.append(1);
        ll.append(2);
        ll.append(3);
        expect(ll.toArray()).toStrictEqual([1,2,3]);
    });
    test('Return Value at Index Position', () => {
       const ll = LinkedList.fromArray(['a','b','c','d','e','f','g','h']);
       expect(ll.at(0)).toBe('a');
       expect(ll.at(3)).toBe('d');
       expect(ll.at(7)).toBe('h');
       expect(ll.at(67)).toBeUndefined();
    });
    test('Return Value at Negative Index', () => {
        const ll = LinkedList.fromArray(['a','b','c','d','e','f','g','h']);
        expect(ll.at(-1)).toBe('h');
        expect(ll.at(-4)).toBe('e');
        expect(ll.at(-8)).toBe('a');
        expect(ll.at(-9)).toBeUndefined();
    });
    test('Pop from Size 1 List', () => {
        const ll = new LinkedList();
        ll.append('Bob');
        expect(ll.pop()).toBe('Bob');
    });
    test('Pop Test', () => {
        const ll = LinkedList.fromArray([1,2,3]);
        expect(ll.pop()).toBe(1);
        expect(ll.pop()).toBe(2);
        expect(ll.pop()).toBe(3);
        expect(ll.size()).toBe(0);
    });
    test('Pop Tail from Size 1 List', () => {
        const ll = new LinkedList();
        ll.append('Bob');
        expect(ll.popTail()).toBe('Bob');
    });
    test('Pop Tail Test', () => {
        const ll = LinkedList.fromArray([3,2,1]);
        expect(ll.popTail()).toBe(1);
        expect(ll.popTail()).toBe(2);
        expect(ll.popTail()).toBe(3);
        expect(ll.size()).toBe(0);
    });
    test('Pop from Empty List', () => {
        const ll = new LinkedList();
        expect(ll.pop()).toBeUndefined();
    });
    test('Pop Tail from Empty List', () => {
        const ll = new LinkedList();
        expect(ll.popTail()).toBeUndefined();
    });
    test('Contains Test', () => {
        const ll = LinkedList.fromArray(['Pi', 3.14, 159n, true]);
        expect(ll.contains('Pi')).toBe(true);
        expect(ll.contains(159n)).toBe(true);
        expect(ll.contains(false)).toBe(false);
    });
    test('Find Index Test', () => {
        const ll = LinkedList.fromArray(['Pi', 3.14, 159n, true]);
        expect(ll.findIndex(3.14)).toBe(1);
        expect(ll.findIndex(true)).toBe(3);
        expect(ll.findIndex('Bob')).toBe(-1);
    });
    test('List to String', () => {
        const ll = LinkedList.fromArray(['Pi', 3.14, 159n, true]);
        expect(ll.toString()).toBe(
            '( Pi ) <> ( 3.14 ) <> ( 159 ) <> ( true )'
        );
    });
    test('Insert Test', () => {
        const ll = LinkedList.fromArray(['a','b','c','d','h','i','j','k']);
        ll.insertAt(4, 'e', 'f', 'g');
        expect(ll.at(5)).toBe('f');
        expect(ll.at(10)).toBe('k');
    });
    test('Insert at End', () => {
        const ll = LinkedList.fromArray(['a','b','c','d']);
        ll.insertAt(4, 'e', 'f', 'g');
        expect(ll.at(6)).toBe('g');
    });
    test('Insert at Negative Index', () => {
        const ll = LinkedList.fromArray(['a','b','c','d']);
        ll.insertAt(-1, 'e', 'f', 'g');
        expect(ll.at(-3)).toBe('e');
        expect(ll.at(-5)).toBe('c');
    });
    test('Insert at Negative End', () => {
        const ll = LinkedList.fromArray(['a','b','c','d']);
        ll.insertAt(-5, 'x', 'y', 'z');
        expect(ll.at(-7)).toBe('x');
    });
    test('Insert out of Bounds', () => {
        const ll = LinkedList.fromArray(['a','b','c','d','h','i','j','k']);
        expect(() => ll.insertAt(9, 'e', 'f', 'g')).toThrow(RangeError);
        expect(() => ll.insertAt(-10, 'e', 'f', 'g')).toThrow(RangeError);
    });
    test('Remove Test', () => {
        const ll = LinkedList.fromArray(['a','b','c','d','e','f','g','h']);
        ll.removeAt(4);
        expect(ll.at(4)).toBe('f');
        expect(ll.at(6)).toBe('h');
    });
    test('Remove at Negative Index', () => {
        const ll = LinkedList.fromArray(['a','b','c','d','e','f','g','h']);
        ll.removeAt(-2);
        expect(ll.at(-2)).toBe('f');
        expect(ll.at(-7)).toBe('a');
    });
    test('Remove out of Bounds', () => {
        const ll = LinkedList.fromArray(['a','b','c','d','h','i','j','k']);
        expect(() => ll.removeAt(8)).toThrow(RangeError);
        expect(() => ll.removeAt(-9)).toThrow(RangeError);
    });
});