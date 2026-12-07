const { describe, test, expect } = require('@jest/globals');
const BTree = require('/src/btree.js');


const arr = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324];
const arr2 = [9,2,6,4,7,0,1];

describe('Binary Tree Tests', () => {
   test('Build Tree from Array', () => {
        const bt = new BTree(arr);
        expect(bt.includes(7)).toBe(true);
        expect(bt.includes(324)).toBe(true);
        expect(bt.includes(-1)).toBe(false);
        expect(bt.size()).toBe(11);
   });
   test('Insert Test', () => {
       const bt = new BTree(arr);
       bt.insert(28);
       bt.insert(-1);
       bt.insert(9);
       expect(bt.includes(28)).toBe(true);
       expect(bt.includes(-1)).toBe(true);
       expect(bt.size()).toBe(13);
   });
   test('Delete Test: Node with No Children', () => {
       const bt = new BTree(arr);
       bt.deleteItem(6345);
       expect(bt.includes(6345)).toBe(false);
       expect(bt.includes(324)).toBe(true);
       expect(bt.size()).toBe(10);
   });
   test('Delete Test: Node with 1 Child', () => {
        const bt = new BTree(arr);
        bt.deleteItem(5);
        expect(bt.includes(5)).toBe(false);
        expect(bt.includes(7)).toBe(true);
        expect(bt.size()).toBe(10);
   });
   test('Delete Test: Node with 2 Children', () => {
        const bt = new BTree(arr);
        bt.deleteItem(8);
        expect(bt.includes(8)).toBe(false);
        expect(bt.includes(67)).toBe(true);
        expect(bt.includes(3)).toBe(true);
   });
   test('Height Test', () => {
       const bt = new BTree(arr);
       bt.insert(5000);
       expect(bt.height(23)).toBe(0);
       expect(bt.height(4)).toBe(2);
       expect(bt.height(67)).toBe(3);
       expect(bt.height(8)).toBe(4);
       expect(bt.height(99)).toBeUndefined();
   });
    test('Depth Test', () => {
        const bt = new BTree(arr);
        bt.insert(2);
        expect(bt.depth(8)).toBe(0);
        expect(bt.depth(4)).toBe(1);
        expect(bt.depth(23)).toBe(3);
        expect(bt.depth(2)).toBe(4);
        expect(bt.depth(99)).toBeUndefined();
    });
    test('Pre-Order Traversal', () => {
        const bt = new BTree(arr2);
        const order = [];
        bt.preOrderForEach((value) => order.push(value));
        expect(order).toStrictEqual([4,1,0,2,7,6,9]);
    });
    test('In Order Traversal', () => {
        const bt = new BTree(arr2);
        const order = [];
        bt.inOrderForEach((value) => order.push(value));
        expect(order).toStrictEqual([0,1,2,4,6,7,9]);
    });
    test('Post-Order Traversal', () => {
        const bt = new BTree(arr2);
        const order = [];
        bt.postOrderForEach((value) => order.push(value));
        expect(order).toStrictEqual([0,2,1,6,9,7,4]);
    });
    test('Level Order Traversal', () => {
        const bt = new BTree(arr2);
        const order = [];
        bt.levelOrderForEach((value) => order.push(value));
        expect(order).toStrictEqual([4,1,7,0,2,6,9]);
    });
    test('Balance Check 1', () => {
        const bt = new BTree(arr);
        expect(bt.isBalanced()).toBe(true);
        bt.insert(2);
        expect(bt.isBalanced()).toBe(false);
        bt.insert(0);
        bt.insert(4.5);
        bt.insert(8.5);
        expect(bt.isBalanced()).toBe(false);
        bt.insert(323);
        expect(bt.isBalanced()).toBe(true);
    });
    test('Balance Check 2', () => {
        const bt = new BTree(arr);
        bt.deleteItem(1);
        expect(bt.isBalanced()).toBe(true);
        bt.deleteItem(3);
        expect(bt.isBalanced()).toBe(false);
        bt.deleteItem(7);
        bt.deleteItem(23);
        expect(bt.isBalanced()).toBe(false);
        bt.deleteItem(6345);
        expect(bt.isBalanced()).toBe(true);
    });
    test('Balance Check 3', () => {
        const bt = new BTree([1]);
        expect(bt.isBalanced()).toBe(true);
        bt.deleteItem(1);
        expect(bt.isBalanced()).toBe(true);
    })
    test('Rebalance Test', () => {
        const bt = new BTree(arr);
        bt.insert(2);
        bt.insert(0);
        bt.insert(-8);
        bt.insert(9999);
        bt.insert(9990);
        expect(bt.isBalanced()).toBe(false);
        bt.rebalance();
        expect(bt.isBalanced()).toBe(true);
    });
});