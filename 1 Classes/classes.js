// A class is a blueprint for creating objects with shared properties and methods.
// It helps organize code and reuse logic in a cleaner way.

class Animal {
  constructor(name, type) {
    this.name = name;
    this.type = type;
  }

  describe() {
    console.log(`${this.name} is a ${this.type}`);
  }
}

const dog = new Animal("Buddy", "Dog");
dog.describe(); 
