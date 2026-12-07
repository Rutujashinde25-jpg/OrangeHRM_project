let myfruitset = new Set(["apple", "banana", "mango", "orange", "grapes"]);
myfruitset.add("kiwi");
myfruitset.add("papaya");
myfruitset.delete("banana");

console.log(myfruitset.has("banana")); // false
console.log(myfruitset);

const myMap = new Map();
myMap.set("name", "Ganesh");
myMap.set("emp_id", 30);
myMap.set("age", 25);

console.log([...myMap.keys()]); // [ 'name', 'emp_id', 'age' ]

myMap.forEach((value, key) => {
    console.log(`Key is ${key} and value is ${value}`);
});