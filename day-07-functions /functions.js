// Function expressions
console.log("----- Function Expressions -----");
const add = function(a, b) {
    console.log(a + b);
};

add(10, 20);

//Arrow functions
console.log("-----Arrow Functions-----");
const multiply = (a, b) => {
    return a * b;
};

console.log(multiply(5, 4));

// single expression
console.log("-----single expression-----");

const square = num => num * num;

console.log(square(5));

// Default and rest parameters
// 1. Default parameters
console.log("----- Default parameters-----");

function welcome(name = "Guest") {
    console.log("Welcome " + name);
}

welcome("Prachi");
welcome();

// 2.Rest parameters
console.log("-----Rest parameters-----");

function calculateTotal(...numbers) {
    let total = 0;

    for (let num of numbers) {
        total += num;
    }

    return total;
}

console.log(calculateTotal(10, 20, 30, 40));

// 3. return values
console.log("-----return values-----");

function add1(a, b) {
    return a + b;
}

let result = add1(10, 20);

console.log(result);

//  scope in JavaScript
// 1.Global scope
console.log("-----Global scope-----");

let college = "PCCOER";

function showCollege() {
    console.log(college);
}

showCollege();
console.log(college);

// 2.Function scope
console.log("-----Function scope-----");

function studentDetails() {
    let name = "Prachi";

    console.log(name);
}

studentDetails();

// This will give an error
//console.log(name);

// 3.Block scope
console.log("-----Block scope-----");

if (true) {
    let age = 22;
    const city = "Pune";

    console.log(age);
    console.log(city);
}

// Error: age is not accessible here
//console.log(age);

// 4.hoisting
console.log("-----hoisting-----");

console.log(a);

var a = 10;

//console.log(c);
//let c = 20;

greet1();

function greet1() {
    console.log("Hello!");
}

// Understand closures
console.log("-----Closures -----");

function outerFunction() {

    let count = 0;

    function innerFunction() {
        count++;
        console.log(count);
    }

    return innerFunction;
}

const counter1 = outerFunction();

counter1();
counter1();
counter1();

// Build a counter using closure
console.log("----- Counter using closure -----");

function createCounter() {

    let count = 0;

    return function() {
        count++;
        return count;
    };
}

const counter = createCounter();

console.log(counter());
console.log(counter());
console.log(counter());
console.log(counter());
console.log(counter());

// Understand callback functions
console.log("-----Callback functions-----");

function greet(name, callback) {

    console.log("Hello " + name);

    callback();
}

function sayBye() {
    console.log("Goodbye!");
}

greet("Prachi", sayBye);
