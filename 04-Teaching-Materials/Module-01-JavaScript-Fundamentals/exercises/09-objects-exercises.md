# Topic 9: Objects and Object Methods – Exercises

## Learning Objective

These exercises help students practise creating JavaScript objects, accessing and modifying properties, defining methods, working with nested objects, and processing collections of objects.

Use Node.js to execute your programs.

---

## Exercise 1: Create a Student Object

Create a JavaScript object named `student` with the following properties:

- `id`
- `name`
- `age`
- `course`
- `marks`

**Tasks:**

1. Display the complete student object.
2. Display the student's name and course using dot notation.
3. Display the student's marks using bracket notation.
4. Add an `email` property.
5. Update the student's marks.
6. Delete the `age` property.
7. Display the modified object.

## Exercise 2: Student Object Methods

Create a `student` object with the following properties:

- `name`
- `marks`

Add the following methods:

1. `displayDetails()` – displays the student's name and marks.
2. `calculateResult()` – returns `"Pass"` if marks are at least 40; otherwise, returns `"Fail"`.
3. `calculateGrade()` – returns a grade based on the following conditions:

| Marks | Grade |
|---|---|
| 90 and above | A |
| 75–89 | B |
| 60–74 | C |
| 40–59 | D |
| Below 40 | F |

Call all three methods and display their results.

## Exercise 3: Employee Object

Create an `employee` object with the following properties:

- `employeeId`
- `name`
- `department`
- `basicSalary`

Add a method named `calculateAnnualSalary()` that returns the annual salary.

Add another method named `displayEmployeeDetails()` that displays all employee details.

Call both methods and display the results.

## Exercise 4: Nested Objects

Create a `student` object containing the following information:

- Student ID
- Student name
- Course
- Address:
  - City
  - State
  - Pincode
- Contact:
  - Email
  - Mobile number

**Tasks:**

1. Display the student's name.
2. Display the city and state.
3. Display the email address.
4. Modify the student's city.
5. Add a new property `country` inside the address object.
6. Display the updated student object.

## Exercise 5: Object Methods

Consider the following object:

```javascript
const product = {
    id: 101,
    name: "Laptop",
    price: 55000,
    quantity: 2
};
```

**Tasks:**

1. Add a method `calculateTotal()` to calculate the total price.
2. Add a method `applyDiscount(discount)` to reduce the product price by the given percentage.
3. Add a method `displayProduct()` to display product details.
4. Call the methods and display the results.

## Exercise 6: Object.keys(), Object.values() and Object.entries()

Create an object representing a college with the following properties:

- `name`
- `location`
- `numberOfDepartments`
- `numberOfStudents`

Perform the following operations:

1. Display all property names using `Object.keys()`.
2. Display all property values using `Object.values()`.
3. Display all key-value pairs using `Object.entries()`.
4. Use a loop to display each property and its corresponding value.

## Exercise 7: Object.assign(), Object.freeze() and Object.seal()

Create three objects to demonstrate the following methods.

**Part A – Object.assign()**

1. Create an object containing student details.
2. Create another object containing additional details such as email and mobile number.
3. Merge the additional details into the student object using `Object.assign()`.

**Part B – Object.freeze()**

1. Create an object representing a college.
2. Apply `Object.freeze()`.
3. Try modifying an existing property.
4. Try adding a new property.
5. Display the object and observe the result.

**Part C – Object.seal()**

1. Create an object representing a product.
2. Apply `Object.seal()`.
3. Modify an existing property.
4. Try adding a new property.
5. Try deleting an existing property.
6. Display the object and observe the result.

## Exercise 8: Object Reference and Shallow Copy

Create an object named `student` with the properties `name` and `marks`.

**Tasks:**

1. Assign the object to another variable named `studentCopy`.
2. Modify the marks through `studentCopy`.
3. Display both objects.
4. Create another copy using the spread operator.
5. Modify the copied object's marks.
6. Display the original and copied objects.

Observe the difference between reference assignment and creating a shallow copy.

## Exercise 9: Optional Chaining

Create a student object with the following structure:

- `name`
- `contact`
  - `email`
  - `mobile`

**Tasks:**

1. Display the student's email using optional chaining.
2. Try accessing a property named `address` that does not exist.
3. Access the city using optional chaining.
4. Observe how optional chaining prevents an error when an intermediate property is missing.

## Exercise 10: Student Record Processing

Create an array of student objects. Each object should contain:

- `id`
- `name`
- `course`
- `marks`

Include at least five student records.

**Tasks:**

1. Display all student records.
2. Display the names of all students.
3. Display students who scored at least 75 marks.
4. Calculate and display the average marks.
5. Find the student who obtained the highest marks.
6. Display the result (Pass or Fail) for each student.
7. Count the number of students who passed and failed.

---

## Challenge Exercise: Mini Student Management System

Create a JavaScript program to manage student records using objects and arrays.

Each student should have:

- Student ID
- Name
- Course
- Marks

Implement the following operations using functions:

1. `addStudent()` – adds a new student.
2. `displayStudents()` – displays all student records.
3. `searchStudent(id)` – searches for a student using the student ID.
4. `updateStudentMarks(id, marks)` – updates the marks of a student.
5. `deleteStudent(id)` – removes a student record.
6. `displayPassedStudents()` – displays students who scored at least 40 marks.

Use an array of objects to store student records.

---

## Expected Learning Outcome

After completing these exercises, students should be able to:

1. Create and manipulate JavaScript objects.
2. Access, add, modify and delete object properties.
3. Define and invoke object methods.
4. Work with nested objects and the `this` keyword.
5. Use built-in object methods.
6. Understand object references and shallow copying.
7. Apply optional chaining.
8. Process arrays of objects for practical application development.