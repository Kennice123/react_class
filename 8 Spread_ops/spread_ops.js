// Spread operator is used to expand arrays or objects into individual elements.

const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5];

console.log("Combined Array:", arr2); // [1, 2, 3, 4, 5]

const obj1 = { a: 1, b: 2 };
const obj2 = { ...obj1, c: 3 };

console.log("Combined Object:", obj2); // { a: 1, b: 2, c: 3 }
