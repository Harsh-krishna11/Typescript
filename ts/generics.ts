//generics


//1.function with generics
// function identity<T>(arg: T): T {
//     return arg;
// }
// console.log(identity<number>(42));
// console.log(identity<string>("Hello, Generics"));
// console.log(identity<boolean>(true));

// function loggingIdentity<T>(arg: T[]): T[] {
//     console.log(arg.length);
//     return arg;
// }

// console.log(loggingIdentity<number>([1, 2, 3, 4]));
// console.log(loggingIdentity<string>(["a", "b", "c"]));


// function pair<A, B>(first: A, second: B) {
//   return { first, second };
// }

// const p = pair("age", 20);
// p = { first: string, second: number }
// console.log(p.first);

//2.generic interfaces

// interface keyValuePair<K, V> {
//   key: K;
//   value: V;
// }

// const kvp1: keyValuePair<string, number> = { key: "name", value: 30 };
// console.log(kvp1.key , kvp1.value);

// interface ApiResponse<T> {
//   success: boolean;
//   data: T;
// }

// const userResponse: ApiResponse<{ name: string }> = {
//   success: true,
//   data: { name: "Harsh" }
// };

// console.log(userResponse.data.name);

// const productResponse: ApiResponse<{ id: number; price: number }> = {
//   success: true,
//   data: { id: 1, price: 100 }
// };

//generic constraints

//   function loggingIdentity1<T extends { length: number }>(arg: T): T {
//     console.log(arg.length);
//     return arg;
//   }

// interface Lengthwise {
//     length: number;
//   }

//   function loggingIdentity<T extends Lengthwise>(arg: T): T {
//     console.log(arg.length);
//     return arg;
//   }

// loggingIdentity("Hello, Generics");
// loggingIdentity({ length: 10, value: 3 });


// interface HasLength {
//   length: number;
// }

// function logLengths<T extends HasLength[]>(items: T) {
//   items.forEach(item => {
//     console.log(item.length);
//   });
// }

// logLengths(["Hello", "World"]); // 5, 5
// logLengths([[1,2], [3,4,5]]);   // 2, 3
// logLengths([{ length: 10 }]);   // 10

//exteds 
// function getProperty<T, K extends keyof T>(obj: T, key: K) {
//   return obj[key];
// }

// const person = { name: "Harsh", age: 21 };

// console.log(getProperty(person, "name"));
// getProperty(person, "age");  // OK
// // getProperty(person, "city"); ❌ Error

// function safeUpdate<T, K extends keyof T>(obj: T, key: K, value: T[K]) {
//   obj[key] = value;
// }

// safeUpdate(person, "name", "Yadav"); // OK
// safeUpdate(person, "age", 22);       // OK
// safeUpdate(person, "age", "22");     // ❌ Error (type mismatch)
// safeUpdate(person, "city", "Delhi"); // ❌ Error


//generic with classes
class Box<T> {
  constructor(public value: T) {}
  getvalue(): T {
    return this.value;
  }
}

const numberBox = new Box(100);   // T = number
console.log(numberBox.getvalue());
const stringBox = new Box("hey"); // T = string
console.log(stringBox.getvalue());

class Stack<T> {
  private items: T[] = [];

  push(item: T): void {
    this.items.push(item);
  }

  pop(): T | undefined {
    return this.items.pop();
  }

    peek(): T | undefined {
    return this.items[this.items.length - 1];
  }

  getSize(): number {
    return this.items.length;
  }

  getItems(): T[] {
    return this.items;
  }
}

const numberStack = new Stack<number>();
numberStack.push(10);
numberStack.push(20);
console.log(numberStack.pop());
console.log(numberStack.peek());
console.log(numberStack.getSize());
console.log(numberStack.getItems());