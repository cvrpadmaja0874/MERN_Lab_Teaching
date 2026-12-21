# Topic 8: JavaScript Arrays and Array Methods

## 1. Learning Objectives

After completing this topic, students will be able to:

1. Understand arrays and their importance in JavaScript.
2. Create and initialize arrays.
3. Access and modify array elements.
4. Perform common array operations.
5. Use built-in array methods.
6. Iterate through arrays using different approaches.
7. Apply array methods to student and employee records.

## 2. Introduction to Arrays

An array is a data structure used to store multiple values in a single variable.

Instead of creating separate variables for every student, we can store all student names in one array.

**Example:**

```javascript
let student1 = "Ananya";
let student2 = "Rahul";
let student3 = "Priya";
```

Using an array:

```javascript
let students = ["Ananya", "Rahul", "Priya"];
```

**Advantages of arrays:**

1. Store multiple values in a single variable.
2. Access elements using their index.
3. Easily add, remove and modify elements.
4. Process collections of data using loops and array methods.

## 3. Creating Arrays

There are different ways to create arrays in JavaScript.

### 3.1 Array Literal

The array literal is the most commonly used method.

```javascript
let subjects = ["Java", "JavaScript", "React", "Node.js"];

console.log(subjects);
```

### 3.2 Using the Array Constructor

```javascript
let marks = new Array(85, 90, 78, 92);

console.log(marks);
```

For most applications, array literals are preferred because they are simpler and clearer.

**Important:** `new Array(5)` creates an array with five empty slots, not an array containing the number 5.

## 4. Accessing Array Elements

Array elements are accessed using their index.

JavaScript array indexing starts from zero.

```javascript
let students = ["Ananya", "Rahul", "Priya", "Kiran"];

console.log(students[0]); // Ananya
console.log(students[1]); // Rahul
console.log(students[2]); // Priya
```

The last element can be accessed using:

```javascript
console.log(students[students.length - 1]);
```

## 5. Array Length

The `length` property returns the number of elements in an array.

```javascript
let students = ["Ananya", "Rahul", "Priya"];

console.log("Number of Students:", students.length);
```

Output:

```text
Number of Students: 3
```

## 6. Modifying Array Elements

Array elements can be modified using their index.

```javascript
let students = ["Ananya", "Rahul", "Priya"];

students[1] = "Kiran";

console.log(students);
```

Output:

```text
[ 'Ananya', 'Kiran', 'Priya' ]
```

Arrays are mutable, which means their contents can be changed after creation.

## 7. Adding and Removing Elements

JavaScript provides several methods to add and remove array elements.

### 7.1 push()

Adds one or more elements to the end of an array.

```javascript
let students = ["Ananya", "Rahul"];

students.push("Priya");

console.log(students);
```

### 7.2 pop()

Removes the last element from an array and returns the removed element.

```javascript
let students = ["Ananya", "Rahul", "Priya"];

let removedStudent = students.pop();

console.log("Removed:", removedStudent);
console.log(students);
```

### 7.3 unshift()

Adds one or more elements to the beginning of an array.

```javascript
let students = ["Rahul", "Priya"];

students.unshift("Ananya");

console.log(students);
```

### 7.4 shift()

Removes the first element from an array and returns the removed element.

```javascript
let students = ["Ananya", "Rahul", "Priya"];

let removedStudent = students.shift();

console.log("Removed:", removedStudent);
console.log(students);
```

**Comparison:**

| Method | Operation | Position |
|---|---|---|
| `push()` | Add | End |
| `pop()` | Remove | End |
| `unshift()` | Add | Beginning |
| `shift()` | Remove | Beginning |

## 8. Searching Array Elements

### 8.1 indexOf()

Returns the index of the first occurrence of an element. Returns `-1` if the element is not found.

```javascript
let students = ["Ananya", "Rahul", "Priya"];

console.log(students.indexOf("Rahul"));
console.log(students.indexOf("Kiran"));
```

### 8.2 includes()

Checks whether an array contains a particular element.

Returns `true` or `false`.

```javascript
let subjects = ["Java", "JavaScript", "React"];

console.log(subjects.includes("React"));
console.log(subjects.includes("Python"));
```

### 8.3 find()

Returns the first element that satisfies a given condition.

```javascript
let marks = [35, 65, 80, 90];

let result = marks.find(mark => mark >= 80);

console.log(result);
```

### 8.4 findIndex()

Returns the index of the first element that satisfies a condition. Returns `-1` if no element matches.

```javascript
let marks = [35, 65, 80, 90];

let index = marks.findIndex(mark => mark >= 80);

console.log(index);
```

## 9. Extracting and Modifying Array Contents

### 9.1 slice()

Returns a shallow copy of a selected portion of an array without modifying the original array.

**Syntax:**

```javascript
array.slice(start, end);
```

The ending index is excluded.

```javascript
let subjects = ["Java", "JavaScript", "React", "Node.js"];

let selectedSubjects = subjects.slice(1, 3);

console.log(selectedSubjects);
console.log(subjects);
```

### 9.2 splice()

Adds, removes or replaces elements in an existing array. It modifies the original array.

**Syntax:**

```javascript
array.splice(start, deleteCount, item1, item2);
```

**Example – Removing elements:**

```javascript
let students = ["Ananya", "Rahul", "Priya", "Kiran"];

students.splice(1, 2);

console.log(students);
```

**Example – Adding elements:**

```javascript
let students = ["Ananya", "Priya"];

students.splice(1, 0, "Rahul");

console.log(students);
```

**Example – Replacing elements:**

```javascript
let students = ["Ananya", "Rahul", "Priya"];

students.splice(1, 1, "Kiran");

console.log(students);
```

