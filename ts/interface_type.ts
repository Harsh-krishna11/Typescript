//type inference
let username = "kanha"; //automatically inferred as string

//type assertion
// let username1: any = "kanha" as string;
// let username1: any = "kanha";
// console.log(username1);
// let username2 = username1 as string;
// let username3 = username1 as string;
// let username4 = <string>username1;
// let strlen:number = username.length;
// let strlen1: number = username3.length;

// let len:number = username1.length;
// console.log(strlen);

//union types
// let id: string | number;
// let id: string | number = "100";
// id = 100;
// id = true; //error

// function add(a: number | string, b: number | string) {
//     if (typeof a === "string" || typeof b === "string") {
//         return `${a}${b}`;
//     }
//     return a + b;
// }

//type narrowing
// let username4 = "kanha";
// username4 = 100;
// function getUsername(username: string | number) {
//     if (typeof username === "string") {
//         console.log(username.toLocaleUpperCase());
//     }
//     if (typeof username === "number") {
//         console.log(username);
//     }
// }

//literal types
// let id1: 100 | 200 | 300 = 100;
// id1 = 200;
// id1 = 300;
// id1 = 400;

//interfaces

interface machine{
    name: string,
    price: number,
    warn?:number   //optional  
}

//only key values defined in interface can be used
let machine1: machine = {
    name: "machine1",
    price: 1000,
    warn: 900
}
console.log(machine1);
machine1.name = "machine2";
// machine1.price = "2000"; error as cannot chage the type
// machine1.id = 1000; error as id is not defined in interface
console.log(machine1);

// interface User{
//     readonly name: string,  //readonly property
//     name: string,
//     age: number,
//     greet(): void,
//     display(): void,
//     getUsername(): string ,
//     hobbies: string[],
//     address: {
//         street: string,
//         city: string,
//         state: string
//     }
// }

// const user: User = {
//     name: "kanha",
//     age: 20,
//     greet() {
//         console.log("hello");
//     },
//     display() {
//         console.log(this.name);
//     },
//     getUsername() {
//         return this.name;
//     },
//     hobbies: ["cricket", "football"],
//     address: {
//         street: "kanha",
//         city: "kanha",
//         state: "kanha"
//     }
// }

// console.log(user.hobbies[0]);
// console.log(user.address.city);
// console.log(user.getUsername());
// user.greet();

// interface Address {
//   street: string;
//   city: string;
//   state: string;
// }

// interface User {
//   name: string;
//   age: number;
//   hobbies: string[];
//   address: Address;
// }

// const user: User = {
//   name: "John",
//   age: 30,
//   hobbies: ["reading", "coding"],
//   address: {
//     street: "123 Main St",
//     city: "New York",
//     state: "NY",
//   },
// };

//////////////////////////////////////////////
// interface User {
//   name: string;
//   age: number;
//   greet: () => void;
//   add: (a: number, b: number) => number;
// }

// function addNumbers(this: User, a: number, b: number): number {
//     console.log(this.name);
//     return a + b;
//   }

// function greet(this: User) {
//     console.log(this.name);
//     console.log("hi");
// }

// let user: User = {
//     name: "kanha",
//     age: 20,
//     greet: greet,
//     add: addNumbers,
// };

// user.greet();
// user.add(10, 20);

// let user2: User = {
//     name: "john",
//     age: 25,
//     greet: greet,
//     add: addNumbers,
// };
// user2.greet();
// user2.add(30, 40);

///////////////////////////////////////////////
// interface User {
//   name: string;
//   age: number;
//   greet(): void;                       // ✅ method syntax
//   add(a: number, b: number): number;   // ✅ method syntax
// }

// function addNumbers(this: User, a: number, b: number): number {
//   console.log(this.name);
//   return a + b;
// }

// function greet(this: User) {
//   console.log(this.name);
//   console.log("hi");
// }

// let user: User = {
//   name: "kanha",
//   age: 20,
//   greet,
//   add: addNumbers,
// };

// let user2: User = {
//   name: "john",
//   age: 25,
//   greet,
//   add: addNumbers,
// };

// user.greet();
// user.add(10, 20);

// user2.greet();
// user2.add(30, 40);

// const g = user.greet;


////////////////////////////////

// interface User1 {
//     name: string,
//     age: number,
//     displayUser(): void,
//     hobbies: string[],
//     address: {
//         street: string,
//         city: string,
//         state: string
//     },
//     greet(): void
// }  

// function displayUser(user: User1) {
//     console.log(user.name);
//     console.log(user.age);
//     console.log(user.hobbies[0]);
//     console.log(user.address.city);
// }

// function greet(){
//     console.log("hello");
// }

// const user1: User1 = {
//     name: "kanha",
//     age: 20,
//     displayUser() {
//         console.log(this.name);
//     },
//     hobbies: ["cricket", "football"],
//     address: {
//         street: "kanha",
//         city: "kanha",
//         state: "kanha"
//     },
//     greet,
// }

