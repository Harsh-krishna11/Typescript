//classes in typescript
// class Person {
//     name: string;
//     age: number;
//     constructor(name: string, age?: number) {
//         this.name = name;
//         this.age = age || 0;
//     }

//     greet(): string {
//         return `Hello, my name is ${this.name} and I am ${this.age} years old.`;
//     }
// }

// const person1 = new Person("Kanha", 20);
// console.log(person1.greet());
// console.log(person1.name);
// const person2 = new Person("Radha");
// console.log(person2.greet());
// console.log(person2.age);

//access modifiers
// class Person {
//     public name: string;
//     private age: number;
//     protected address: string;
//     constructor(name: string, age: number, address: string) {
//       this.name = name;
//       this.age = age;
//       this.address = address;
//     }
    
//     greet(): string {
//       return `Hello, my name is ${this.name} and I am ${this.age} years old.`;  // can access private member
//     }

//     getAge(): number {
//         return this.age;
//     }
//   }
    
//   const person1 = new Person("Kanha", 20, "methura");
//   console.log(person1.greet());
//   console.log(person1.name);
// //   console.log(person1.age);   //error because age is private
// //   console.log(person1.address);   //error because address is protected
  
//   class Employee extends Person {
//     constructor(name: string, age: number, address: string) {
//       super(name, age, address);
//     }
//     greet(): string {
//       return `Hello, I am employee ${this.name} living at ${this.address}.`;  //can access protected member
//     }
//   }
  
//   const employee1 = new Employee("Kanha", 20, "vrindavan");
//   console.log(employee1.greet());
//   console.log(employee1.name);
//   console.log(employee1.age);   //error because age is private
//   console.log(employee1.address);   //error because address is protected



//parameter properties

// class Person {
//     constructor(public name: string, private age: number) {
//     }
//   }

//   const person1 = new Person("Kanha", 20);
//   console.log(person1.name);
//   // console.log(person1.age); //error because age is private


//readonly modifier
// class Person {
//     readonly name: string;
//     constructor(name: string) {
//       this.name = name;
//     }
//   }
  
//   const person1 = new Person("Kanha");
//   console.log(person1.name);
//   // person1.name = "Radha"; //error because name is readonly


//getter and setter with validation
// class Person {
//     private _age: number;
//     constructor(age: number) {
//         this._age = age;
//     }
//     get age(): number {
//       return this._age;
//     }
//     set age(value: number) {
//       if (value < 0) {
//         throw new Error("Age cannot be negative");
//       }
//       this._age = value;
//     }
//   }
  
//   const person1 = new Person(10);
//   person1.age = 20;
//   console.log(person1.age);


  //inheritance example
//   class Animal {
//     constructor(public name: string , private age: number){
//         this.name = name;
//         this.age = age;
//     }
//     speak(): string {
//       return "I am an animal";
//     }
//   }
  
//   class Dog extends Animal {
//     constructor(name: string = "Dog",age: number = 5,public breed: string = "Labrador") {
//         super(name,age);
//         this.breed = breed;
//     }
//     speak(): string {
//       return "Woof! Woof!";
//     }
//   }
  

// const dog = new Dog("Buddy",3,"Beagle");
// console.log(dog.speak());



//overriding example
// class Animal {
//     speak(): string {
//       return "I am an animal";
//     }
//   }
  
//   class Dog extends Animal {
//     speak(): string {
//       return "Woof! Woof!";
//     }
//   }
  
//   const dog = new Dog();
//   console.log(dog.speak());


//overloading example
// class Calculator {
//     add(a: number, b: number): number;
//     add(a: string, b: string): string;
//     add(a: any, b: any): any {
//       if (typeof a === "string" && typeof b === "string") {
//         return a + b;
//       }
//       return a + b;
//     }
//   }
  
//   const calculator = new Calculator();
//   console.log(calculator.add(1, 2));
//   console.log(calculator.add("1", "2"));


//static properties and methods
// class MathUtil {
//     static PI: number = 3.14;
//     static add(a: number, b: number): number {
//       return a + b;
//     }
//   }

