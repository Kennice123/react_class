// Arrow functions are a shorter way to write functions in JavaScript.
// They are especially useful for simple functions.

const greet = (name) => {
  return `Hello, ${name}`;
};

console.log(greet("Kennice"));

// If the function has one expression, we can remove the curly braces and return keyword
const square = n => n * n;
console.log(square(5)); // 25
