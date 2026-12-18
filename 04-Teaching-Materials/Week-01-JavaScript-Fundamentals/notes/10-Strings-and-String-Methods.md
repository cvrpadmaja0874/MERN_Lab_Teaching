# Topic 10: JavaScript Strings and String Methods

## 1. Learning Objectives

After completing this topic, students will be able to:

1. Understand strings and string creation in JavaScript.
2. Access individual characters in a string.
3. Understand string length and immutability.
4. Apply commonly used string methods.
5. Extract and modify string content.
6. Perform string searching and comparison.
7. Use template literals for dynamic string creation.
8. Apply string operations in practical applications.

## 2. Introduction to Strings

A string is a sequence of characters used to represent text.

In JavaScript, strings are primitive data types.

Strings can be created using:

1. Single quotes (`' '`).
2. Double quotes (`" "`).
3. Backticks (`` ` ` ``).

Example:

```javascript
let studentName = "Ananya";
let course = 'Computer Science';
let college = `ABC Engineering College`;

console.log(studentName);
console.log(course);
console.log(college);
```

All three approaches create string values.

## 3. String Length

The `length` property returns the number of characters in a string, including spaces.

Example:

```javascript
let name = "JavaScript";

console.log(name.length);
```

Output:

```text
10
```

## 4. Accessing Characters in a String

Individual characters can be accessed using their index.

The index starts from `0`.

Example:

```javascript
let course = "MERN";

console.log(course[0]);
console.log(course[1]);
console.log(course[2]);
console.log(course[3]);
```

Output:

```text
M
E
R
N
```

The `charAt()` method can also be used.

```javascript
console.log(course.charAt(0));
```

An index outside the valid range returns `undefined` when using bracket notation, whereas `charAt()` returns an empty string.

## 5. Strings Are Immutable

Strings in JavaScript are immutable. This means that individual characters of an existing string cannot be changed directly.

Example:

```javascript
let language = "JavaScript";

language[0] = "Y";

console.log(language);
```

Output:

```text
JavaScript
```

The original string remains unchanged.

A new string can be created and assigned instead:

```javascript
language = "TypeScript";

console.log(language);
```

## 6. Commonly Used String Methods

### 6.1 toUpperCase()

Converts all characters to uppercase.

```javascript
let name = "ananya";

console.log(name.toUpperCase());
```

Output:

```text
ANANYA
```

### 6.2 toLowerCase()

Converts all characters to lowercase.

```javascript
let course = "JAVASCRIPT";

console.log(course.toLowerCase());
```

Output:

```text
javascript
```

### 6.3 trim()

Removes whitespace from the beginning and end of a string.

```javascript
let name = "   Ananya   ";

console.log(name.trim());
```

### 6.4 trimStart() and trimEnd()

- `trimStart()` removes whitespace from the beginning.
- `trimEnd()` removes whitespace from the end.

```javascript
let value = "   JavaScript   ";

console.log(value.trimStart());
console.log(value.trimEnd());
```

### 6.5 includes()

Checks whether a string contains a specified value.

Returns `true` or `false`.

```javascript
let course = "Full Stack Development";

console.log(course.includes("Stack"));
console.log(course.includes("Python"));
```

### 6.6 startsWith()

Checks whether a string begins with a specified value.

```javascript
let email = "student@example.com";

console.log(email.startsWith("student"));
```

### 6.7 endsWith()

Checks whether a string ends with a specified value.

```javascript
console.log(email.endsWith(".com"));
```

### 6.8 indexOf()

Returns the index of the first occurrence of a specified value.

Returns `-1` if the value is not found.

```javascript
let message = "Welcome to JavaScript";

console.log(message.indexOf("JavaScript"));
console.log(message.indexOf("Python"));
```

### 6.9 lastIndexOf()

Returns the index of the last occurrence of a specified value.

```javascript
let text = "JavaScript is powerful. JavaScript is popular.";

console.log(text.lastIndexOf("JavaScript"));
```

### 6.10 slice()

Extracts a portion of a string without modifying the original string.

Syntax:

```javascript
string.slice(start, end);
```

The ending index is excluded.

Example:

```javascript
let language = "JavaScript";

console.log(language.slice(0, 4));
console.log(language.slice(4));
console.log(language.slice(-6));
```

### 6.11 substring()

Extracts characters between two specified indexes.

```javascript
let course = "JavaScript";

console.log(course.substring(0, 4));
console.log(course.substring(4, 10));
```

