# Data Structures


## Overview
This repository contains implementations of fundamental data structures in JavaScript.


## Structure
- `src/linked-list.js`: Doubly linked list
- 'src/hashmap.js': Hash map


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


// Hash Map
const map = new HashMap();

// add entry to map
map.set('apples', 17);

// get entry from map
map.get('apples'); // 17

// check if map has key
map.has('apples'); // true
map.has('bananas'); // false

// remove item
map.remove('apples'); // true

// clear all items
map.clear();

// make hash map from object
const map2 = HashMap.fromObject({
    'apples': 17,
    'bananas': 19,
    'carrots': 25
});

// get keys
map2.keys(); // [apples, bananas, carrots]

// get values
map2.values(); // [17, 19, 25]

// get entries
map2.entries(); // [[apples, 17], [bananas, 19], [carrots, 25]]

// extend map
map2.extend(HashMap.fromObject({ 
    'grapes': 31, 
    'lemons': 4 
}));

// copy map
const map3 = map2.copy();

// get length
map3.length() // 5
```

