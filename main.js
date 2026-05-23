import HashMap from "./hash.js";

const test = new HashMap();

// Step 3: Populate hash map
test.set("apple", "red");
test.set("banana", "yellow");
test.set("carrot", "orange");
test.set("dog", "brown");
test.set("elephant", "gray");
test.set("frog", "green");
test.set("grape", "purple");
test.set("hat", "black");
test.set("ice cream", "white");
test.set("jacket", "blue");
test.set("kite", "pink");
test.set("lion", "golden");

// Step 4: Check load level is at 0.75
console.log("--- Step 4: Load Level at 0.75 ---");
console.log("Count:", test.count);
console.log("Capacity:", test.capacity);
console.log("Load level:", test.count / test.capacity);
console.log("Pass:", test.count / test.capacity === 0.75);

// Step 5: Overwrite existing nodes, length and capacity should stay the same
console.log("\n--- Step 5: Overwrite Existing Nodes ---");
const lengthBefore = test.length();
const capacityBefore = test.capacity;

test.set("apple", "green");
test.set("banana", "brown");
test.set("carrot", "yellow");

console.log("Length before:", lengthBefore);
console.log("Length after:", test.length());
console.log("Length unchanged:", lengthBefore === test.length());
console.log("Capacity before:", capacityBefore);
console.log("Capacity after:", test.capacity);
console.log("Capacity unchanged:", capacityBefore === test.capacity);
console.log("apple is now:", test.get("apple")); // green
console.log("banana is now:", test.get("banana")); // brown
console.log("carrot is now:", test.get("carrot")); // yellow

// Step 6: Trigger growth by exceeding load factor
console.log("\n--- Step 6: Trigger Growth ---");
test.set("moon", "silver");
console.log("New count:", test.count);
console.log("New capacity:", test.capacity);
console.log("New load level:", test.count / test.capacity);
console.log("Capacity doubled:", test.capacity === 32);

// Step 7: Load levels should drop well below load factor
console.log("\n--- Step 7: Load Level After Growth ---");
console.log("Load level:", test.count / test.capacity);
console.log("Below load factor:", test.count / test.capacity < test.loadFactor);

// Step 8: Overwrite nodes in expanded hash map
console.log("\n--- Step 8: Overwrite After Expansion ---");
const lengthAfterGrowth = test.length();
const capacityAfterGrowth = test.capacity;

test.set("dog", "white");
test.set("elephant", "black");
test.set("moon", "gold");

console.log("Length unchanged:", lengthAfterGrowth === test.length());
console.log("Capacity unchanged:", capacityAfterGrowth === test.capacity);
console.log("dog is now:", test.get("dog")); // white
console.log("elephant is now:", test.get("elephant")); // black
console.log("moon is now:", test.get("moon")); // gold

// Step 9: Test all other methods
console.log("\n--- Step 9: Testing All Methods ---");

// get
console.log("get(grape):", test.get("grape")); // purple
console.log("get(unknown):", test.get("unknown")); // null

// has
console.log("has(hat):", test.has("hat")); // true
console.log("has(unknown):", test.has("unknown")); // false

// remove
console.log("remove(kite):", test.remove("kite")); // true
console.log("remove(unknown):", test.remove("unknown")); // false
console.log("has(kite) after remove:", test.has("kite")); // false

// length
console.log("length():", test.length());

// keys
console.log("keys():", test.keys());

// values
console.log("values():", test.values());

// entries
console.log("entries():", test.entries());

// clear
test.clear();
console.log("After clear - length():", test.length()); // 0
console.log("After clear - count:", test.count); // 0
console.log("After clear - keys():", test.keys()); // []
