// 1️. Generic function
// Returns the first element of an array
function getFirstElement(arr) {
    return arr[0];
}
var firstNumber = getFirstElement([10, 20, 30]);
var firstString = getFirstElement(["Aman", "Rahul"]);
console.log(firstNumber);
console.log(firstString);
var user = {
    id: 1,
    name: "Aman"
};
//user.id = 2; //Error
console.log("user id :", user.id);
// 3️. Function demonstrating type narrowing
function printValue(value) {
    if (typeof value === "string") {
        console.log(value.toUpperCase()); // string narrowed
    }
    else {
        console.log(value + 1); // number narrowed
    }
}
printValue("aman");
printValue(100);
var previewUser = {
    name: "Aman",
    email: "aman@gmail.com"
};
console.log(previewUser);
var newUser = {
    id: 1,
    name: "Rahul",
};
console.log(newUser.id);
// 5️. Enum representing user roles
var UserRole;
(function (UserRole) {
    UserRole["Admin"] = "ADMIN";
    UserRole["User"] = "USER";
    UserRole["Guest"] = "GUEST";
})(UserRole || (UserRole = {}));
var role = UserRole.Admin;
console.log(role);