### 9.3 slice() vs splice()

| slice() | splice() |
|---|---|
| Extracts a portion of an array | Adds, removes or replaces elements |
| Does not modify the original array | Modifies the original array |
| Returns a new array | Returns an array of removed elements |

## 10. Iterating Through Arrays

Arrays can be processed using different looping techniques.

### 10.1 Traditional for Loop

```javascript
let students = ["Ananya", "Rahul", "Priya"];

for (let i = 0; i < students.length; i++) {
    console.log(students[i]);
}
```

### 10.2 for...of Loop

```javascript
let students = ["Ananya", "Rahul", "Priya"];

for (let student of students) {
    console.log(student);
}
```

### 10.3 forEach()

Executes a callback function once for each array element.

```javascript
let students = ["Ananya", "Rahul", "Priya"];

students.forEach(function(student) {
    console.log(student);
});
```

Using an arrow function:

```javascript
students.forEach(student => console.log(student));
```

**Important:** `forEach()` is useful for performing an operation on each element. It does not return a new array.

## 11. Important Array Methods

Modern JavaScript provides several methods for processing arrays.

### 11.1 map()

Creates a new array by applying a function to every element.

**Example:**

```javascript
let marks = [70, 80, 90];

let updatedMarks = marks.map(mark => mark + 5);

console.log(updatedMarks);
console.log(marks);
```

The original array remains unchanged.

### 11.2 filter()

Creates a new array containing elements that satisfy a condition.

**Example:**

```javascript
let marks = [35, 45, 60, 30, 85];

let passedStudents = marks.filter(mark => mark >= 40);

console.log(passedStudents);
```

### 11.3 reduce()

Processes array elements and combines them into a single accumulated result.

**Example:**

```javascript
let marks = [80, 90, 70];

let total = marks.reduce((sum, mark) => sum + mark, 0);

console.log("Total Marks:", total);
```

Here:

- `sum` represents the accumulated value.
- `mark` represents the current element.
- `0` is the initial accumulator value.

### 11.4 sort()

Sorts the elements of an array and modifies the original array.

For numbers, provide a comparison function to obtain numeric sorting.

**Ascending order:**

```javascript
let marks = [90, 45, 75, 60];

marks.sort((a, b) => a - b);

console.log(marks);
```

**Descending order:**

```javascript
let marks = [90, 45, 75, 60];

marks.sort((a, b) => b - a);

console.log(marks);
```

Without a comparison function, `sort()` sorts elements as strings, which can produce unexpected results with numbers.

### 11.5 reverse()

Reverses the order of array elements and modifies the original array.

```javascript
let numbers = [10, 20, 30, 40];

numbers.reverse();

console.log(numbers);
```

### 11.6 join()

Combines all array elements into a string using a specified separator.

```javascript
let subjects = ["Java", "JavaScript", "React"];

let result = subjects.join(", ");

console.log(result);
```

## 12. Array of Objects

In real-world applications, arrays frequently store multiple objects representing records.

**Example:**

```javascript
let students = [
    {
        id: 101,
        name: "Ananya",
        marks: 85
    },
    {
        id: 102,
        name: "Rahul",
        marks: 35
    },
    {
        id: 103,
        name: "Priya",
        marks: 90
    }
];

console.log(students);
```

### 12.1 Accessing Object Properties

```javascript
console.log(students[0].name);
console.log(students[1].marks);
```

### 12.2 Filtering Objects

```javascript
let passedStudents = students.filter(student => student.marks >= 40);

console.log(passedStudents);
```

### 12.3 Extracting Names Using map()

```javascript
let studentNames = students.map(student => student.name);

console.log(studentNames);
```

### 12.4 Finding a Student

```javascript
let student = students.find(student => student.id === 102);

console.log(student);
```

## 13. Practical Application: Student Management System

The following example demonstrates common array operations used in a Student Management System.

```javascript
let students = [
    { id: 101, name: "Ananya", marks: 85 },
    { id: 102, name: "Rahul", marks: 35 },
    { id: 103, name: "Priya", marks: 90 },
    { id: 104, name: "Kiran", marks: 65 }
];

// Display all students
students.forEach(student => {
    console.log(student.name, student.marks);
});

// Find passed students
let passedStudents = students.filter(student => student.marks >= 40);

// Calculate total marks
let totalMarks = students.reduce((total, student) => {
    return total + student.marks;
}, 0);

// Calculate average marks
let averageMarks = totalMarks / students.length;

// Extract student names
let studentNames = students.map(student => student.name);

console.log("Passed Students:", passedStudents);
console.log("Total Marks:", totalMarks);
console.log("Average Marks:", averageMarks);
console.log("Student Names:", studentNames);
```

## 14. Key Takeaways

1. Arrays store multiple values in a single variable.
2. Array indexes start from zero.
3. The `length` property gives the number of array elements.
4. `push()`, `pop()`, `shift()` and `unshift()` add or remove elements.
5. `indexOf()`, `includes()`, `find()` and `findIndex()` help search arrays.
6. `slice()` extracts elements without modifying the original array, whereas `splice()` modifies it.
7. `forEach()` executes an operation for each element.
8. `map()` transforms elements and returns a new array.
9. `filter()` selects elements based on a condition.
10. `reduce()` combines elements into a single result.
11. Arrays of objects are commonly used to represent collections of application records.

## 15. Topics to Practise

Students should practise:

1. Creating, accessing and modifying arrays.
2. Adding and removing elements.
3. Searching for elements.
4. Extracting and replacing elements.
5. Iterating through arrays.
6. Using `map()`, `filter()` and `reduce()`.
7. Sorting and reversing arrays.
8. Processing arrays of objects using Student Management examples.