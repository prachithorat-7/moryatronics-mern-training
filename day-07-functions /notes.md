
# Day 07 - JavaScript Functions, Scope and Closures

## 1. Functions
A function is a reusable block of code used to
perform a specific task.

Types:
- Function declaration
- Function expression
- Arrow function

## 2. Parameters
- Default parameters provide default values.
- Rest parameters accept multiple arguments.
- Return sends a result back from a function.

## 3. Scope
Scope defines where variables can be accessed.

Types:
- Global scope: Accessible throughout its scope.
- Function scope: Accessible inside a function.
- Block scope: Accessible inside a block.

## 4. Hoisting
Hoisting is JavaScript's behavior of processing
declarations before code execution.

- var is initialized as undefined.
- let and const cannot be accessed before declaration.
- Function declarations can be called before declaration.

## 5. Closures

A closure happens when an inner function remembers
variables from its outer function, even after the
outer function has finished executing.

### Example:

function createCounter() {
    let count = 0;

    return function() {
        count++;
        return count;
    };
}

const counter = createCounter();

console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3

### My Understanding:
A closure allows an inner function to remember and
use variables from its outer function. In the counter
example, the count variable is preserved between
function calls. This helps maintain private data.

## 6. Callback Functions

A callback is a function passed as an argument
to another function.

Callbacks are used in:
- Event handling
- Array methods
- Asynchronous programming

## 7. What I Learned
- How to create reusable functions.
- Difference between function types.
- How scope works.
- How hoisting works.
- How closures preserve variables.
- How callback functions work.
