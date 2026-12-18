# Topic 9: JavaScript Objects and Object Methods

## 1. Learning Objectives

After completing this topic, students will be able to:

1. Understand JavaScript objects and their purpose.
2. Create and initialize objects.
3. Access, add, modify and delete object properties.
4. Understand object methods.
5. Use the `this` keyword.
6. Apply built-in object methods.
7. Work with nested objects and arrays of objects.
8. Apply objects to Student, Employee and Product Management applications.

## 2. Introduction to JavaScript Objects

An object is a non-primitive data type used to store related data and functionality in the form of key-value pairs.

Each key is called a property name, and its associated value can be a string, number, boolean, array, function or another object.

**Example:**

```javascript
let student = {
    studentId: 101,
    name: "Ananya",
    department: "CSE",
    marks: 85
};

console.log(student);
```

In this example:

- `studentId`, `name`, `department` and `marks` are property names.
- `101`, `"Ananya"`, `"CSE"` and `85` are their corresponding values.

**Why do we use objects?**

1. To represent real-world entities.
2. To group related information.
3. To organize application data.
4. To represent structured records in web applications.

## 3. Creating Objects

### 3.1 Object Literal

The object literal is the most common way to create an object.

```javascript
let employee = {
    employeeId: 201,
    name: "Rahul",
    department: "IT",
    salary: 45000
};

console.log(employee);
```

### 3.2 Using the Object Constructor

JavaScript also provides the `Object` constructor.

```javascript
let product = new Object();

product.productId = 301;
product.productName = "Laptop";
product.price = 55000;

console.log(product);
```

Object literals are generally preferred because they are simpler and more readable.

### 3.3 Creating an Empty Object

```javascript
let student = {};

student.name = "Priya";
student.department = "CSE";

console.log(student);
```

## 4. Accessing Object Properties

There are two common ways to access object properties.

### 4.1 Dot Notation

```javascript
let student = {
    name: "Ananya",
    department: "CSE",
    marks: 85
};

console.log(student.name);
console.log(student.department);
```

### 4.2 Bracket Notation

```javascript
console.log(student["name"]);
console.log(student["marks"]);
```

Bracket notation is useful when property names contain spaces or when the property name is stored in a variable.

**Example:**

```javascript
let propertyName = "department";

console.log(student[propertyName]);
```

Note that `student.propertyName` looks for a property literally named `propertyName`, whereas `student[propertyName]` uses the variable's value.

## 5. Adding and Modifying Properties

Properties can be added or modified after an object is created.

### 5.1 Adding Properties

```javascript
let student = {
    name: "Ananya",
    department: "CSE"
};

student.marks = 85;
student.year = 2;

console.log(student);
```

### 5.2 Modifying Properties

```javascript
student.marks = 90;

console.log(student);
```

## 6. Deleting Object Properties

The `delete` operator removes a property from an object.

```javascript
let employee = {
    employeeId: 101,
    name: "Rahul",
    department: "IT",
    salary: 45000
};

delete employee.salary;

console.log(employee);
```

The `delete` operator removes the property; it does not delete the entire object.

## 7. Object Methods

An object can contain functions as its properties. Such functions are called object methods.

**Example:**

```javascript
let student = {
    name: "Ananya",
    department: "CSE",

    displayDetails: function() {
        console.log("Name:", this.name);
        console.log("Department:", this.department);
    }
};

student.displayDetails();
```

Here, `displayDetails()` is a method of the student object.

## 8. The `this` Keyword

The `this` keyword refers to the object associated with the current method invocation.

In a method called using `object.method()`, `this` normally refers to the object before the dot.

**Example:**

```javascript
let employee = {
    name: "Rahul",
    salary: 45000,

    displaySalary: function() {
        console.log("Employee:", this.name);
        console.log("Salary:", this.salary);
    }
};

employee.displaySalary();
```

Here, `this.name` accesses the `name` property of the employee object.

**Important:** The value of `this` depends on how a function is called. Arrow functions do not have their own `this`; they inherit it lexically from the surrounding scope. Therefore, ordinary method functions are generally preferred when a method needs to access its object's properties through `this`.

## 9. Object Methods Using Shorthand Syntax

JavaScript allows a shorter syntax for defining methods inside objects.

**Traditional syntax:**

```javascript
let student = {
    name: "Ananya",

    displayName: function() {
        console.log(this.name);
    }
};
```

**Method shorthand syntax:**

```javascript
let student = {
    name: "Ananya",

    displayName() {
        console.log(this.name);
    }
};

student.displayName();
```

Both approaches define an object method.

## 10. Nested Objects

An object can contain another object as one of its properties. This is called a nested object.

**Example:**

```javascript
let student = {
    studentId: 101,
    name: "Ananya",

    address: {
        city: "Hyderabad",
        state: "Telangana",
        pincode: 500043
    }
};

console.log(student.name);
console.log(student.address.city);
console.log(student.address.state);
```

