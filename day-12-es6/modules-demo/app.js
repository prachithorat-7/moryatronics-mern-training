// Import Student class and default function
import welcome, { Student } from "./user.js";

// Import utility functions
import {
    calculateAverage,
    displayStudents,
    getUniqueCities,
    addStudent
} from "./utils.js";

// Display welcome message
console.log(welcome());

// Create student objects
let students = [
    new Student("Prachi", 22, "Pune", 85),
    new Student("Rahul", 23, "Mumbai", 90),
    new Student("Amit", 22, "Pune", 78)
];

// Display student details
console.log("Student Details:");

console.log(displayStudents(students));

// Calculate average marks
console.log("Average Marks:");

console.log(calculateAverage(students));

// Display unique cities
console.log("Unique Cities:");

console.log(getUniqueCities(students));

// Add a new student
const newStudent = new Student(
    "Sneha",
    21,
    "Nashik",
    92
);

students = addStudent(students, newStudent);

console.log("After Adding New Student:");

console.log(displayStudents(students));

// Update student marks using setter
students[0].studentMarks = 95;

console.log("Updated Student Marks:");

console.log(students[0].marks);

// Demonstrate Map
const studentMap = new Map();

students.forEach(student => {
    studentMap.set(student.name, student.marks);
});

console.log("Student Map:");

console.log(studentMap);

// Demonstrate Set
const uniqueNames = new Set(
    students.map(student => student.name)
);

console.log("Unique Student Names:");

console.log(uniqueNames);
