const LinkedList = require("../src/linked-list.js");


const list = new LinkedList();

// insert item at start
list.prepend('left');

// insert item at end
list.append('right');
console.log(list.toArray()); // [left, right]

// get first item
console.log(list.head()); // left

// get last item
console.log(list.tail()); // right

// get size of list
console.log(list.size()); // 2

// insert items at index
list.insertAt(1, 'i1', 'i2', 'i3');
console.log(list.toArray()); // [left, i1, i2, i3, right]

// check if list contains item
console.log(list.contains('i3')); // true
console.log(list.contains('i4')); // false

// check for item's index position, (return -1 if missing)
console.log(list.findIndex('i3')); // 3
console.log(list.findIndex('i4')); // -1

// get item at index
console.log(list.at(2));  // i2
console.log(list.at(-2)); // i3

// pop first item
console.log(list.pop());  // left

// pop last item
console.log(list.popTail()); // right
console.log(list.toArray()); // [i1, i2, i3]

// remove item at index
list.removeAt(1);
console.log(list.toArray()); // [i1, i3]

// make linked list from array
const list2 = LinkedList.fromArray(['a', 'b', 'c', 'd']);
console.log(list2.toString()); // ( a ) <> ( b ) <> ( c ) <> ( d )
