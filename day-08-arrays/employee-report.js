
// Import employee data
const employees = require("./employees.js");

// Check imported data
if (!Array.isArray(employees)) {
    throw new Error("Employees data is not an array. Check employees.js export.");
}

console.log("========== EMPLOYEE REPORT ==========");
console.log("\nTotal Employees:", employees.length);


// 1. AVERAGE SALARY PER DEPARTMENT

console.log("\n1. AVERAGE SALARY PER DEPARTMENT");

const departments = ["IT", "HR", "Finance", "Sales"];

departments.forEach((department) => {

    const departmentEmployees = employees.filter(
        (emp) => emp.department === department
    );

    const totalSalary = departmentEmployees.reduce(
        (total, emp) => total + emp.salary,
        0
    );

    const averageSalary = totalSalary / departmentEmployees.length;

    console.log(`${department}: Rs.${averageSalary.toFixed(2)}`);

});


// 2. TOP 3 HIGHEST-PAID EMPLOYEES

console.log("\n2. TOP 3 HIGHEST-PAID EMPLOYEES");

const topEarners = [...employees]
    .sort((a, b) => b.salary - a.salary)
    .slice(0, 3);

topEarners.forEach((emp, index) => {
    console.log(`${index + 1}. ${emp.name} - Rs.${emp.salary}`);
});


// 3. EMPLOYEES GROUPED BY CITY

console.log("\n3. EMPLOYEES GROUPED BY CITY");

const employeesByCity = employees.reduce((groups, emp) => {

    if (!groups[emp.city]) {
        groups[emp.city] = [];
    }

    groups[emp.city].push(emp.name);

    return groups;

}, {});

console.log(employeesByCity);


// 4. EMPLOYEE NAMES SORTED A-Z

console.log("\n4. EMPLOYEE NAMES SORTED A-Z");

const sortedNames = employees
    .map((emp) => emp.name)
    .sort((a, b) => a.localeCompare(b));

console.log(sortedNames);


// 5. TOTAL MONTHLY PAYROLL

console.log("\n5. TOTAL MONTHLY PAYROLL");

const totalPayroll = employees.reduce(
    (total, emp) => total + emp.salary,
    0
);

console.log("Total Payroll: Rs." + totalPayroll);


// 6. EMPLOYEES WHO JOINED IN 2025

console.log("\n6. EMPLOYEES WHO JOINED IN 2025");

const employeesJoined2025 = employees.filter(
    (emp) => emp.joinDate.startsWith("2025")
);

employeesJoined2025.forEach((emp) => {
    console.log(`${emp.name} - ${emp.department} - ${emp.joinDate}`);
});

console.log(
    "\nTotal employees joined in 2025:",
    employeesJoined2025.length
);

console.log("\n========== REPORT COMPLETED ==========");
