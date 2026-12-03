interface User {
  id: number;
  name: string;
}

interface Product {
  id: number;
  title: string;
  price: number;
}

interface Entity {
  id: number;
}

interface Customer {
  id: number;
  fullName: string;
  location: string;
}

class UserRepository{
    private _users: User[] = [];
    save(user: User) {
        this.users.push(user);
    }

    get users() {
        return this._users;
    }
}

// const userRepository = new UserRepository();
// userRepository.save({ id: 1, name: "Omer Salim" });
// userRepository.save({ id: 2, name: "Najeeb" });
// console.log(userRepository.users)

class ProductRepository {
    private static _products: Product[] = [];

    static save(product: Product) {
        this._products.push(product)
    }

    static get products() {
        return this._products;
    }
}

// ProductRepository.save({ id: 1, title: "laptop", price: 100})
// ProductRepository.save({ id: 2, title: "mobile", price: 50 })

// console.log(ProductRepository.products);

class Repository<T> {
  protected _objects: T[] = [];
  save(object: T) {
    this._objects.push(object);
  }

  get objects() {
    return this._objects;
  }
}

class SearchableRepository<T extends Entity> extends Repository<T> {
  findById(id: number) {
    return this._objects.find((obj) => (obj.id = id));
  }

  find(property: keyof T, value: string | number) {
    return this._objects.find((obj) => obj[property] === value);
  }
}

const userRepository = new SearchableRepository<User>();
userRepository.save({ id: 1, name: "Omer" });
userRepository.save({ id: 2, name: "Salim" });
userRepository.save({ id: 3, name: "Lima" });
userRepository.save({ id: 4, name: "Musawer" });
console.log(userRepository.objects);
console.log(userRepository.findById(1));
console.log(userRepository.find("name", "Musawer"));

const productRepository = new SearchableRepository<Product>();
productRepository.save({ id: 1, title: "laptop", price: 500 });
console.log(productRepository.objects);
console.log(productRepository.findById(1));

class CustomerRepository extends Repository<Customer> {
  getByLocation(location: string): Customer | undefined {
    return this._objects.find((customer) => (customer.location = location));
  }
}

const customerRepository = new CustomerRepository();
customerRepository.save({ id: 1, fullName: "Omer Mohmand", location: "Kabul"});
console.log(customerRepository.getByLocation("Kabul"));

function typeOf<T>(value: T): string {
  return typeof value;
}

console.log(typeOf(123));
console.log(typeOf("Omer"));
console.log(typeOf(true));

// OR

class TypeUtils {
  static typeOf<T>(value: T): string {
    return typeof value;
  }
}

console.log(TypeUtils.typeOf(true));

class KeyValue<K extends string, V> {
  constructor(
    public key: K,
    public value: V,
  ) {}

  get() {
    return `${this.key} : ${this.value}`;
  }
}

const pair = new KeyValue("id", 1);
console.log(pair.get());

interface HTTPResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

const userResponse: HTTPResponse<User> = {
  success: true,
  message: "User response",
  data: { id: 1, name: "Omer" },
};

const productResponse: HTTPResponse<Product> = {
  success: true,
  message: "Product response",
  data: { id: 1, title: "laptop", price: 100 },
};

interface Result<T> {
  success: boolean;
  message: string;
  data: T
}

function fetchResult(url: string) {
  const result: Result<User> | null = null;
  return result;
}

type Client = {
  id: number;
  name: string;
}

type ClientReadOnly = {
  readonly [K in keyof Client]: Client[K]
}

const client: ClientReadOnly = {
  id: 1,
  name: "omer",
};
// client.id = 2
console.log(client);

function typeOF(value: keyof Client) {
  console.log(value);
}

