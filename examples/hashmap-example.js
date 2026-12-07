const { HashMap } = require("../src/hashmap.js");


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