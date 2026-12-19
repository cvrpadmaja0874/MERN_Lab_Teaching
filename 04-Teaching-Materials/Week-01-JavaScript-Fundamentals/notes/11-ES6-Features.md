# Topic 11: JavaScript ES6+ Features

## 1. Learning Objectives

After completing this topic, students will be able to:

1. Understand important ES6+ features.
2. Extract values from arrays and objects using destructuring.
3. Copy and combine arrays and objects using the spread operator.
4. Accept multiple arguments using rest parameters.
5. Use default parameters in functions.
6. Create objects using enhanced object literal syntax.
7. Apply computed property names.
8. Use these features in practical MERN application development.

## 2. Introduction to ES6+

ECMAScript 2015, commonly called ES6, introduced several important improvements to JavaScript.

These features make JavaScript programs more concise, readable and maintainable.

Some important ES6+ features include:

1. `let` and `const`
2. Arrow functions
3. Template literals
4. Destructuring
5. Spread operator
6. Rest parameters
7. Default parameters
8. Enhanced object literals
9. Modules
10. Classes and promises

We have already studied variables, arrow functions and template literals in earlier topics. This topic focuses on destructuring, spread, rest and enhanced object syntax.

## 3. Array Destructuring

Array destructuring allows us to extract values from an array and assign them to individual variables.

### 3.1 Basic Array Destructuring

Example:

```javascript
const student = ["Ananya", 20, "CSE"];

const [name, age, course] = student;

console.log(name);
console.log(age);
console.log(course);
```

Output:

```text
Ananya
20
CSE
```

The variables receive values according to their positions in the array.

### 3.2 Skipping Array Elements

We can skip unwanted values using empty positions.

```javascript
const marks = [85, 90, 78];

const [first, , third] = marks;

console.log(first);
console.log(third);
```

Output:

```text
85
78
```

### 3.3 Default Values

A default value is used when the corresponding array element is `undefined`.

```javascript
const student = ["Rahul"];

const [name, course = "CSE"] = student;

console.log(name);
console.log(course);
```

Output:

```text
Rahul
CSE
```

### 3.4 Swapping Variables

Destructuring can be used to swap two variables without using a temporary variable.

```javascript
let a = 10;
let b = 20;

[a, b] = [b, a];

console.log(a);
console.log(b);
```

Output:

```text
20
10
```

## 4. Object Destructuring

Object destructuring extracts property values and assigns them to variables.

### 4.1 Basic Object Destructuring

```javascript
const student = {
    id: 101,
    name: "Ananya",
    course: "CSE",
    marks: 85
};

const { name, course, marks } = student;

console.log(name);
console.log(course);
console.log(marks);
```

The variable names normally match the object property names.

### 4.2 Renaming Variables

We can assign an object property to a variable with a different name.

```javascript
const student = {
    name: "Rahul",
    course: "ECE"
};

const { name: studentName, course: branch } = student;

console.log(studentName);
console.log(branch);
```

Here:

- `name` is the object property.
- `studentName` is the variable.
- `course` is the object property.
- `branch` is the variable.

### 4.3 Default Values

We can provide default values for missing or `undefined` properties.

```javascript
const student = {
    name: "Priya"
};

const { name, course = "CSE" } = student;

console.log(name);
console.log(course);
```

### 4.4 Nested Object Destructuring

Destructuring can also extract values from nested objects.

```javascript
const student = {
    name: "Kiran",
    address: {
        city: "Hyderabad",
        state: "Telangana"
    }
};

const {
    address: { city, state }
} = student;

console.log(city);
console.log(state);
```

## 5. Spread Operator

The spread operator uses three dots (`...`).

It expands the elements of an array or the enumerable own properties of an object.

### 5.1 Copying an Array

```javascript
const originalMarks = [80, 85, 90];

const copiedMarks = [...originalMarks];

console.log(originalMarks);
console.log(copiedMarks);
```

The spread syntax creates a new array.

### 5.2 Combining Arrays

```javascript
const frontend = ["HTML", "CSS", "JavaScript"];
const backend = ["Node.js", "Express"];

const technologies = [...frontend, ...backend];

console.log(technologies);
```

### 5.3 Adding Elements to an Array

```javascript
const subjects = ["Java", "Python"];

const updatedSubjects = [...subjects, "JavaScript"];

console.log(updatedSubjects);
```

### 5.4 Copying an Object

The spread operator can create a shallow copy of an object.

```javascript
const student = {
    id: 101,
    name: "Ananya",
    course: "CSE"
};

const copiedStudent = { ...student };

console.log(copiedStudent);
```

### 5.5 Updating Object Properties

The spread operator is useful for creating an updated object without directly modifying the original object.

```javascript
const student = {
    id: 101,
    name: "Ananya",
    marks: 80
};

const updatedStudent = {
    ...student,
    marks: 95
};

console.log(student);
console.log(updatedStudent);
```

When properties are repeated, the later value takes precedence.

### 5.6 Combining Objects

```javascript
const personalDetails = {
    name: "Rahul",
    age: 21
};

const academicDetails = {
    course: "CSE",
    marks: 85
};

const student = {
    ...personalDetails,
    ...academicDetails
};

console.log(student);
```

