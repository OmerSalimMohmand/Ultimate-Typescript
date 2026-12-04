// //Exercises:

// let song: {
//   title: string;
//   releaseYear: number;
// } = {
//   title: "Song title",
//   releaseYear: 2004, // This property was missing while initializing the object
// };
// __________________________;
// let prices = [100, 200, 300];
// prices[0] = "$100"; // We are trying to store a string in a number array
// __________________________;
// function myFunc(a: number, b: number): number {} // expected to return a number
// __________________________;
// type User = {
//   name: string;
//   age: number;
//   occupation?: string;
// }; // Type alias for users
// let users: User[] = [
//   {
//     name: "John Smith",
//     age: 30,
//     occupation: "Software engineer",
//   },
//   {
//     name: "Kate Müller",
//     age: 28,
//   },
// ];
// __________________________;
// type Bird = {
//   fly: () => void;
// };

// type Fish = {
//   swim: () => void;
// };

// type Pet = Bird | Fish;
// __________________________;
// type DayOfWeek =
//   | "Monday"
//   | "Tuesday"
//   | "Wednesday"
//   | "Thursday"
//   | "Friday"
//   | "Saturday"
//   | "Sunday";
// __________________________;
// function getUser() {
//   return {
//     id: 1,
//     name: "Omer",
//     address: {
//       street: "21750 St",
//       avenue: "93 Ave",
//     },
//   };
// }

// let user = getUser();

// // console.log(user && user.address ? user.address.street : undefined);
// console.log(user?.address?.street); //Simplifying the above line
// __________________________;

// // let x = foo !== null && foo !== undefined ? foo : bar()
// let x = foo ?? bar();
// __________________________;

// let value: unknown = "a";
// console.log(value.toUpperCase());
// //value is declared as an unknown type. In order to call methods on an unknown object,
// // we have to use type narrowing first:

// let value: unknown = "a";
// if (typeof value === "string") console.log(value.toUpperCase());
// __________________________;

// class Logger {
//   constructor(public logFile: string) {}
//   log(message: string) {
//     console.log(`${message} is logged in ${this.logFile} log-file.`);
//   }
// }

// let logger = new Logger("log-file");
// logger.log("log message");
// _________________________;
// class Person {
//   constructor(
//     public firstName: string,
//     public lastName: string,
//   ) {}

//   get fullName() {
//     return `${this.firstName} ${this.lastName}`;
//   }
// }
// _________________________;
// class Employee extends Person {
//   private _salary: number = 0;
//   constructor(firstName: string, lastName: string) {
//     super(firstName, lastName);
//   }

//   set salary(amount: number) {
//     this._salary = amount;
//   }
// }

// let emp = new Employee("Omer Salim", "Mohmand");
// emp.salary = 2000;
// console.log(emp);
// _________________________;
// interface Adress {
//   street: string;
//   city: string;
//   zipCode: number;
// }

// interface Employee {
//   name: string;
//   salary: number;
//   address: Adress;
// }

// let employee: Employee = {
//   name: "John Smith",
//   salary: 50_000,
//   address: {
//     street: "Flinders st",
//     city: "Melbourne",
//     zipCode: 3144,
//   },
// };

// ________________________
// function echo<T>(arg: T): T {
//   return arg;
// }
// console.log(echo(1));
// ________________________
// // interface Person {
// //   name: string;
// // }
// //---T extends Person
// function printName<T extends { name: string }>(obj: T) {
//   console.log(obj.name);
// }

// let person = {
//   name: "Omer",
// };
// printName(person);
// ________________________

// class Entity<T> {
//   constructor(public id: T) {}
// }
// ________________________
// interface User {
//   userId: number;
//   username: string;
// }

// interface searchableUser extends User {
//   find(property: keyof User, value: string): User;
// }
// ________________________
function Sauce(sauce: string) {
  return (constructor: Function) => {
    constructor.prototype.sauce = sauce;
  };
}

@Sauce("pesto")
class Pizza {
  constructor(public name: string) {}
}

let pizza = new Pizza("Veg pizza");

// 1. Direct property access works via prototype inheritance:
console.log((pizza as any).sauce); // Output: "pesto"

// 2. You can inspect the prototype directly:
console.log(Object.getPrototypeOf(pizza)); // Output: { sauce: 'pesto' }

// 3. Check property ownership:
console.log(pizza.hasOwnProperty("sauce")); // false (It's on prototype)
console.log("sauce" in pizza); // true  (Inherited)
