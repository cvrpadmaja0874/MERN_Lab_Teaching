# Topic 8: JavaScript Arrays and Array Methods – Exercises

## Objective

Practise creating, accessing, modifying, searching and processing arrays using JavaScript array methods. These exercises use examples from Student, Employee and Product Management applications.

## Exercise 1: Create and Display an Array

Create an array containing the names of five students.

Write a program to:

1. Display the complete array.
2. Display the first student.
3. Display the third student.
4. Display the last student.
5. Display the total number of students.

## Exercise 2: Modify Array Elements

Create an array containing five subject names.

Perform the following operations:

1. Display the original array.
2. Replace the second subject with `"Python"`.
3. Replace the last subject with `"MongoDB"`.
4. Display the updated array.

## Exercise 3: Add and Remove Elements

Create an array containing four student names.

Perform the following operations:

1. Add a student at the end using `push()`.
2. Remove the last student using `pop()`.
3. Add a student at the beginning using `unshift()`.
4. Remove the first student using `shift()`.
5. Display the array after every operation.

## Exercise 4: Search for an Element

Create an array containing the names of six students.

Write a program using:

1. `indexOf()` to find the position of a student.
2. `includes()` to check whether a student exists.
3. Display appropriate messages when the student is found or not found.

## Exercise 5: Find Marks Using `find()` and `findIndex()`

Create an array containing the marks of eight students.

Write a program to:

1. Find the first student mark greater than or equal to 80.
2. Find the index of the first mark greater than or equal to 80.
3. Find the first mark below 40.
4. Find the index of the first mark below 40.

## Exercise 6: Extract Elements Using `slice()`

Create an array containing the following subjects:

```javascript
let subjects = [
    "Java",
    "JavaScript",
    "React",
    "Node.js",
    "MongoDB"
];
```

Perform the following operations:

1. Extract the first three subjects.
2. Extract the last two subjects.
3. Extract the middle subjects.
4. Display the original array after each operation.

Observe that `slice()` does not modify the original array.

## Exercise 7: Add, Remove and Replace Using `splice()`

Create an array containing five department names.

Perform the following operations:

1. Add a new department at the second position.
2. Remove the third department.
3. Replace the first department with another department.
4. Display the array after each operation.

## Exercise 8: Iterate Through an Array

Create an array containing the names of six students.

Display all student names using:

1. Traditional `for` loop.
2. `for...of` loop.
3. `forEach()` method.

Observe the different approaches.

## Exercise 9: Use `map()` to Transform Array Elements

Create an array containing the marks of five students.

Use `map()` to:

1. Add 5 bonus marks to every student.
2. Create a new array containing the updated marks.
3. Display both original and updated arrays.

## Exercise 10: Use `filter()` to Select Elements

Create an array containing the marks of ten students.

Use `filter()` to:

1. Select students who passed (marks greater than or equal to 40).
2. Select students who scored 80 or above.
3. Select students who scored below 40.

Display the resulting arrays.

## Exercise 11: Use `reduce()` to Calculate Total and Average

Create an array containing the marks of six students.

Use `reduce()` to:

1. Calculate the total marks.
2. Calculate the average marks.
3. Display both results.

## Exercise 12: Sort and Reverse an Array

Create an array containing the following numbers:

```javascript
let numbers = [45, 90, 25, 75, 60, 30];
```

Perform the following operations:

1. Sort the numbers in ascending order.
2. Sort the numbers in descending order.
3. Reverse the order of the array.
4. Display the results.

Use a comparison function with `sort()` for numeric sorting.

## Exercise 13: Array of Objects – Student Records

Create an array containing five student objects.

Each student object should contain:

- studentId
- name
- department
- marks

Write a program to:

1. Display all student records.
2. Display the name of the first student.
3. Display the marks of the third student.
4. Display the total number of students.

## Exercise 14: Process Student Records Using Array Methods

Using the student array created in Exercise 13, perform the following operations:

1. Use `filter()` to find students who passed.
2. Use `filter()` to find students who scored 80 or above.
3. Use `map()` to extract all student names.
4. Use `find()` to search for a student using studentId.
5. Use `reduce()` to calculate the total marks.
6. Calculate the average marks.

## Exercise 15: Employee Salary Processing

Create an array containing five employee objects.

Each employee should have:

- employeeId
- name
- department
- salary

Write a program to:

1. Display all employee records.
2. Use `filter()` to find employees earning more than ₹40,000.
3. Use `map()` to extract employee names.
4. Use `find()` to search for an employee using employeeId.
5. Use `reduce()` to calculate the total salary expenditure.
6. Calculate the average salary.

## Challenge Exercise: Product Management Using Arrays

Create an array containing product objects.

Each product should contain:

- productId
- productName
- category
- price
- quantity

Implement the following operations:

1. Display all products.
2. Add a new product to the array.
3. Remove a product using its productId.
4. Search for a product using its productId.
5. Filter products belonging to a particular category.
6. Display products with a price greater than ₹1,000.
7. Calculate the total inventory value using `reduce()`.

**Formula:**

Total Inventory Value = Sum of (Product Price × Product Quantity)

## Key Learning Outcomes

After completing these exercises, students should be able to:

1. Create and manipulate JavaScript arrays.
2. Add, remove, search and modify array elements.
3. Use array iteration techniques.
4. Apply `map()`, `filter()` and `reduce()`.
5. Work with arrays of objects.
6. Process student, employee and product records using array methods.