## 6. Rest Parameters

The rest parameter also uses three dots (`...`), but its purpose is different from the spread operator.

Rest parameters collect multiple function arguments into a single array.

### 6.1 Basic Rest Parameter

```javascript
function displayMarks(...marks) {
    console.log(marks);
}

displayMarks(80, 85, 90);
```

Output:

```text
[ 80, 85, 90 ]
```

### 6.2 Rest Parameter with Other Parameters

The rest parameter collects the remaining arguments.

```javascript
function calculateTotal(studentName, ...marks) {
    let total = 0;

    for (let mark of marks) {
        total += mark;
    }

    console.log("Student:", studentName);
    console.log("Total Marks:", total);
}

calculateTotal("Ananya", 80, 85, 90);
```

The rest parameter must be the last parameter in a function definition.

### 6.3 Calculating Average Using Rest Parameters

```javascript
function calculateAverage(...marks) {
    if (marks.length === 0) {
        return 0;
    }

    let total = marks.reduce((sum, mark) => sum + mark, 0);

    return total / marks.length;
}

console.log(calculateAverage(80, 85, 90));
```

## 7. Spread Operator vs Rest Parameters

Both use the same three-dot syntax (`...`), but they perform different operations.

| Spread Operator | Rest Parameter |
|---|---|
| Expands elements or properties | Collects remaining arguments |
| Used in function calls, arrays and objects | Used in function parameter lists |
| Distributes values | Groups values |
| Example: `[...marks]` | Example: `function test(...marks)` |

Example:

```javascript
const marks = [80, 85, 90];

// Spread: expands array elements
console.log(Math.max(...marks));

// Rest: collects function arguments
function display(...values) {
    console.log(values);
}

display(80, 85, 90);
```

## 8. Default Parameters

Default parameters provide values when arguments are missing or explicitly passed as `undefined`.

```javascript
function displayStudent(name = "Unknown", course = "CSE") {
    console.log("Name:", name);
    console.log("Course:", course);
}

displayStudent("Ananya", "CSE");
displayStudent("Rahul");
displayStudent();
```

A default parameter is used for `undefined`, but not for `null`.

## 9. Enhanced Object Literals

ES6 introduced shorter syntax for defining object properties and methods.

### 9.1 Property Shorthand

When the variable name and property name are the same, we can use shorthand syntax.

Traditional approach:

```javascript
const name = "Ananya";
const course = "CSE";

const student = {
    name: name,
    course: course
};
```

Enhanced syntax:

```javascript
const name = "Ananya";
const course = "CSE";

const student = {
    name,
    course
};

console.log(student);
```

### 9.2 Method Shorthand

Methods can be defined without the `function` keyword.

Traditional approach:

```javascript
const student = {
    displayDetails: function () {
        console.log("Student Details");
    }
};
```

Enhanced syntax:

```javascript
const student = {
    displayDetails() {
        console.log("Student Details");
    }
};

student.displayDetails();
```

## 10. Computed Property Names

Computed property names allow us to create object properties dynamically using expressions.

Example:

```javascript
const propertyName = "marks";

const student = {
    name: "Ananya",
    [propertyName]: 85
};

console.log(student);
```

Output:

```text
{ name: 'Ananya', marks: 85 }
```

This is useful when property names are determined dynamically.

## 11. Practical Example: Student Record Management

Consider the following program:

```javascript
const student = {
    id: 101,
    name: "Ananya",
    course: "CSE",
    marks: [85, 90, 88]
};

// Object destructuring
const { id, name, course, marks } = student;

console.log("Student ID:", id);
console.log("Student Name:", name);
console.log("Course:", course);

// Rest and array processing
function calculateTotal(...values) {
    return values.reduce((total, mark) => total + mark, 0);
}

const total = calculateTotal(...marks);

// Spread operator to create an updated object
const updatedStudent = {
    ...student,
    marks: [...marks, 92]
};

console.log("Total Marks:", total);
console.log("Original Student:", student);
console.log("Updated Student:", updatedStudent);
```

This example demonstrates how ES6+ features simplify the processing and updating of student records.

## 12. Important Points to Remember

1. Array destructuring extracts values based on position.
2. Object destructuring extracts values using property names.
3. Destructuring supports default values and variable renaming.
4. Spread syntax expands arrays and object properties.
5. Rest parameters collect remaining function arguments into an array.
6. Spread and rest use the same syntax but serve different purposes.
7. Default parameters provide fallback values for missing or `undefined` arguments.
8. Enhanced object literals reduce unnecessary syntax.
9. Computed property names support dynamic property creation.
10. Spread-based copying is shallow; nested objects may still be shared.

## 13. Topics to Practise

1. Extract student details using array and object destructuring.
2. Rename object properties during destructuring.
3. Combine two arrays using spread syntax.
4. Copy and update student objects.
5. Calculate total and average marks using rest parameters.
6. Create objects using property shorthand.
7. Define methods using enhanced object syntax.
8. Create object properties dynamically.
