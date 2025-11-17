//utility types

interface Person {
    name: string;
    age: number;
    address: string;
    phone: string;
}

const Updatedperson = (original: Partial<Person>) => {
    console.log(original);
}

Updatedperson({name:"kanha",age:20});
Updatedperson({address:"rewari"});


type PersonNameAndAge = Partial<Person>;
const person1: PersonNameAndAge = {
    name: "Kanha",
    age: 20
};

//required
type CompletePerson = Required<Person>;
const person2: CompletePerson = {
    name: "Kanha",
    age: 20,
    address: "rewari",
    phone: "1234567890"
};


//readonly
type ReadonlyPerson = Readonly<Person>;
const person3: ReadonlyPerson = {
    name: "Kanha",
    age: 20,
    address: "rewari",
    phone: "1234567890"
};

// person3.age = 21; // Error: Cannot assign to 'age' because it is a read-only property.

//pick
type PersonNameAndPhone = Pick<Person, "name" | "phone">;  //pick only name and phone properties from Person interface
const person4: PersonNameAndPhone = {
    name: "Kanha",
    phone: "1234567890"
};

//omit
type PersonWithoutAddress = Omit<Person, "address">; //omit address property from Person interface
const person5: PersonWithoutAddress = {
    name: "Kanha",
    age: 20,
    phone: "1234567890"
};


//record

// <keyType, valueType>
type PersonRecord = Record<string, Person>; //record type with string keys and Person value
const people: PersonRecord = {
    "person1": { name: "Kanha", age: 20, address: "rewari", phone: "1234567890" },
    "person2": { name: "Harsh", age: 22, address: "delhi", phone: "0987654321" }
};

type role = "admin" | "user" | "guest";
type RolePermissions = Record<role, string[]>; //record type with role keys and string array value
const permissions: RolePermissions = {
    "admin": ["read", "write", "delete"],
    "user": ["read", "write"],
    "guest": ["read"]
};

//pick and omit with generics
function pick<T, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> {
    const result = {} as Pick<T, K>;
    keys.forEach(key => {
        result[key] = obj[key];
    });
    return result;
}

const person6: Person = {
    name: "Kanha",
    age: 20,
    address: "rewari",
    phone: "1234567890"
};
const pickedPerson = pick(person6, ["name", "phone"]);
console.log(pickedPerson); // { name: "Kanha", phone: "1234567890" }


//exculde

type Primitive = string | number | boolean | null | undefined;
type NonNullablePrimitive = Exclude<Primitive, null | undefined>;

const val1: NonNullablePrimitive = "kanha";
const val2: NonNullablePrimitive = 100;
// const val3: NonNullablePrimitive = null; // Error
// const val4: NonNullablePrimitive = undefined; // Error

//extract

type Mixed = string | number | boolean | null | undefined;
type StringAndNumber = Extract<Mixed, string | number>;
const val5: StringAndNumber = "harsh";
const val6: StringAndNumber = 200;
// const val7: StringAndNumber = true; // Error

//nonnullable

type NullableTypes = string | number | null | undefined;
type NonNullableTypes = NonNullable<NullableTypes>;

const val8: NonNullableTypes = "kanha";

//returntype

function getPerson(): Person {
    return {
        name: "Kanha",
        age: 20,
        address: "rewari",
        phone: "1234567890"
    };
}

type PersonReturnType = ReturnType<typeof getPerson>;
const person7: PersonReturnType = getPerson();
console.log(person7);

const person8: PersonReturnType = {
    name: "Harsh",
    age: 22,
    address: "delhi",
    phone: "0987654321"
};

//parameters

function updatePerson(name: string, age: number, address: string): void {
    console.log(`Updating person: ${name}, ${age}, ${address}`);
}

type UpdatePersonParams = Parameters<typeof updatePerson>;
const params: UpdatePersonParams = ["Kanha", 20, "rewari"];
updatePerson(...params);

//constructorparameters

class Employee {
    constructor(public name: string, public age: number, public address: string) {}
}
type EmployeeConstructorParams = ConstructorParameters<typeof Employee>;
const empParams: EmployeeConstructorParams = ["Harsh", 25, "delhi"];
const employee1 = new Employee(...empParams);
console.log(employee1);