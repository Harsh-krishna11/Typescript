//index signature

interface stringArray{
    [index:number]:string;
}


let myArray:stringArray = ["kanha","harsh","mohit"];

console.log(myArray[0]);
console.log(myArray[1]);
console.log(myArray[2]);


interface stringDict{
    [key:string]:string;
}

let myDict:stringDict = {
    name:"kanha",
    city:"rewari",
    country:"india"
};