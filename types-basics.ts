
// Explicitly typed variables
let username: string = "Aman";
let age: number = 22;
let isActive: boolean = true;  
//TypeScript prevents assigning wrong types, eg: age = "twenty-two"; 
// Error: Type 'string' is not assignable to type 'number'


 // 2. Functions with typed parameters and return values
function add(a: number, b: number): number {
  return a + b;
} 
//TypeScript prevents wrong argument types eg: add(10, "5");
// It will show Error, Argument of type 'string' is not assignable to parameter of type 'number'


 //3. Function that accepts union types
function printUserId(id: number | string): void {
  console.log("User ID:", id);
}
printUserId(101);
printUserId("A101");
// TypeScript blocks invalid union usage. eg: printUserId(true);
// Error: Type 'boolean' is not assignable to type 'string | number'


//4. Typed object representing a User
type User = {
  id: number;
  name: string;
  email: string;
  isVerified: boolean;
};

const user1: User = {
  id: 1,
  name: "Aman",
  email: "aman@gmail.com",
  isVerified: true
};

// TypeScript prevents missing or extra properties
// const user2: User = {
//   id: 2,
//   name: "Raj"
// };
// Error: Property 'email' and 'isVerified' are missing

 //5. Typed array of Users
const users: User[] = [
  {
    id: 1,
    name: "Aman",
    email: "aman@gmail.com",
    isVerified: true 
  },
  {
    id: 2,
    name: "Rahul",
    email: "rahul@gmail.com",
    isVerified: false
  }
];

// TypeScript prevents wrong object structure inside array
// users.push({
//   id: 3,
//   name: "Wrong"
// });
// Error: Missing required properties


//6. Type alias for a Product
type Product = {
  productId: number;
  title: string;
  price: number;
  inStock: boolean;
};

const product1: Product = {
  productId: 101,
  title: "Laptop",
  price: 55000,
  inStock: true
};
// TypeScript prevents incorrect value types, eg: product1.price = "55000";
// Error: Type 'string' is not assignable to type 'number'


 // 7. Interface for an Employee
interface Employee {
  empId: number;
  name: string;
  role: string;
  salary: number;
}

const emp1: Employee = {
  empId: 1001,
  name: "Aman",
  role: "Frontend Developer",
  salary: 40000
};

console.log(emp1.salary);
//  TypeScript enforces interface structure, eg: emp1.salary = "forty thousand";
// Error: Type 'string' is not assignable to type 'number'


function multiply(x: number, y: number): number {
  return x * y;
}
console.log(multiply(12,3));
// JavaScript would allow this and cause logic bugs, eg: multiply(5, "2");
// TypeScript stops execution at compile-time
// Error: Argument of type 'string' is not assignable to parameter of type 'number'




const names: string[] = ["Alice", "Bob"];

const n = names.forEach((name) => {
  name.toUpperCase(); // TS knows name is string
});

console.log(n);