Nested objects help represent structured information.

## 11. Object Built-in Methods

JavaScript provides built-in methods to work with object properties.

### 11.1 Object.keys()

Returns an array containing the object's own enumerable string-keyed property names.

```javascript
let student = {
    name: "Ananya",
    department: "CSE",
    marks: 85
};

let keys = Object.keys(student);

console.log(keys);
```

### 11.2 Object.values()

Returns an array containing the values of the object's own enumerable string-keyed properties.

```javascript
let values = Object.values(student);

console.log(values);
```

### 11.3 Object.entries()

Returns an array containing the object's own enumerable string-keyed key-value pairs.

```javascript
let entries = Object.entries(student);

console.log(entries);
```

### 11.4 Object.assign()

Copies enumerable own properties from one or more source objects into a target object.

```javascript
let student = {
    name: "Ananya",
    department: "CSE"
};

let additionalDetails = {
    marks: 85,
    year: 2
};

let updatedStudent = Object.assign({}, student, additionalDetails);

console.log(updatedStudent);
```

### 11.5 Object.freeze()

Prevents an object from being extended and prevents its existing own properties from being changed or removed.

```javascript
let student = {
    name: "Ananya",
    marks: 85
};

Object.freeze(student);

student.marks = 95;

console.log(student.marks);
```

In this example, the marks remain unchanged.

Note: `Object.freeze()` is shallow. It does not automatically freeze nested objects.

### 11.6 Object.seal()

Prevents new properties from being added and prevents existing properties from being deleted. Existing writable properties can still be modified.

```javascript
let employee = {
    name: "Rahul",
    salary: 45000
};

Object.seal(employee);

employee.salary = 50000;
employee.department = "IT";
delete employee.name;

console.log(employee);
```

Here, the salary can be modified, but a new property cannot be added and the existing name property cannot be deleted.

## 12. Copying Objects

Objects are reference values. Assigning an object to another variable copies the reference, not an independent object.

### 12.1 Reference Assignment

```javascript
let student1 = {
    name: "Ananya",
    marks: 85
};

let student2 = student1;

student2.marks = 95;

console.log(student1.marks);
console.log(student2.marks);
```

Both variables refer to the same object.

### 12.2 Shallow Copy Using Spread Syntax

```javascript
let student1 = {
    name: "Ananya",
    marks: 85
};

let student2 = { ...student1 };

student2.marks = 95;

console.log(student1.marks);
console.log(student2.marks);
```

The spread syntax creates a new object with the same top-level property values.

However, nested objects and arrays are still shared references.

### 12.3 Shallow Copy Using Object.assign()

```javascript
let student1 = {
    name: "Ananya",
    marks: 85
};

let student2 = Object.assign({}, student1);

console.log(student2);
```

This also creates a shallow copy.

## 13. Optional Chaining

Optional chaining (`?.`) allows safe access to nested properties when an intermediate property may be `null` or `undefined`.

**Example:**

```javascript
let student = {
    name: "Ananya"
};

console.log(student.address?.city);
```

The result is `undefined` instead of a `TypeError`.

Optional chaining is useful when processing application data in which some fields may be missing.

## 14. Practical Application: Student Management System

Objects can represent student records, while object methods can perform operations on those records.

```javascript
let student = {
    studentId: 101,
    name: "Ananya",
    department: "CSE",

    marks: {
        java: 85,
        javascript: 90,
        database: 80
    },

    calculateTotal() {
        return this.marks.java +
               this.marks.javascript +
               this.marks.database;
    },

    calculateAverage() {
        return this.calculateTotal() / 3;
    },

    displayDetails() {
        console.log("Student ID:", this.studentId);
        console.log("Name:", this.name);
        console.log("Department:", this.department);
        console.log("Total Marks:", this.calculateTotal());
        console.log("Average Marks:", this.calculateAverage());
    }
};

student.displayDetails();
```

This example demonstrates how data and related operations can be grouped inside one object.

## 15. Key Takeaways

1. Objects store related data and functionality using key-value pairs.
2. Object literals are the most common way to create objects.
3. Properties can be accessed using dot notation or bracket notation.
4. Properties can be added, modified and deleted.
5. Functions stored inside objects are called methods.
6. The `this` keyword in a normal object method generally refers to the object used to invoke that method.
7. Objects can contain nested objects.
8. `Object.keys()`, `Object.values()` and `Object.entries()` help retrieve object information.
9. `Object.assign()` and spread syntax create shallow copies.
10. `Object.freeze()` and `Object.seal()` restrict object modifications in different ways.
11. Optional chaining helps safely access potentially missing nested properties.

## 16. Topics to Practise

Students should practise:

1. Creating and accessing objects.
2. Adding, modifying and deleting properties.
3. Creating and invoking object methods.
4. Using the `this` keyword.
5. Working with nested objects.
6. Applying built-in object methods.
7. Copying objects using spread syntax and `Object.assign()`.
8. Representing student, employee and product records using objects.