//   static properties and methods can be accessed without creating an instance of the class
//   static methods can only access static properties and other static methods
//   static properties and methods cannot access instance properties and methods

//   console.log(MathUtil.PI);
//   console.log(MathUtil.add(1, 2));


//abstract classes

// Can have default methods
// Cannot be instantiated
// Used for inheritance

// abstract class Shape {
//     abstract volume(a:number,b:number,c:number): number;
//     abstract perimeter(a:number,b:number,c:number): number;
//   }

//   class cuboid extends Shape {
//     volume(a: number, b: number, c: number): number {
//       return a * b * c;
//     }
//     perimeter(a: number, b: number, c: number): number {
//       return 2 * (a + b + c);
//     }
//   }


//   const cuboid1 = new cuboid();
//   console.log(cuboid1.volume(1, 2, 3));
//   console.log(cuboid1.perimeter(1, 2, 3));


//interfaces with classes
// interface Greetable {
//     greet(): string;
//   }
  
//   class Person implements Greetable {
//     constructor(public name: string) {}
//     // constructor(name: string) {} without public keyword we have to declare name property
//     // constructor(public name: string) {
//     //     this.name = name;
//     // }
  
//     greet(): string {
//       return "Hello, " + this.name;
//     }
//   }
  
//   const person1 = new Person("Kanha");
//   console.log(person1.greet());



// interface and extends together with classes
// interface CanBark {
//   bark(): void;
// }

// class Animal {
//   constructor(public name: string) {}

//   eat() {
//     console.log(this.name + " is eating.");
//   }
// }

// class Dog extends Animal implements CanBark {
//   constructor(name: string, public breed: string) {
//     super(name); // calling parent class constructor
//   }

//   bark() {
//     console.log(this.name + " says: Woof!");
//   }
// }

// const d = new Dog("Tommy", "German Shepherd");

// d.eat();   
// d.bark();  
// console.log(d.breed);



//private constructors
// class Singleton {
//     private static instance: Singleton;
//     private constructor() {}
//     public static getInstance(): Singleton {
//       if (!Singleton.instance) {
//         Singleton.instance = new Singleton();
//       }
//       return Singleton.instance;
//     }
//   }
  
//   const singleton = Singleton.getInstance();
//   console.log(singleton);


//private fields and methods
// class Counter {
//     #count: number = 0; // private field
//     increment() {
//       this.#count++;
//     }
//     getCount() {
//       return this.#count;
//     }
//   }
  
//   const counter = new Counter();
//   counter.increment();
//   console.log(counter.getCount());   


//class as type
// class Point {
//   constructor(public x: number, public y: number) {}

//   display() {
//     console.log(`Point is (${this.x}, ${this.y})`);
//   }
// }

// const p: Point = new Point(10, 20);
// p.display();


//generic classes
// class Box<T> {
//     private contents: T;
//     constructor(contents: T) {
//       this.contents = contents;
//     }
//     getContents(): T {
//       return this.contents;
//     }
//   }
  
//   const box = new Box<string>("Hello");
//   console.log(box.getContents());    


//generic classes with multiple type parameters
// class Pair<K, V> {
//     private key: K;
//     private value: V;
//     constructor(key: K, value: V) {
//       this.key = key;
//       this.value = value;
//     }
//     getKey(): K {
//       return this.key;
//     }
//     getValue(): V {
//       return this.value;
//     }
//   }
  
//   const pair = new Pair<number, string>(1, "Hello");
//   console.log(pair.getKey());   
//   console.log(pair.getValue());


//polymorphism with classes

// class A { greet() { console.log("Hello A"); } }
// class B extends A { greet() { console.log("Hello B"); } }

// function greetAll(obj: A) {
//   obj.greet(); // behavior changes by object
// }

// greetAll(new A());
// greetAll(new B());
// Output:
// Hello A
// Hello B


//multiple inheritance with interfaces and classes
// interface CanRun {
//   run(): void;
// }

// interface CanJump {
//   jump(): void;
// }

// class Athlete implements CanRun, CanJump {
//   run() { console.log("Running"); }
//   jump() { console.log("Jumping"); }
// }


