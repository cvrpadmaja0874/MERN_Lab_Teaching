# Topic 10: JavaScript Strings and String Methods – Exercises

## Learning Objectives

These exercises help students practise string creation, character access, string methods, searching, extraction, replacement, comparison and template literals.

Use Node.js to execute your programs.

---

## Exercise 1: Basic String Operations

Create three variables containing:

- Student name
- Course name
- College name

**Tasks:**

1. Display all three strings.
2. Display the length of each string.
3. Display the first and last characters of the student name.
4. Display the character at index 2 of the course name.
5. Try accessing a character using an invalid index and observe the result.

## Exercise 2: String Case Conversion

Create a variable containing a student's name in lowercase.

**Tasks:**

1. Convert the name into uppercase.
2. Convert the name into lowercase.
3. Display the original and converted strings.
4. Compare the original string with its uppercase version using `===`.
5. Perform a case-insensitive comparison.

## Exercise 3: Removing Unwanted Spaces

Consider the following input:

```javascript
let studentName = "   Rahul Sharma   ";
```

**Tasks:**

1. Display the original string.
2. Remove spaces from both ends using `trim()`.
3. Remove spaces from the beginning using `trimStart()`.
4. Remove spaces from the end using `trimEnd()`.
5. Display the length before and after trimming.

## Exercise 4: Searching Within Strings

Create a variable containing:

```javascript
let message = "Welcome to MERN Stack Development";
```

**Tasks:**

1. Check whether the string contains `"MERN"`.
2. Check whether it contains `"Java"`.
3. Check whether it starts with `"Welcome"`.
4. Check whether it ends with `"Development"`.
5. Find the index of `"Stack"`.
6. Find the index of a word that does not exist.

Use `includes()`, `startsWith()`, `endsWith()` and `indexOf()`.

## Exercise 5: Extracting String Portions

Consider:

```javascript
let course = "JavaScript Programming";
```

**Tasks:**

1. Extract `"JavaScript"` using `slice()`.
2. Extract `"Programming"` using `slice()`.
3. Extract the last 11 characters using a negative index.
4. Extract `"JavaScript"` using `substring()`.
5. Compare the behaviour of `slice()` and `substring()` with negative indexes.

## Exercise 6: Replacing String Content

Create a variable containing:

```javascript
let announcement = "Java is popular. Java is powerful. Java is widely used.";
```

**Tasks:**

1. Replace the first occurrence of `"Java"` with `"JavaScript"` using `replace()`.
2. Replace all occurrences using `replaceAll()`.
3. Display the original and modified strings.
4. Observe the difference between `replace()` and `replaceAll()`.

## Exercise 7: Splitting and Joining Strings

Create a string containing a comma-separated list of subjects:

```javascript
let subjects = "Java,Python,JavaScript,DBMS,MERN";
```

**Tasks:**

1. Convert the string into an array using `split()`.
2. Display each subject separately.
3. Display the number of subjects.
4. Join the array elements using `" - "` as the separator.
5. Display the resulting string.

## Exercise 8: String Comparison

Create two variables containing email addresses.

**Tasks:**

1. Compare both strings using `===`.
2. Create two strings that differ only in letter case.
3. Compare them directly.
4. Convert both strings to lowercase and compare again.
5. Explain why the direct comparison produces a different result.

## Exercise 9: Template Literals

Create variables for:

- Student name
- Student ID
- Course
- Marks

**Tasks:**

1. Display student details using string concatenation with the `+` operator.
2. Display the same details using template literals.
3. Calculate and display whether the student passed or failed.
4. Display the details as a multi-line string using template literals.

## Exercise 10: Student Email Processing

Create a variable containing a student's email address with unwanted spaces and uppercase characters.

Example:

```javascript
let email = "   ANANYA@EXAMPLE.COM   ";
```

**Tasks:**

1. Remove unwanted spaces.
2. Convert the email to lowercase.
3. Check whether the email contains `"@"`.
4. Check whether it ends with `".com"`.
5. Display the formatted email and the results of both checks.

Note: These checks demonstrate basic string processing; they do not constitute complete email validation.

---

## Challenge Exercise: Student Registration Form

Write a JavaScript program that processes student registration details.

Create variables for:

- Student name
- Email address
- Course name
- Mobile number

Perform the following operations:

1. Remove unnecessary spaces from the student name.
2. Convert the name into uppercase.
3. Convert the email address into lowercase.
4. Check whether the email contains `"@"`.
5. Check whether the course name contains `"Development"`.
6. Extract the first name from the student's full name.
7. Display all formatted details using template literals.
8. Display appropriate messages based on the checks.

---

## Expected Learning Outcome

After completing these exercises, students should be able to:

1. Create and manipulate JavaScript strings.
2. Access characters and determine string length.
3. Apply commonly used string methods.
4. Search, extract and replace string content.
5. Convert strings into arrays and arrays into strings.
6. Compare strings correctly.
7. Use template literals for dynamic output.
8. Process and format user input in practical applications.