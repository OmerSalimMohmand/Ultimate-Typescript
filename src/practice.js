"use strict";
class UserRepository {
    _users = [];
    save(user) {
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
    static _products = [];
    static save(product) {
        this._products.push(product);
    }
    static get products() {
        return this._products;
    }
}
// ProductRepository.save({ id: 1, title: "laptop", price: 100})
// ProductRepository.save({ id: 2, title: "mobile", price: 50 })
// console.log(ProductRepository.products);
class Repository {
    _objects = [];
    save(object) {
        this._objects.push(object);
    }
    get objects() {
        return this._objects;
    }
}
class SearchableRepository extends Repository {
    findById(id) {
        return this._objects.find((obj) => (obj.id = id));
    }
    find(property, value) {
        return this._objects.find((obj) => obj[property] === value);
    }
}
const userRepository = new SearchableRepository();
userRepository.save({ id: 1, name: "Omer" });
userRepository.save({ id: 2, name: "Salim" });
userRepository.save({ id: 3, name: "Lima" });
userRepository.save({ id: 4, name: "Musawer" });
console.log(userRepository.objects);
console.log(userRepository.findById(1));
console.log(userRepository.find("name", "Musawer"));
const productRepository = new SearchableRepository();
productRepository.save({ id: 1, title: "laptop", price: 500 });
console.log(productRepository.objects);
console.log(productRepository.findById(1));
class CustomerRepository extends Repository {
    getByLocation(location) {
        return this._objects.find((customer) => (customer.location = location));
    }
}
const customerRepository = new CustomerRepository();
customerRepository.save({ id: 1, fullName: "Omer Mohmand", location: "Kabul" });
console.log(customerRepository.getByLocation("Kabul"));
function typeOf(value) {
    return typeof value;
}
console.log(typeOf(123));
console.log(typeOf("Omer"));
console.log(typeOf(true));
// OR
class TypeUtils {
    static typeOf(value) {
        return typeof value;
    }
}
console.log(TypeUtils.typeOf(true));
class KeyValue {
    key;
    value;
    constructor(key, value) {
        this.key = key;
        this.value = value;
    }
    get() {
        return `${this.key} : ${this.value}`;
    }
}
const pair = new KeyValue("id", 1);
console.log(pair.get());
const userResponse = {
    success: true,
    message: "User response",
    data: { id: 1, name: "Omer" },
};
const productResponse = {
    success: true,
    message: "Product response",
    data: { id: 1, title: "laptop", price: 100 },
};
function fetchResult(url) {
    const result = null;
    return result;
}
const client = {
    id: 1,
    name: "omer",
};
// client.id = 2
console.log(client);
function typeOF(value) {
    console.log(value);
}
