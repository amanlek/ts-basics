// Explicitly typed variables
var username = "Aman";
var age = 22;
var isActive = true;
//TypeScript prevents assigning wrong types, eg: age = "twenty-two"; 
// Error: Type 'string' is not assignable to type 'number'
// 2. Functions with typed parameters and return values
function add(a, b) {
    return a + b;
}
//TypeScript prevents wrong argument types eg: add(10, "5");
// It will show Error, Argument of type 'string' is not assignable to parameter of type 'number'
//3. Function that accepts union types
function printUserId(id) {
    console.log("User ID:", id);
}
printUserId(101);
printUserId("A101");
var user1 = {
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
var users = [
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
var product1 = {
    productId: 101,
    title: "Laptop",
    price: 55000,
    inStock: true
};
var emp1 = {
    empId: 1001,
    name: "Aman",
    role: "Frontend Developer",
    salary: 40000
};
console.log(emp1.salary);
//  TypeScript enforces interface structure, eg: emp1.salary = "forty thousand";
// Error: Type 'string' is not assignable to type 'number'
function multiply(x, y) {
    return x * y;
}
console.log(multiply(12, 3));
// JavaScript would allow this and cause logic bugs, eg: multiply(5, "2");
// TypeScript stops execution at compile-time
// Error: Argument of type 'string' is not assignable to parameter of type 'number'
var names = ["Alice", "Bob"];
var n = names.forEach(function (name) {
    name.toUpperCase(); // TS knows name is string
});
console.log(n);