// console.log(user1);
// displayUser(user1);
// user1.displayUser(); // Outputs: kanha
// user1.greet();


// interface User1 {
//     name: string;
//     age: number;
//     displayUser(user: User1): void; // ← changed to accept a User1 parameter
//     hobbies: string[];
//     address: {
//         street: string;
//         city: string;
//         state: string;
//     };
// }

// const user1: User1 = {
//     name: "kanha",
//     age: 20,
//     displayUser(user) {
//         console.log(user.name); // using parameter instead of this.name
//     },
//     hobbies: ["cricket", "football"],
//     address: {
//         street: "kanha",
//         city: "kanha",
//         state: "kanha"
//     }
// };

// user1.displayUser(user1); 




// interface User3{
//     name: string,
//     age: number,
//     displayUser(): () => void,
//     hobbies: string[],
//     address: {
//         street: string,
//         city: string,
//         state: string
//     }
// }

// const user3: User3 = {
//     name: "kanha",
//     age: 20,
//     displayUser() {
//         return () => {
//             console.log(this.name);
//         }
//     },
//     hobbies: ["cricket", "football"],
//     address: {
//         street: "kanha",
//         city: "kanha",
//         state: "kanha"
//     }
// }

////////////////////////

// interface Person {
//   name: string;
//   age: number;
// }

// interface Employee extends Person {
//   salary: number;
//   department: string;
// }

// const emp: Employee = {
//   name: "Kanha",
//   age: 22,
//   salary: 50000,
//   department: "IT"
// };
// console.log(emp);
/////////////////////////////


// interface MathOperation {
//     (a: number, b: number): number;
// }

// const add: (a: number, b: number) => number = (a, b) => a + b;
// console.log(add(10, 20));

// const add:MathOperation = (a: number, b: number): number => a + b;
// console.log(add(10, 20));

// const add: MathOperation = (a, b) => a + b;
// const subtract: MathOperation = (a, b) => a - b;
// const multiply: MathOperation = (a, b) => a * b;
// const divide: MathOperation = (a, b) => a / b;

// console.log(add(10, 20));
// console.log(subtract(10, 20));
// console.log(multiply(10, 20));
// console.log(divide(10, 20));


//type alis

// type UserId = string;
// const userId : UserId = "100";


// type person = {
//     name: string;
//     age: number;
// }

// let person1: person = {
//     name: "kanha",
//     age: 20
// } 

// type ID = string | number;
// let id: ID = "100";
// id = 100;
// id = "100";


// type GreetFn = (name: string) => string;

// const greet: GreetFn = (name) => `Hello ${name}`;

// console.log(greet("Kanha")); // "Hello Kanha"

///////////////////////////////

// interface StringDictionary {
//   [key: string]: string;
// }

// const colors: StringDictionary = {
//   red: "#FF0000",
//   green: "#00FF00"
// };
// console.log(colors.red); // "#FF0000"
// console.log(colors["green"]); // "#00FF00"


///////////////////
// interface User {
//   name: string;
// }
// interface User {
//   age: number;
// }

// const u: User = {
//   name: "Harsh",
//   age: 22
// };
// console.log(u);
  
////////////////////////////////////////
// interface Shape {
//   area(): number;
// }

// class Circle implements Shape {
//   constructor(private radius: number) {}
//   area() {
//     return Math.PI * this.radius * this.radius;
//   }
// }

// const c1 = new Circle(5);
// console.log(c1.area()); // ✅ Works fine


/////////////////
//interface vs type

// type AliasName = TypeDefinition

// interface InterfaceName {
//     // TypeDefinition
// }

// interface person3{
//     name: string,
//     age: number
// }

// interface Customer extends person3{
//     address: string
// }

// let mycustomer: Customer = {
//     name: "kanha",
//     age: 20,
//     address: "kanha"
// }

//it possible to add etra property again
// interface person3{
//     address: string
// }

// let mycustomer: person3 = {
//     name: "kanha",
//     age: 20,
//     address: "kanha"
// }


// type vehicle = {
//     make: string,
//     model: string
// }


//& denotes intersection to append
// type car = vehicle & {
//     year: number
// }

// let mycar: car = {
//     make: "honda",
//     model: "civic",
//     year: 2020
// }


//cannot redefine  ---error duplicate but interface can be merged
// type vehicle = {
//     year: number
// }



type MathOperation1 = (a: number, b: number) => number;
const add1: MathOperation1 = (a, b) => a + b;
console.log(add1(10, 20));

type status = "active" | "inactive";
const status1: status = "active";

type tree = {
   value: number,
   children:tree[]
}


let t:tree = {
    value: 1,
    children: [
        {
            value: 2,
            children: [{
                value: 4,
                children: []
            }]
        },
        {
            value: 3,
            children: []
        }
    ]
}

console.log(t);


let config : {server:string;port:number} & {secure:boolean} = {
    server:"localhost",
    port:8080,
    secure:true
}