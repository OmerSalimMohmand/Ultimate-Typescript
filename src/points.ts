// Points mainly from Newer TS versions:

// as const — Const Assertions
const grades = ["A", "B", "C"] as const;
// grades.push('D') // Error

// satisfies — Satisfies Operator
interface User {
  id: number;
  name: string;
}

const user1 = {
  id: 1,
  name: "Omer",
} satisfies {
  id: number;
  name: string;
};

const user2 = {
  id: 2,
  name: "Lima",
} satisfies User;

// JavaScript Private Class Fields
class Person {
  #id: number;
  constructor() {
    this.#id = 1;
  }
}

// Control Flow Analysis and Type Narrowing
function echo(value: string | null) {
  if (!value) return;
  return value.toUpperCase();
}

console.log(echo("Omer"));

// Template Literal Types
type myEvent = `on${string}`;
const clickEvent: myEvent = "onClick";

// Compile-time constant enums
const enum Size {
  Small = "a",
  Medium = "b",
  Large = "c",
}

const mySize: Size = Size.Medium;
console.log(mySize);
