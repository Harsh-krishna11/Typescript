// let a:number = 100
// let a = 100
// a = "kanha"
// console.log(a);

// function add(a: number, b: number): number {
//     return a + b;
// }
// a=1
// add(10, 20);

// tsc ts/index.ts -- to convert ts to js

//transpilation  --- .ts  to  .js

//tsc --init -- to create tsconfig.json
//tsc --build -- to build the project based on tsconfig.json

//ts-node ts/index.js -- to run ts file

//data types in typescript
// let num:number = 243_2535_353;
// let num1:bigint = 99999999999999999999999999999999999999999n;

// console.log(num);
// console.log(num1);

// let char: string = "kanha";
// let char1: string = 'kanha';
// let char2: string = `kanha`;

// let bool: boolean = true;
// let bool1: boolean = false;


// let numArray: number[] = [1, 2, 3, 4, 5];
// let numArray1: Array<number> = [1, 2, 3, 4, 5];

// let charArray: string[] = ["a", "b", "c", "d", "e"];
// let charArray1: Array<string> = ["a", "b", "c", "d", "e"];

// let val:undefined = undefined;
// let val1: null = null;
// val1=500 as any; //type assertion

// let obj1: object = {
//     name: "kanha",
//     age: 20
// };

// obj1 = {...obj1, address: "kanha"}; //we can add new property using spread operator as we have donot defined fixed structure for obj1 as for obj2

// let obj2: { name: string, age: number } = {
//     name: "kanha",
//     age: 20
// };

// console.log(obj1);
// console.log(obj2);


// obj2 = {...obj2,id: 1000};   error we cannot add new property as we have already defined it as fixed object as {name:string,age:number}
// obj2 = {...obj2,age: 1000};  //we can change the value of existing property but type should match
// console.log(obj2);

// let obj3 = {...obj2,num1: 1000};


// Tuples = fixed-length arrays with ordered types.
// let valarray : [number, string, boolean] = [1, "kanha", true];


// let a;
// a=100;
// a="kanha";
// a=true;

// let numval : any = 100;
// numval = "kanha";
// numval = true;


// function testanytype(val: any) {
//     console.log(val);
// }

// testanytype("kanha");


// let sym1: symbol = Symbol("kanha");
// let sym2: Symbol = Symbol("kanha");



//array of objects
// let objarr: { name: string, age: number }[] = [
//     {
//         name: "kanha",
//         age: 20
//     },
//     {
//         name: "kanha",
//         age: 20
//     }
// ]

//array of arrays
// let numarr: number[][] = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ]

//array of tuples
// let valarr: [number, string, boolean][] = [
//     [1, "kanha", true],
//     [2, "kanha", true],
//     [3, "kanha", true]
// ]

// let numarr : number[] = [1,2,3,4,5,6,7,8,9];

//loops on array
// for (let i = 0; i < numarr.length; i++) {
//     console.log(numarr[i]);
// }
//foreach loop
// numarr.forEach((val) => {
//     console.log(val);
// })
//for of loop
// for (let val of numarr) {
//     console.log(val);
// }
//for in loop
// for (let val in numarr) {
//     console.log(numarr[val],val);
// }
//some loop
// console.log(numarr.some(x => x > 3));
//every loop
// console.log(numarr.every(x => x % 2 === 0));


// for (let [i,v] of numarr.entries()) console.log(i,v);

// for(let i of numarr.keys()) console.log(i);
// for(let i of numarr.values()) console.log(i);

// charArray.forEach(val=>val.includes("a"));

//tupples in detail

// let valtup : [number, string, boolean] = [1, "kanha", true];
// console.log(valtup[0]);
// console.log(valtup[1]);
// console.log(valtup[2]);

// let respose : [number, string] = [200, "ok"];
// respose.push(0); //drawback of tuple in ts do not do that
// console.log(respose[0]);
// console.log(respose[1]);
// console.log(respose);


//enums
// enum Colors {
//     Red,
//     Green,
//     Blue
// }

// console.log(Colors.Red);
// console.log(Colors.Green);
// console.log(Colors.Blue);

// enum Colors1 {
//     Red = 1,
//     Green = 2,
//     Blue = 3
// }

// console.log(Colors1.Red);
// console.log(Colors1.Green);
// console.log(Colors1.Blue);

enum Colors2 {
    Red = "red",
    Green = "green",
    Blue = "blue"
}

// console.log(Colors2.Red);
// console.log(Colors2.Green);
// console.log(Colors2.Blue);
// console.log(Colors2["Blue"]);


// let color: Colors2 = Colors2.Green;
// console.log(color);

// const enum Colors3 {
//     Red = "red",
//     Green = "green",
//     Blue = "blue"
// }
// console.log(Colors3.Green);

//unknown
// let val: unknown = 100;
// val = "kanha";
// val = true;
// val = [1, 2, 3];
// val = { name: "kanha", age: 20 };

//can only use after checking typeof
// if(typeof val === "string") {
//     console.log(val);
//     console.log(val.toUpperCase());
// }

//never
// const error = (message: string): never => {
//     throw new Error(message);
// }

// function infiniteLoop(): never {
//     while (true) {
//         console.log("kanha");
//     }
// }

// function throwError(message: string): never {
//     throw new Error(message);
// }

//void
// const log = (message: string): void => {
//     console.log(message);
    // return undefined;
    // return void;
// }


