// 1. SyntaxError
// Incorrect syntax
// Example: missing closing bracket

// let number = 10;

// 2. TypeError
// Performing an operation on an invalid data type

let name = "Prachi";

try {
  name.toUpperCase();
  name.push("Hello");
} catch (error) {
  console.log("TypeError:", error.message);
}

// 3. ReferenceError
// Using a variable that is not declared

try {
  console.log(studentName);
} catch (error) {
  console.log("ReferenceError:", error.message);
}
