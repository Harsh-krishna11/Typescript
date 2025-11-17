import logprint, { add2numbers } from "./utils";
console.log("Sum:", add2numbers(5, 10));


import * as Utils from "./utils";
console.log("Sum:", Utils.add2numbers(5, 10));

const calc = new Utils.Caluclator();
console.log(calc.add(2,3));

logprint("harsh")