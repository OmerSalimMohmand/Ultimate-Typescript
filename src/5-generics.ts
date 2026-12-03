// Generic classes:

class KeyValuePair<K, V> {
  constructor(
    public key: K,
    public value: V,
  ) {}
}

let pair = new KeyValuePair<number, string>(1, "a");
pair.value.toUpperCase(); // Intellisense pops up all number methods for key and string methods for value here.

let pair2 = new KeyValuePair("isActive", true); // Compiler infers the types of key and value as string and boolean respectively.

// Generic functions:

function wrapInArray<T>(value: T) {
  return [value];
}

let numbers = wrapInArray(1);

//OR
class ArrayUtils {
  static wrapInArray<T>(value: T) {
    return [value];
  }
}

let numbers = ArrayUtils.wrapInArray(1);

// A more flexible version just for fun
// function wrapInArray<T>(...value: T[]) {
//   return [...value];
// }
// let numbers = wrapInArray(5, 5, 7);


// Generic Interfaces:
// Suppose we have a website with two end points: one for fetching user data and another for fetching product data.

interface User {
  username: string;
}

interface Product {
  title: string;
}

interface Result<T> {
  data: T | null;
  error: string | null;
}

function fetch<T>(url: string): Result<T> {
  const response: T | null = null; // Simulating a fetch operation
  return { data: response, error: null };
}

const userURL = "http://example.com/api/user";
const productURL = "http://example.com/api/product";

let user = fetch<User>(userURL);
user.data?.username;

let product = fetch<Product>(productURL);
product.data?.title;

// To see how it works in the real life, see the following version:

// async function fetch<T>(url: string): Promise<Result<T>> {
//   try {
//     const response = await fetch(url);
//     const data: T = await response.json();
//     return { data, error: null };
//   } catch (error) {
//     return { data: null, error: (error as Error).message };
//   }
// }


// ApiResponse example:

interface User {
  id: number;
  name: string;
}

interface Product {
  id: number;
  title: string;
  price: number;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

const userResponse: ApiResponse<User> = {
  success: true,
  message: "User fetched successfully",
  data: {
    id: 1,
    name: "Omer",
  },
};

const productResponse: ApiResponse<Product> = {
  success: true,
  message: "Product fetched successfully",
  data: {
    id: 1,
    title: "Laptop",
    price: 1000,
  },
};

// For multiple products:
const productsResponse: ApiResponse<Product[]> = {
  success: true,
  message: "Products fetched successfully",
  data: [
    {
      id: 1,
      title: "Laptop",
      price: 1000,
    },
    {
      id: 2,
      title: "Phone",
      price: 500,
    },
  ],
};

// Generic constraints:

function echo<T extends number | string>(value: T): T {
  return value;
}

function log<T extends { name: "Omer" }>(value: T) { // T extends {name: string} to accept any name string
  console.log(value);
}

echo("abc");
echo(123);
log({ name: "Omer" });
log({ name: "Omer", age: 34 });



interface Person {
  name: string;
}

interface Employee extends Person {
  salary: number;
}

function echo<T extends Person>(value: T): T {
  return value;
}

echo({ name: "Omer" });
echo({ name: "Omer", salary: 1000 }); // valid as it has the shape of Employee interface which has been derived from the Person interface.
echo({ name: "Omer", salary: 1000, age: 123 }); // Still valid because TypeScript uses structural typing. The object still satisfies the shape of the Person interface, so it can be passed to the echo function.

// Similarly with classes:

class Person {
  constructor(public name: string) {}
}

class Employee extends Person {
  constructor(
    name: string,
    public salary: number,
  ) {
    super(name);
  }
}

function echo<T extends Person>(value: T): T {
  return value;
}

echo(new Person("Omer"));
echo(new Employee("Omer", 1000));
echo({ name: "Omer", salary: 1000, age: 123 });

// Generic Inheritance:
// Think of it like inheritance in real life.
// Generic inheritance promotes:
// - Reusability
// - Type safety
// - Cleaner design
// - Less duplicated code

//Example 1: In this example we inherit the specialized UserRepository which fixes the generic type T to User.
// This allows us to create a repository specifically for User objects, while still leveraging the generic functionality provided by the base Repository class.

interface User{
    id: number;
    name: string;
}

interface Product{
    id: number;
    title: string;
}

class Repository<T>{
    save(item: T): void {
        console.log('Saving item:', item);
    }
}

class UserRepository extends Repository<User>{
    findById(id: number): User | null {
        // Simulate finding a user by ID
        return { id, name: 'Alice' };
    }
}

let userRepo = new UserRepository();
userRepo.save({ id: 1, name: 'Alice' });
userRepo.findById(1);

//Example 2: Sometimes we don't want to fix the generic type in the subclass and keeps it generic so it works with different types.

class PaginatedRepository<T> extends Repository<T>{
    getPage(pageNumber: number): T[] {
        // Simulate fetching a page of items
        return [];
    }
}

const userPagedRepo = new PaginatedRepository<User>();
userPagedRepo.save({ id: 2, name: 'Bob' });
userPagedRepo.getPage(1);

const productPagedRepo = new PaginatedRepository<Product>();
productPagedRepo.save({ id: 1, title: 'Product 1' });
productPagedRepo.getPage(1);

// We can also constrain generics when extending them:
interface Entity {
    id: number;
}
class Repository<T extends Entity> {... }

// Example 3: In this example, our type T needs to be constrained to the Entity interface so that we can access the id property in the findById method without any errors.

interface Entity {
  id: number;
  name: string;
}

class Repository<T extends Entity> {
  protected objects: T[] = [];

