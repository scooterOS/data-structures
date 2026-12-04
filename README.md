# Data Structures


## Overview
This repository contains implementations of fundamental data structures in JavaScript.


## Structure
- `src/linked-list.js`: Doubly linked list


## Usage
```js
// Linked List
const list = new LinkedList();

// insert item at start
list.prepend('left');

// insert item at end
list.append('right');
list.toArray(); // [left, right]

// get first item
list.head(); // left

// get last item
list.tail(); // right

// get size of list
list.size(); // 2

// insert items at index
list.insertAt(1, 'i1', 'i2', 'i3');
list.toArray(); // [left, i1, i2, i3, right]

// check if list contains item
list.contains('i3'); // true
list.contains('i4'); // false

// check for item's index position, (return -1 if missing)
list.findIndex('i3'); // 3
list.findIndex('i4'); // -1

// get item at index
list.at(2);  // i2
list.at(-2); // i3

// pop first item
list.pop();  // left

// pop last item
list.popTail(); // right
list.toArray(); // [i1, i2, i3]

// remove item at index
list.removeAt(1);
list.toArray(); // [i1, i3]

// make linked list from array
const list2 = LinkedList.fromArray(['a', 'b', 'c', 'd']);
list2.toString(); // ( a ) <> ( b ) <> ( c ) <> ( d )
```

