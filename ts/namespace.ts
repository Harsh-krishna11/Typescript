namespace Geometry{
    export const PI=3.14;
    export class Calc{
        area(length:number,width:number):number{
            return length*width;
        }
    }

    export function area(radius:number):number{
        return Math.PI*radius*radius;
    }
}

console.log(Geometry.PI)
console.log(Geometry.area(3));
const a = new Geometry.Calc();
console.log(a.area(2,3));


namespace shape{
    export namespace circle{
        export const PI = 3.1527;
    }
}


namespace Company {
  export namespace HR {
    export class Employee {
      name: string;
      constructor(name: string) {
        this.name = name;
      }
    }
  }
}

const emp = new Company.HR.Employee("Harsh");
console.log(emp.name);