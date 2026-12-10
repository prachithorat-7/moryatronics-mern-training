console.log("========== DAY 08: ARRAYS AND ARRAY METHODS ==========");

const fruits = ["Apple", "Banana", "Mango"];

console.log(fruits);
console.log(fruits[0]); // Apple
console.log(fruits[1]); // Banana
console.log(fruits.length); // 3

// A. Basic array methods
// 1. push() – Add an element at the end
console.log("-----Push()-----");

// Example 1
let fruits1 = ["Apple", "Banana"];
fruits1.push("Mango");
console.log(fruits1);

// Example 2
let numbers1 = [10, 20];
numbers1.push(30, 40);
console.log(numbers1);

// 2. pop() – Remove the last element
console.log("-----pop() -----");

// Example 1
let fruits2 = ["Apple", "Banana", "Mango"];
fruits2.pop();
console.log(fruits2);

// Example 2
let numbers2 = [10, 20, 30];
let removed2 = numbers2.pop();
console.log("Removed:", removed2);
console.log(numbers2);

// 3. shift() – Remove the first element
console.log("-----3. shift() – Remove the first element");

// Example 1
let fruits3 = ["Apple", "Banana", "Mango"];
fruits3.shift();
console.log(fruits3);

// Example 2
let numbers3 = [10, 20, 30];
let removed3 = numbers3.shift();
console.log("Removed:", removed3);
console.log(numbers3);

//4. unshift() – Add an element at the beginning
console.log("-----4. unshift() – Add an element at the beginning-----");

// Example 1
let fruits4 = ["Banana", "Mango"];
fruits4.unshift("Apple");
console.log(fruits4);

// Example 2
let numbers4 = [30, 40];
numbers4.unshift(10, 20);
console.log(numbers4);

// 5. slice() – Extract elements without changing the original array
console.log("-----5. slice() – Extract elements without changing the original array-----");

// Example 1
let numbers5 = [10, 20, 30, 40, 50];
let result = numbers5.slice(1, 4);
console.log(result);

// Example 2
let fruits5 = ["Apple", "Banana", "Mango", "Orange"];
let result5 = fruits5.slice(2);
console.log(result5);

// 6. splice() – Add, remove, or replace elements
console.log("-----6. splice() – Add, remove, or replace elements-----");

// Example 1: Remove elements
let numbers6 = [10, 20, 30, 40];
numbers6.splice(1, 2);
console.log(numbers6);

// Example 2: Add elements
let fruits6 = ["Apple", "Mango"];
fruits6.splice(1, 0, "Banana", "Orange");
console.log(fruits6);

// 7. indexOf() – Find the index of an element
console.log("-----7. indexOf() – Find the index of an element-----");

// Example 1
let fruits7 = ["Apple", "Banana", "Mango"];
console.log(fruits7.indexOf("Banana"));

// Example 2
let numbers7 = [10, 20, 30, 20];
console.log(numbers7.indexOf(20));
console.log(numbers7.indexOf(50)); // -1

// 8. includes() – Check whether an element exists
console.log("-----8. includes() – Check whether an element exists-----");

// Example 1
let fruits8 = ["Apple", "Banana", "Mango"];
console.log(fruits8.includes("Apple"));

// Example 2
let numbers8 = [10, 20, 30];
console.log(numbers8.includes(50));

// B. Modern array methods
// 9. forEach() – Execute a function for each element
console.log("-----9. forEach() – Execute a function for each element-----");

// Example 1
let fruits9 = ["Apple", "Banana", "Mango"];

fruits9.forEach(function(fruit9) {
    console.log(fruit9);
});

// Example 2
let numbers9 = [10, 20, 30];

numbers9.forEach((num, index) => {
    console.log(index, num);
});

// 10. map() – Create a new array by transforming elements
console.log("-----10. map() – Create a new array by transforming elements-----");

// Example 1: Double numbers
let numbers10 = [1, 2, 3, 4];

