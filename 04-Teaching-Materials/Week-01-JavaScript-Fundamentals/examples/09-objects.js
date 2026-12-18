
// Topic 9: JavaScript Objects and Object Methods
// File: 09-objects.js

console.log("===== 1. Creating Objects =====");

// Creating an object using object literal
const student = {
    id: 101,
    name: "Ananya",
    age: 20,
    course: "CSE",
    marks: 85
};

console.log(student);


console.log("\n===== 2. Accessing Object Properties =====");

// Dot notation
console.log("Student Name:", student.name);

// Bracket notation
console.log("Student Course:", student["course"]);


console.log("\n===== 3. Adding and Modifying Properties =====");

// Adding a new property
student.email = "ananya@example.com";

// Modifying an existing property
student.marks = 90;

console.log("Updated Student:", student);


console.log("\n===== 4. Deleting Object Properties =====");

delete student.age;

console.log("After deleting age:", student);


console.log("\n===== 5. Object Methods =====");

const studentResult = {
    name: "Rahul",
    marks: 78,

    displayDetails: function () {
        console.log("Name:", this.name);
        console.log("Marks:", this.marks);
    },

    calculateResult() {
        if (this.marks >= 40) {
            return "Pass";
        } else {
            return "Fail";
        }
    }
};

studentResult.displayDetails();
console.log("Result:", studentResult.calculateResult());


console.log("\n===== 6. Nested Objects =====");

const studentProfile = {
    id: 102,
    name: "Priya",

    address: {
        city: "Hyderabad",
        state: "Telangana",
        pincode: 500001
    }
};

console.log("Student Name:", studentProfile.name);
console.log("City:", studentProfile.address.city);
console.log("State:", studentProfile.address.state);


console.log("\n===== 7. Object.keys(), Object.values() and Object.entries() =====");

const employee = {
    id: 201,
    name: "Kiran",
    department: "IT",
    salary: 45000
};

console.log("Keys:", Object.keys(employee));
console.log("Values:", Object.values(employee));
console.log("Entries:", Object.entries(employee));


console.log("\n===== 8. Object.assign() =====");

const additionalDetails = {
    email: "kiran@example.com",
    experience: 3
};

Object.assign(employee, additionalDetails);

console.log("Updated Employee:", employee);


console.log("\n===== 9. Object.freeze() =====");

const college = {
    name: "ABC Engineering College",
    location: "Hyderabad"
};

Object.freeze(college);

// This modification will not take effect
college.name = "XYZ Engineering College";

console.log("Frozen Object:", college);


console.log("\n===== 10. Object.seal() =====");

const product = {
    id: 301,
    name: "Laptop",
    price: 55000
};

Object.seal(product);

// Existing property can be modified
product.price = 52000;

// New property cannot be added
product.brand = "Dell";

// Existing property cannot be deleted
delete product.name;

console.log("Sealed Object:", product);


console.log("\n===== 11. Object Reference Assignment =====");

const originalStudent = {
    name: "Arjun",
    marks: 88
};

const copiedStudent = originalStudent;

// Modifying the copied reference also changes the original object
copiedStudent.marks = 95;

console.log("Original Student:", originalStudent);
console.log("Copied Student:", copiedStudent);


console.log("\n===== 12. Creating a Shallow Copy =====");

// Using spread operator
const anotherStudent = { ...originalStudent };

anotherStudent.marks = 80;

console.log("Original Student:", originalStudent);
console.log("Another Student:", anotherStudent);


console.log("\n===== 13. Optional Chaining =====");

const studentDetails = {
    name: "Meghana",
    contact: {
        email: "meghana@example.com"
    }
};

console.log("Student Email:", studentDetails.contact?.email);

// The address property does not exist
console.log("Student City:", studentDetails.address?.city);


console.log("\n===== 14. Processing Student Records =====");

const students = [
    { id: 1, name: "Ananya", marks: 85 },
    { id: 2, name: "Rahul", marks: 38 },
    { id: 3, name: "Priya", marks: 92 },
    { id: 4, name: "Kiran", marks: 67 }
];

students.forEach(function (student) {
    const result = student.marks >= 40 ? "Pass" : "Fail";

    console.log(
        student.id + " - " +
        student.name + " - " +
        student.marks + " - " +
        result
    );
});

console.log("\n===== End of Objects Demonstration =====");