// JavaScript arrays have methods like map, filter, and reduce to work with data easily.

const numbers = [1, 2, 3, 4, 5];

// map: creates a new array by modifying each item
const squared = numbers.map(n => n * n);
console.log("Squared:", squared); // [1, 4, 9, 16, 25]

// filter: keeps only the items that match a condition
const even = numbers.filter(n => n % 2 === 0);
console.log("Even numbers:", even); // [2, 4]

// reduce: combines all items into one value
const total = numbers.reduce((sum, n) => sum + n, 0);
console.log("Sum:", total); // 15
