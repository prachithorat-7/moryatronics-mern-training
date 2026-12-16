// Calculate average marks
export const calculateAverage = (students) => {
    const total = students.reduce(
        (sum, student) => sum + student.marks,
        0
    );

    return (total / students.length).toFixed(2);
};

// Display student details
export function displayStudents(students) {
    return students.map(student => student.studentDetails);
}

// Get unique cities using Set
export function getUniqueCities(students) {
    const cities = new Set(
        students.map(student => student.city)
    );

    return [...cities];
}

// Add student using spread operator
export function addStudent(students, newStudent) {
    return [...students, newStudent];
}
