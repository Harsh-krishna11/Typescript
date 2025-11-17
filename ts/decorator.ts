function Logger(constructor: Function) {
  console.log("Class Created:", constructor.name);
}

@Logger
class User {
    constructor(public name:string){}
}

const p = new User("kanha");
console.log(p);


//method decorator 
// (target: Object, methodName: string, descriptor: PropertyDescriptor)


function LogMethod12(target: Object, propertyKey: string, descriptor: PropertyDescriptor) {
    const original = descriptor.value;

    descriptor.value = function (...args: any[]) {
      console.log(`Called ${propertyKey} with`, args);
      return original.apply(this, args);
    };
  };


class Calculator {
  @LogMethod12
  add(a: number, b: number) {
    return a + b;
  }
}

const ab = new Calculator().add(5, 10);
console.log(ab);

//accessor & property decorators

function ReadOnly(target:any,propertyKey:string){
    Object.defineProperty(target,propertyKey,{
        writable:false
    });
}

class cars{
    @ReadOnly
    brand:string = 'kanha';
}

const mycar = new cars();