// Destructuring is a way to unpack values from arrays or objects into variables.

const person = {
  name: "John",
  age: 20,
  city: "Lagos"
};

// Object destructuring
const { name, age } = person;
console.log(`Name: ${name}, Age: ${age}`);

// Array destructuring
const fruits = ["apple", "banana", "orange"];
const [first, second] = fruits;

console.log(`First: ${first}, Second: ${second}`);