let doubled = numbers10.map(num => num * 2);
console.log(doubled);

// Example 2: Convert names to uppercase
let names10 = ["prachi", "rahul", "amit"];

let upperNames10 = names10.map(name10 => name10.toUpperCase());
console.log(upperNames10);

// 11. filter() – Return elements matching a condition
console.log("-----11. filter() – Return elements matching a condition-----");

// Example 1: Find even numbers
let numbers11 = [1, 2, 3, 4, 5, 6];

let evenNumbers11 = numbers11.filter(num => num % 2 === 0);
console.log(evenNumbers11);

// Example 2: Find adults
let ages = [15, 22, 17, 25, 30];

let adults = ages.filter(age => age >= 18);
console.log(adults);

// 12. reduce() – Reduce an array to a single value
console.log("-----12. reduce() – Reduce an array to a single value-----");

// Example 1: Calculate sum
let numbers12 = [10, 20, 30, 40];

let sum = numbers12.reduce((total, num) => total + num, 0);
console.log("Sum:", sum);

// Example 2: Calculate product
let values12 = [2, 3, 4];

let product = values12.reduce((total, num) => total * num, 1);
console.log("Product:", product);

//13. find() – Return the first matching element
console.log("-----13. find() – Return the first matching element-----");

// Example 1
let numbers13 = [10, 25, 30, 45];

let result13 = numbers13.find(num => num > 20);
console.log(result13);

// Example 2
let employees = [
    { name: "Prachi", salary: 25000 },
    { name: "Ramesh", salary: 35000 },
    { name: "Atul", salary: 45000 }
];

let employee = employees.find(emp => emp.salary > 30000);
console.log(employee);

// 14. findIndex() – Return the index of the first matching element
console.log("-----14. findIndex() – Return the index of the first matching element-----");

// Example 1
let numbers14 = [10, 20, 30, 40];

let index = numbers14.findIndex(num => num > 25);
console.log(index);

// Example 2
let fruits14 = ["Apple", "Banana", "Mango"];

let fruitIndex = fruits14.findIndex(fruit => fruit === "Mango");
console.log(fruitIndex);

// 15. some() – Check if at least one element matches a condition
console.log("-----15. some() – Check if at least one element matches a condition-----");

// Example 1
let numbers15 = [1, 3, 5, 8];

console.log(numbers15.some(num => num % 2 === 0));

// Example 2
let ages15 = [12, 15, 22, 16];

console.log(ages15.some(age15 => age15 >= 18));

// 16. every() – Check if all elements match a condition
console.log("-----16. every() – Check if all elements match a condition-----");

// Example 1
let numbers16 = [2, 4, 6, 8];

console.log(numbers16.every(num => num % 2 === 0));

// Example 2
let ages16 = [20, 25, 30, 35];

console.log(ages16.every(age16 => age16 >= 18));

// 17. sort() – Sort array elements
console.log("-----17. sort() – Sort array elements-----");

// Example 1: Sort numbers in ascending order
let numbers17 = [40, 10, 30, 20];

numbers17.sort((a, b) => a - b);
console.log(numbers17);

// Example 2: Sort names alphabetically
let names17 = ["Ramesh", "Amit", "Prachi"];

names17.sort();
console.lo

// 18. flat() – Convert nested arrays into a single-level array
console.log("-----18. flat() -----");

// Example 1
let numbers = [1, 2, [3, 4], 5];

console.log(numbers.flat());

// Example 2
let values = [1, [2, [3, 4]]];

console.log(values.flat(2));

// C. Spread operator with arrays
// 19. Spread operator (...) – Expand array elements
console.log("-----19. Spread operator (...) – Expand array elements-----");

// Example 1: Copy an array
let original = [10, 20, 30];

let copied = [...original];

console.log(copied);

// Example 2: Combine two arrays
let fruits19 = ["Apple", "Banana"];
let vegetables19 = ["Potato", "Tomato"];

let combined = [...fruits19, ...vegetables19];

console.log(combined);
