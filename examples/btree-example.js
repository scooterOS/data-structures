const BTree = require('../src/btree.js');


const printBalance = (bool) => console.log(bool ? 'I am balanced! :D' : 'I am imbalanced :(');

const randInt = (x) => Math.floor(Math.random() * (x + 1));

const randArr = Array.from({ length: 100 }, () => randInt(99));


// Binary Tree
const bt = new BTree(randArr);

// Print tree
bt.prettyPrint();

// Check if tree is balanced
printBalance(bt.isBalanced());

// Pre-Order Traversal
console.log('\nPre-Order:');
bt.preOrderForEach(val => process.stdout.write(`${val}, `));
console.log();

// In Order Traversal
console.log('\nIn Order:');
bt.inOrderForEach(val => process.stdout.write(`${val}, `));
console.log();

// Post-Order Traversal
console.log('\nPost-Order:');
bt.postOrderForEach(val => process.stdout.write(`${val}, `));
console.log();

// Level Order Traversal
console.log('\nLevel Order:');
bt.levelOrderForEach(val => process.stdout.write(`${val}, `));
console.log();

// Insert Elements
bt.insert(100);
bt.insert(519);
bt.insert(215093);

// Check if tree is balanced (again)
printBalance(bt.isBalanced());
console.log();

// Tree is out of wack; rebalance it
bt.rebalance();

// Confirm tree is balanced
printBalance(bt.isBalanced());
console.log();

// 2 time traversal; just for fun :)
console.log('\nPre-Order:');
bt.preOrderForEach(val => process.stdout.write(`${val}, `));
console.log();

console.log('\nIn Order:');
bt.inOrderForEach(val => process.stdout.write(`${val}, `));
console.log();

console.log('\nPost-Order:');
bt.postOrderForEach(val => process.stdout.write(`${val}, `));
console.log();

console.log('\nLevel Order:');
bt.levelOrderForEach(val => process.stdout.write(`${val}, `));
console.log();
