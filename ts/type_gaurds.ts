//type guards
//alow to chack the type of a variable at runtime
//helps to ensure type safety


//typeof guard
function padLeft(value: string, padding: string | number) {
  if (typeof padding === "number") {
    return " ".repeat(padding) + value;
  } else {
    return padding + value;
  }
}


class Cat {
  meow() {
    console.log("Meow!");
  }
}

class Dog {
    bark() {
      console.log("Woof!");
    }
}

function makeSound(animal: Cat | Dog) {
  if (animal instanceof Cat) {
    animal.meow();
  } else {
    animal.bark();
  }
}

const myCat = new Cat();
makeSound(myCat); // Meow!
const myDog = new Dog();
makeSound(myDog); // Woof!



//custom type guard
interface Fish {
  swim(): void;
}

interface Bird {
    fly(): void;
}

function isFish(pet: Fish | Bird): pet is Fish {
  return (pet as Fish).swim !== undefined;
}

function move1(pet: Fish | Bird) {
    if (isFish(pet)) {
        pet.swim();
    } else {
        pet.fly();
    }
}