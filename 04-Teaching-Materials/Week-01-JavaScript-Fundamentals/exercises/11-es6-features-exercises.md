# Topic 11: JavaScript ES6+ Features – Exercises

## Learning Objectives

These exercises help students practise array destructuring, object destructuring, spread syntax, rest parameters, default parameters and enhanced object literals.

Use Node.js to execute your programs.

---

## Exercise 1: Array Destructuring

Consider the following array:

```javascript
const student = ["Ananya", 20, "CSE", 85];
```

**Tasks:**

1. Extract the student's name, age, course and marks into separate variables using array destructuring.
2. Display all extracted values.
3. Skip the age while destructuring and extract only the name and course.
4. Use default values for any missing array elements.
5. Swap the values of two variables using destructuring.

## Exercise 2: Object Destructuring

Consider the following object:

```javascript
const employee = {
    id: 101,
    name: "Rahul",
    department: "IT",
    salary: 45000
};
```

**Tasks:**

1. Extract the employee's name and department using object destructuring.
2. Rename the variable `name` as `employeeName`.
3. Extract the salary into a variable.
4. Provide a default value for a property that does not exist.
5. Display all extracted values.

## Exercise 3: Nested Object Destructuring

Create a student object with the following structure:

- `id`
- `name`
- `course`
- `address`
  - `city`
  - `state`
  - `pincode`

**Tasks:**

1. Extract the student's name and course.
2. Extract the city and state from the nested address object.
3. Rename the `city` variable as `studentCity`.
4. Display all extracted information.

## Exercise 4: Spread Operator with Arrays

Create two arrays:

```javascript
const frontend = ["HTML", "CSS", "JavaScript"];
const backend = ["Node.js", "Express", "MongoDB"];
```

**Tasks:**

1. Create a new array containing all frontend and backend technologies using the spread operator.
2. Create a copy of the frontend array.
3. Add `"React"` to the copied array without modifying the original array.
4. Display both original and modified arrays.
5. Create another array with `"Git"` at the beginning and `"Docker"` at the end.

## Exercise 5: Spread Operator with Objects

Create two objects:

```javascript
const personalDetails = {
    name: "Ananya",
    age: 21
};

const academicDetails = {
    course: "CSE",
    marks: 90
};
```

**Tasks:**

1. Combine both objects into a new student object.
2. Create a copy of the student object using spread syntax.
3. Update the marks in the copied object.
4. Add an email property to the copied object.
5. Display the original and updated objects.

## Exercise 6: Rest Parameters

Write a function named `calculateTotal()` that accepts any number of marks using rest parameters.

**Tasks:**

1. Calculate the total of all marks.
2. Calculate the average marks.
3. Display the total and average.
4. Test the function with different numbers of arguments.
5. Handle the case where no marks are supplied.

## Exercise 7: Rest Parameters with Other Parameters

Write a function named `displayStudentMarks()`.

The function should accept:

- Student name as the first parameter.
- Any number of subject marks as remaining arguments.

**Tasks:**

1. Display the student name.
2. Display all subject marks.
3. Calculate and display the total marks.
4. Calculate and display the average marks.
5. Test the function with at least three students.

## Exercise 8: Default Parameters

Create a function named `registerStudent()` with the following parameters:

- Student name
- Course
- College name

Provide default values:

- Name: `"Unknown"`
- Course: `"CSE"`
- College: `"ABC Engineering College"`

**Tasks:**

1. Call the function by passing all arguments.
2. Call the function by passing only the student name.
3. Call the function without arguments.
4. Observe how default values are applied.

## Exercise 9: Enhanced Object Literals

Create variables for:

- Employee name
- Employee ID
- Department
- Salary

**Tasks:**

1. Create an employee object using traditional property assignment.
2. Create another employee object using property shorthand.
3. Add a method named `displayDetails()` using method shorthand.
4. Call the method and display employee information.
5. Compare the two object creation approaches.

## Exercise 10: Computed Property Names

Create a variable named `propertyName` containing `"marks"`.

**Tasks:**

1. Create a student object using the computed property name.
2. Assign a marks value to that property.
3. Create another object using `"course"` as the computed property name.
4. Display both objects.
5. Write a function that accepts a property name and value and creates an object dynamically.

---

## Challenge Exercise 1: Student Record Update

Create a student object containing:

- Student ID
- Name
- Course
- Marks array

**Tasks:**

1. Extract the student details using object destructuring.
2. Calculate the total marks using a function with rest parameters.
3. Use spread syntax to create a copy of the marks array.
4. Add one more subject mark to the copied array.
5. Create an updated student object using spread syntax.
6. Display the original and updated student records.
7. Verify that the original student record remains unchanged.

## Challenge Exercise 2: Employee Salary Processing

Create an array of employee objects. Each employee should contain:

- Employee ID
- Name
- Department
- Basic salary

**Tasks:**

1. Use object destructuring to extract employee details.
2. Use a function with default parameters to calculate salary with a default bonus percentage.
3. Use rest parameters to calculate the total salary of multiple employees.
4. Use spread syntax to create an updated employee object.
5. Use enhanced object literals to define an employee object with a display method.

---

## Expected Learning Outcome

After completing these exercises, students should be able to:

1. Extract array and object values using destructuring.
2. Apply default values and rename variables during destructuring.
3. Copy, combine and update arrays and objects using spread syntax.
4. Collect multiple function arguments using rest parameters.
5. Apply default parameters in functions.
6. Create objects using enhanced object literal syntax.
7. Use computed property names.
8. Apply ES6+ features in practical application development.