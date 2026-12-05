const LinkedList = require("./linked-list");
const { HashMap, hash } = require("./hashmap");

const list = new LinkedList();
/*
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
*/


// Hash Map
const map = new HashMap();

// add entry to map
map.set('apples', 17);

// get entry from map
console.log(map.get('apples')); // 17

// check if map has key
console.log(map.has('apples')); // true
console.log(map.has('bananas')); // false

// remove item
console.log(map.remove('apples')); // true

// clear all items
map.clear();

// make hash map from object
const map2 = HashMap.fromObject({
    'apples': 17,
    'bananas': 19,
    'carrots': 25
});

// get keys
console.log(map2.keys()); // [apples, bananas, carrots]

// get values
console.log(map2.values()); // [17, 19, 25]

// get entries
console.log(map2.entries()); // [[apples, 17], [bananas, 19], [carrots, 25]]

// extend map

map2.extend(HashMap.fromObject({
    'grapes': 31,
    'lemons': 4
}));

// copy map
const map3 = map2.copy();

// get length
console.log(map3.length()); // should be 5
console.log(map3.toString());
