console.log("Hello from Node.js!");
console.log("My first JavaScript Program");

// Variable
// 1. let
console.log
let name = "Prachi";
console.log(name);
name = "Priya";
console.log(name);

// 2. const 
console.log("-----Const Variable-----");
const age = 22; 
console.log(age);

// 3. var
console.log("-----Var Variable-----");
var city = "Pune";
console.log(city);
city = "Mumbai";
console.log(city);

// Practice 

let studentName = "Prachi";
const college = "PCCOER";
var course = "Computer Engineering";

console.log(studentName);
console.log(college);
console.log(course);    

// Data Types in JavaScript

console.log("-----Data Types in JavaScript-----");
//1. String

let Name = "Prachi";
let City = "Pune";

console.log(Name);
console.log(City);

// 2. Number
console.log("-----Number Data Type-----");
let age1 = 22;
let marks = 85.5;

console.log(age1);
console.log(marks);

// 3. Boolean
console.log("-----Boolean Data Type-----");
let isStudent = true;
let isWorking = false;

console.log(isStudent);
console.log(isWorking);

// 4. Null
console.log("-----Null Data Type-----");

let address1 = null;

console.log(address1);

// 5. Undefined
console.log("-----Undefined Data Type-----");

let phoneNumber;

console.log(phoneNumber);

// 6. Object
console.log("-----Object Data Type-----");

let student = {
    name: "Prachi",
    age: 22,
    city: "Pune"
};

console.log(student);
console.log(student.name);
console.log(student.age);

// 7.typeof 
console.log("-----Typeof Operator-----");

console.log(typeof "Prachi");
console.log(typeof 22);
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof { name: "Prachi" });

// JavaScript Operators
console.log("-----JavaScript Operators-----");

// 1. Arithmetic Operators
console.log("-----Arithmetic Operators-----");

let a = 10;
let b = 5;

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);
console.log(a ** 2);

// 2. Comparison Operators
console.log("-----Comparison Operators-----");

let x = 20;
let y = 10;

console.log(x > y);
console.log(x < y);
console.log(x >= y);
console.log(x === y);
console.log(x !== y);

// 3. Logical Operators 
console.log("-----Logical Operators-----");

let age2 = 22;
let hasID = true;

console.log(age >= 18 && hasID);
console.log(age >= 18 || hasID);
console.log(!hasID);

// 4. Compare == vs ===
console.log("-----Compare == vs ===-----");

console.log(10 == "10");
console.log(10 === "10");

// 5. Template Literals
console.log("-----withoutTemplate Literals-----"); 

let name3 = "Prachi";
let age3 = 22;

console.log("My name is " + name3 + " and my age is " + age3);

console.log("-----withTemplate Literals-----");

let name4 = "Prachi";
let age4 = 22;  

console.log(`My name is ${name4} and my age is ${age4}`);

// Type Conversion
console.log("-----Type Conversion-----");

// 1. convert String to Number
console.log("-----String to Number-----");

let value = "100";

let result = Number(value);

console.log(result);
console.log(typeof result);

// 2. convert Number to String
console.log("-----Number to String-----");

let age5 = 22;

let result1 = String(age5);

console.log(result1);
console.log(typeof result1);

// 3. convert to Boolean
console.log("-----Convert to Boolean-----");

console.log(Boolean(1));
console.log(Boolean(0));
console.log(Boolean(""));
console.log(Boolean("Hello"));

// 20 JavaScript exercises
console

// 1. Print name, age, and city 
console.log("-----Print name, age, and city-----");
let name6 = "Prachi";
let age6 = 22;
let city6 = "Pune";

console.log(name6);
console.log(age6);
console.log(city6);

// 2. Declare variables using let, const and var.
console.log("-----Declare variables using let, const and var-----");

let course1 = "MERN Stack";
const country1 = "India";
var college1 = "PCCOER";

console.log(course1);
console.log(country1);
console.log(college1);

// 3. Check the data type of different values.
console.log("-----Check the data type of different values-----");

console.log(typeof "Hello");
console.log(typeof 100);
console.log(typeof true);
console.log(typeof null);
console.log(typeof undefined);

// 4. Create a student object.
console.log("-----Create a student object-----");

let student1 = {
    name: "Prachi",
    age: 22,
    course: "MERN Stack"
};

console.log(student1);
console.log(student1.name);

// 5. Swap two variables.
console.log("-----Swap two variables-----");
let p = 10;
let q = 20;

let temp = p;
p = q;
q = temp;

console.log("p =", p);
console.log("q =", q);

// 6. Add two numbers.
console.log("-----Add two numbers-----");
let j = 10;
let k = 20;

console.log(j + k);

//7. Calculate the area of a rectangle.
console.log("-----Calculate the area of a rectangle-----");
let length = 10;
let width = 5;

let area = length * width;

console.log("Area =", area);

//8. Calculate the average of three numbers.
console.log("-----Calculate the average of three numbers-----");
let r = 80;
let s = 90;
let t = 70;

let average = (r + s + t) / 3;

console.log("Average =", average);

// 9. Find the remainder of two numbers.
console.log("-----Find the remainder of two numbers-----");
let l = 25;
let m = 4;

console.log("Remainder =", l % m);

// 10. Calculate simple interest.
console.log("-----Calculate simple interest-----");
let w = 10000;
let e = 5;
let u = 2;

let interest = (w * e * u) / 100;

console.log("Simple Interest =", interest);

//11. Check whether two numbers are equal.
console.log("-----Check whether two numbers are equal-----");
let o = 10;
let h = 10;

console.log(o === h);

//12. Check whether a person is eligible to vote.
console.log("-----Check whether a person is eligible to vote-----");
let age7 = 22;

console.log(age7 >= 18);

// 13. Check whether a number is greater than 50.
console.log("-----Check whether a number is greater than 50-----");
let number = 75;

console.log(number > 50);

//14. Use AND operator.
console.log("-----Use AND operator-----");
let Age = 22;
let hasID1 = true;

console.log(Age >= 18 && hasID1 === true);

//15. Use OR operator.
console.log("----- OR Operator ------");
let hasJavaKnowledge = true;
let hasPythonKnowledge = false;

console.log(hasJavaKnowledge || hasPythonKnowledge);

//16. Print your introduction using template literals.
console.log("----- Introduction using template literals -----");
let name7 = "Prachi";
let course7 = "MERN Stack";
let city7 = "Pune";

console.log(`My name is ${name7}. I am learning ${course7} in ${city7}.`);

//17. Convert a string into a number.
console.log("-----String into Number -----");
let value1 = "500";

let result2 = Number(value1);

console.log(result2);
console.log(typeof result2);

//18. Convert a number into a string.
console.log("-----number into String------");
let number1 = 100;

let result3 = String(number1);

console.log(result3);
console.log(typeof result3);

// 19. Convert values into Boolean.
console.log("----- values into Boolean -----");
console.log(Boolean(0));
console.log(Boolean(1));
console.log(Boolean(""));
console.log(Boolean("JavaScript"));

//20. Calculate the total price using template literals.
console.log("------Calculate the total price using template literals------");
let product8 = "Laptop";
let price8 = 45000;
let quantity = 2;

let total = price8 * quantity;

console.log(`Product: ${product8}`);
console.log(`Price: ${price8}`);
console.log(`Quantity: ${quantity}`);
console.log(`Total Amount: ${total}`);
