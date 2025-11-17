"use strict";
let valtup = [1, "kanha", true];
console.log(valtup[0]);
console.log(valtup[1]);
console.log(valtup[2]);
let respose = [200, "ok"];
console.log(respose[0]);
console.log(respose[1]);
var Colors;
(function (Colors) {
    Colors[Colors["Red"] = 0] = "Red";
    Colors[Colors["Green"] = 1] = "Green";
    Colors[Colors["Blue"] = 2] = "Blue";
})(Colors || (Colors = {}));
console.log(Colors.Red);
console.log(Colors.Green);
console.log(Colors.Blue);
var Colors1;
(function (Colors1) {
    Colors1[Colors1["Red"] = 1] = "Red";
    Colors1[Colors1["Green"] = 2] = "Green";
    Colors1[Colors1["Blue"] = 3] = "Blue";
})(Colors1 || (Colors1 = {}));
console.log(Colors1.Red);
console.log(Colors1.Green);
console.log(Colors1.Blue);
var Colors2;
(function (Colors2) {
    Colors2["Red"] = "red";
    Colors2["Green"] = "green";
    Colors2["Blue"] = "blue";
})(Colors2 || (Colors2 = {}));
console.log(Colors2.Red);
console.log(Colors2.Green);
console.log(Colors2.Blue);
let color = Colors2.Green;
console.log(color);
console.log("green");
//# sourceMappingURL=index.js.map