Unlike `slice()`, `substring()` treats negative indexes as zero.

### 6.12 replace()

Replaces the first occurrence of a specified value.

```javascript
let message = "Java is popular";

console.log(message.replace("Java", "JavaScript"));
```

### 6.13 replaceAll()

Replaces all occurrences of a specified value.

```javascript
let text = "Java is useful. Java is powerful.";

console.log(text.replaceAll("Java", "JavaScript"));
```

### 6.14 concat()

Combines two or more strings.

```javascript
let firstName = "Ananya";
let lastName = "Reddy";

let fullName = firstName.concat(" ", lastName);

console.log(fullName);
```

The `+` operator can also be used for concatenation.

## 7. Splitting and Joining Strings

### 7.1 split()

The `split()` method divides a string into an array of substrings based on a separator.

Example:

```javascript
let subjects = "Java,Python,JavaScript";

let subjectArray = subjects.split(",");

console.log(subjectArray);
```

Output:

```text
[ 'Java', 'Python', 'JavaScript' ]
```

### 7.2 join()

The `join()` method combines array elements into a string using a specified separator.

Example:

```javascript
let skills = ["HTML", "CSS", "JavaScript"];

let result = skills.join(", ");

console.log(result);
```

Output:

```text
HTML, CSS, JavaScript
```

## 8. String Comparison

Strings can be compared using comparison operators.

Example:

```javascript
let name1 = "Ananya";
let name2 = "Ananya";
let name3 = "Rahul";

console.log(name1 === name2);
console.log(name1 === name3);
```

String comparisons using relational operators are based on lexicographical order (Unicode code points), not necessarily dictionary order.

String comparison is case-sensitive.

```javascript
console.log("Java" === "java");
```

Output:

```text
false
```

To perform a simple case-insensitive comparison:

```javascript
let value1 = "JavaScript";
let value2 = "JAVASCRIPT";

console.log(value1.toLowerCase() === value2.toLowerCase());
```

## 9. Template Literals

Template literals use backticks (`` ` ``) instead of single or double quotes.

They support:

1. String interpolation.
2. Multi-line strings.
3. Embedding expressions.

### 9.1 String Interpolation

Variables and expressions can be inserted using `${}`.

Example:

```javascript
let name = "Ananya";
let marks = 85;

console.log(`Student Name: ${name}`);
console.log(`Marks: ${marks}`);
```

### 9.2 Embedding Expressions

```javascript
let firstMarks = 80;
let secondMarks = 90;

console.log(`Total Marks: ${firstMarks + secondMarks}`);
```

### 9.3 Multi-line Strings

```javascript
let message = `Welcome to
JavaScript Programming
and MERN Stack Development`;

console.log(message);
```

## 10. Practical Example: Student Management

Consider a student record containing a student's name, email address and course.

```javascript
let studentName = "  ananya reddy  ";
let email = "ANANYA@EXAMPLE.COM";
let course = "Full Stack Development";

// Remove unnecessary spaces
studentName = studentName.trim();

// Convert name into uppercase
let formattedName = studentName.toUpperCase();

// Convert email into lowercase
let formattedEmail = email.toLowerCase();

// Check whether the email is valid at a basic format level
let hasAtSymbol = formattedEmail.includes("@");

// Display student information
console.log(`Student Name: ${formattedName}`);
console.log(`Email: ${formattedEmail}`);
console.log(`Course: ${course}`);
console.log(`Email Contains @: ${hasAtSymbol}`);
```

This example demonstrates how string methods can help process and format user input in a Student Management System.

**Note:** Checking for `@` is only a basic demonstration, not complete email validation.

## 11. Important Points to Remember

1. Strings are primitive data types in JavaScript.
2. Strings can be created using single quotes, double quotes or backticks.
3. String indexing starts from zero.
4. The `length` property returns the number of characters.
5. Strings are immutable.
6. String methods return new strings; they do not modify the original string.
7. `slice()` and `substring()` extract portions of a string.
8. `includes()`, `startsWith()` and `endsWith()` are useful for searching.
9. `split()` converts a string into an array.
10. `join()` converts array elements into a string.
11. Template literals simplify dynamic string creation.

## 12. Topics to Practise

1. Create strings using all three string declaration styles.
2. Access individual characters and calculate string length.
3. Convert student names into uppercase and lowercase.
4. Remove unwanted spaces from user input.
5. Search for a particular word in a string.
6. Extract a portion of a student's email address.
7. Split a list of subjects into an array.
8. Create formatted student details using template literals.