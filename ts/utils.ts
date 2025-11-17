export function add2numbers(a: number, b: number): number {
    return a + b;
}

export const PI = 3.14;


export class Caluclator{
    add(a:number,b:number):number{
        return a+b;
    }
    divide(a:number,b:number):number{
        return a/b;
    }
}

//default export

export default function logprint(name:string){
    console.log(name);
}