// function mathops1(a: number, b: number): number {
//     return a + b;
// }

// console.log(mathops1(10, 20));


// //function expression
// const divide = function (a: number, b: number): number {
//     return a / b;
// }

// console.log(divide(10, 20));


// //arrow function
// const add12 = (a: number, b: number): number => {
//     return a + b;
// }

// console.log(add12(10, 20));


// function greet(username:string,greeting?:string):string{
//     if(!greeting){
//         greeting = "hello";
//     }
//     return greeting?`${greeting} ${username}`:`hello ${username}`;
//     return greeting + " " + username;
//     return `${greeting?greeting:"hello"} ${username}`;
// }

// function greet(username:string,greeting:string="hello"):string{
//     return `${greeting} ${username}`;
// }

// greet("kanha","hello");
// console.log(greet("kanha ji"));


//function overloading
// function add(a: number, b: number): number;
// function add(a: string, b: string): string;

// function add(a: any, b: any): any {
//   return a + b;
// }

// console.log(add(10, 20));      // 30
// console.log(add("Hello, ", "Kanha")); // "Hello, Kanha"


// function greet(name: string): string;
// function greet(name: string, age: number): string;

// function greet(name: string, age?: number): string {
//   if (age) {
//     return `Hello ${name}, you are ${age}`;
//   } else {
//     return `Hello ${name}`;
//   }
// }

// console.log(greet("Kanha"));       // Hello Kanha
// console.log(greet("Kanha", 20));   // Hello Kanha, you are 20


// function getLength(obj: string): number;
// function getLength(obj: any[]): number;

// function getLength(obj: any): number {
//   return obj.length;
// }
// console.log(getLength("Kanha"));      // 5
// console.log(getLength([1, 2, 3, 4])); // 4


///////////////////////////////////
// interface Combiner {
//   (a: string, b: string): string;
//   (a: number, b: number): number;
// }

// const combine: Combiner = (a: any, b: any) => a + b;

// console.log(combine(10, 20)); // 30
// console.log(combine("A", "B")); // "AB"


////////////////////////////////////////////////
// function destroy(name:string , ...items:string[]):string{
//     return `${name} destroyed ${items.join(",")}`
// }

// // console.log(destroy("kanha","item1","item2","item3"));


// function sum(numbers: number[]): number {
//     return numbers.reduce((acc, val) => acc + val, 0);
// }

// console.log(sum([1, 2, 3, 4]));

// function sum1(...numbers: number[]): number {
//     return numbers.reduce((acc, val) => acc + val, 0);
// }

// console.log(sum1(1, 2, 3, 4));


function multiplyBy(factor: number) {
  return (num: number) => num * factor;
}
const double = multiplyBy(2);
console.log(double(5)); // 10


interface Product {
    price: number;
    quantity: number;
}

function calculateTotal(products: Product[]): number {
    return products.reduce((total, product) => total + product.price * product.quantity, 0);
  }
  
  const cart: Product[] = [
    { price: 10, quantity: 2 },
    { price: 20, quantity: 3 },
    { price: 30, quantity: 1 },
  ];
  
  const total = calculateTotal(cart);
  console.log(total);