  save(item: T): void {
    this.objects.push(item);
    console.log("Saving item:", item);
  }

  findById(id: number): T | undefined {
    // Simulate finding an item by name
    return this.objects.find((item) => item.id === id); // item.id gives an error because T is a generic type and we don't know if it has an id property. To fix this, we can constrain T to extend the Entity interface.
  }
}

// Similarly:
class SearchableRepository<T extends Entity> extends Repository<T> {
  findByName(name: string): T | undefined {
    // Simulate finding an item by name
    return this.objects.find((item) => item.name === name); // item.name works if we constrain T to extend the Entity interface. 
  }
}

// Golden Rule:

// Whenever you see:
// class Something<T> extends SomethingElse<T>
// read it in English as:
// "I am inheriting all the behavior of the parent class and I want to keep it generic."

// And whenever you see:
// class Something extends SomethingElse<User>
// read it as:
// "I am inheriting all the behavior of the parent class, but I am specializing it for the User type."


// keyof Operator:
// keyof is a TypeScript operator that takes an object type and produces a string or numeric literal union of its keys.
// It is often used in generic programming to create functions or classes that can work with the properties of an object in a type-safe manner.
interface Entity {
  id: number;
  name: string;
}

interface Product extends Entity {
  price: number;
}

class Repository<T extends Entity> {
  protected objects: T[] = [];

  save(item: T): void {
    this.objects.push(item);
    console.log("Saving item:", item);
  }

  find(property: keyof T, value: unknown): T | undefined { // Remember that keyof T is a TypeScript-only construct that lives only at compile-time and erased at runtime. So we cannot use it to access or log the property of an object at runtime.
    return this.objects.find(obj => obj[property] === value); // obj.property gives error because obj."name" is syntactically incorrect, whereas obj["name"] is correct
  }
}

const productRepository = new Repository<Product>();
productRepository.save({ id: 1, name: "Laptop", price: 999.99 });
productRepository.find("name", "Laptop");
productRepository.find("price", 999.99);
productRepository.find("title", 1); // Error: title is not a key of Product

// const foundUser = productRepository.find("name", "Laptop");
// console.log(foundUser?.["name"]);

//Type Mapping:

interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

interface Product {
  id: number;
  name: string;
  price: number;
}

type ReadOnly<T> = {
  readonly [K in keyof T]: T[K];
};

type Optional<T> = {
  [K in keyof T]?: T[K];
};

type Nullable<T> = {
  [K in keyof T]: T[K] | null;
};

const user: Nullable<User> = {
  id: null,
  name: "Omer",
  email: "omer@gmail.com",
  password: "123",
};

const product: Optional<Product> = {
  name: "Potato",
};

// Utility Types:

let users: Partial<User> = {
  id: 1,
  name: "Omer",
};

let users: Readonly<User> = {
  id: 1,
  name: "Omer",
  email: "omer@gmail.com",
  password: "123"
}

let users: Omit<User, "password"> = {
  id: 1,
  name: "Omer",
  email: "omer@gmail.com",
};

let users: Required<User> = {
  id: 1,
  name: "Omer",
  email: "omersalim@gmail.com", // email is optional in original User type
  password: "123",
};

let users: Pick<User, "id" | "name"> = {
  id: 1,
  name: "Omer",
};

function getUser() {
  return {
    id: 1,
    name: "Omer",
    email: "omersalim@gmail.com",
    password: "123",
  };
}

type User = ReturnType<typeof getUser>; // TypeScript's typeof operator extracts the function signature type of getUser at compile time (e.g., () => { id: number; name: string }).
let user: User = {
  id: 2,
  name: "Omer Salim",
  email: "omer@gmail.com",
  password: "123",
};
// const user: ReturnType<typeof getUser> = ...

type Role = "admin" | "user" | "guest";
type LoggedInRole = Exclude<Role, "guest">;
let userRole: LoggedInRole = "admin";

// Record<K, T>
// Creates an object whose keys all have the same value type.
type Score = Record<string, number>; //Equivalent to index signature: { [key: string]: number; }

let scores: Score = {
  math: 94,
  Physics: 85
}

// type Score = Record<keyof Product, string>;
// const score: Score = {
//   id: "1", // Writing like JSON object format "id": "1" also works.
//   title: "Book",
//   price: "100",
// };

// TS typeof Operator:

//In TypeScript, typeof can be used in a type annotation context (Type Space). It never executes at runtime and produces zero JavaScript code when compiled.
//Instead of returning a string, it extracts the TypeScript type of a JavaScript variable, function, or object so you can reuse it elsewhere.
  // When it runs: Compile-time only (stripped away during compilation).
  // What it takes: A JavaScript variable/value name.
  // What it returns: A TypeScript type.

const defaultUser = {
  id: 1,
  name: "Alex",
  roles: ["admin", "user"]
};

// TS typeof extracts the shape/type of defaultUser:
// { id: number; name: string; roles: string[] }
type User = typeof defaultUser;

const newUser: User = {
  id: 2,
  name: "Sam",
  roles: ["user"]
};

// let newUser: typeof defaultUser = {...
