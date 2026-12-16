// Student class
export class Student {
    constructor(name, age, city, marks) {
        this.name = name;
        this.age = age;
        this.city = city;
        this.marks = marks;
    }

    // Getter
    get studentDetails() {
        return `$DIL7 - $DIL8 - $DIL9`;
    }

    // Setter
    set studentMarks(marks) {
        if (marks >= 0 && marks <= 100) {
            this.marks = marks;
        }
    }
}

// Default export
export default function welcome() {
    return "Welcome to Student Management System!";
}
