// 1️. Generic function
// Returns the first element of an array
function getFirstElement<M>(arr: M[]): M | undefined {
  return arr[0];
}
const firstNumber = getFirstElement<number>([10, 20, 30]);
const firstString = getFirstElement<string>(["Aman", "Rahul"]);
console.log(firstNumber);
console.log(firstString);



// 2️. Interface with optional and readonly fields
interface User {
  readonly id: number;   // cannot be changed
  name: string;
  email?: string;        // optional
}
const user: User = {
  id: 1,
  name: "Aman"
};
//user.id = 2; //Error
console.log("user id :", user.id);



// 3️. Function demonstrating type narrowing
function printValue(value: string | number) {
  if (typeof value === "string") {
    console.log(value.toUpperCase()); // string narrowed
  } else {
    console.log(value + 1);    // number narrowed
  }
}
printValue("aman");
printValue(100);



// 4️. Type using Pick or Omit
// Pick example
type UserPreview = Pick<User, "name" | "email">;

const previewUser: UserPreview = {

  name: "Aman",
  email: "aman@gmail.com"
  
};
console.log(previewUser);

// Omit example
type CreateUser = Omit<User, "email">;
const newUser: CreateUser = {
  id:1,
  name: "Rahul",
};
console.log(newUser.id);



// 5️. Enum representing user roles
enum UserRole {
  Admin = "ADMIN",
  User = "USER",
  Guest = "GUEST"
}
const role = UserRole.Admin;
console.log(role);


const arr = () => {
  console.log("Hello");
}


