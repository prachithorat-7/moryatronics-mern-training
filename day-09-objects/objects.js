// 1. Object literal

const student = {
    name: "Prachi",
    age: 22,
    course: "Computer Engineering",
    city: "Pune"
};

// Dot notation
console.log(student.name);
console.log(student.age);

// Bracket notation
console.log(student["course"]);
console.log(student["city"]);

// Update object property
student.age = 23;

console.log(student);

// 2. Object methods and this

const employee = {
    name: "Ramesh",
    salary: 30000,

    displayDetails: function () {
        console.log("Name: " + this.name);
        console.log("Salary: " + this.salary);
    }
};

employee.displayDetails();

// 3. Object methods

const product = {
    name: "Laptop",
    price: 50000,
    brand: "HP"
};

// Get all keys
console.log(Object.keys(product));

// Get all values
console.log(Object.values(product));

// Get key-value pairs
console.log(Object.entries(product));

// Object.assign()
const newProduct = Object.assign({}, product, {
    price: 45000
});

console.log(newProduct);

// 4. Object destructuring

const person = {
    name: "Prachi",
    age: 22,
    city: "Pune"
};

// Basic destructuring
const { name, age, city } = person;

console.log(name);
console.log(age);
console.log(city);

// Renaming variables
const { name: studentName } = person;

console.log(studentName);

// Default values
const { country = "India" } = person;

console.log(country);

// 5. Array destructuring

const colors = ["Red", "Green", "Blue"];

const [first, second, third] = colors;

console.log(first);
console.log(second);
console.log(third);

// Default value
const [a, b, c, d = "Yellow"] = colors;

console.log(d);

// 6. Spread operator

const user = {
    name: "Prachi",
    age: 22
};

// Copy object
const userCopy = { ...user };

console.log(userCopy);

// Add new properties
const updatedUser = {
    ...user,
    city: "Pune",
    age: 23
};

console.log(updatedUser);

// 7. Rest operator

const studentDetails = {
    name: "Prachi",
    age: 22,
    course: "CSE",
    city: "Pune"
};

const { name: sName, ...otherDetails } = studentDetails;

console.log(sName);
console.log(otherDetails);

// 8. Optional chaining

const userDetails = {
    name: "Prachi",
    address: {
        city: "Pune"
    }
};

console.log(userDetails.address?.city);

console.log(userDetails.contact?.phone);

// 9. Nullish coalescing

let username = null;

let displayName = username ?? "Guest";

console.log(displayName);

let age1 = 0;

let userAge = age1 ?? 18;

console.log(userAge);

// 10. JSON methods

const studentData = {
    name: "Prachi",
    age: 22,
    course: "CSE"
};

// Convert object into JSON string
const jsonData = JSON.stringify(studentData);

console.log(jsonData);
console.log(typeof jsonData);

// Convert JSON string into object
const originalData = JSON.parse(jsonData);

console.log(originalData);
console.log(originalData.name);
