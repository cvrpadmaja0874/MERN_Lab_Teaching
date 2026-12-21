// ======================================================
// Topic 14: Asynchronous JavaScript
// Promises and async/await
// MERN Stack Development Laboratory
// ======================================================


// ------------------------------------------------------
// 1. Synchronous JavaScript
// ------------------------------------------------------

console.log("\n1. SYNCHRONOUS JAVASCRIPT");

console.log("First statement");
console.log("Second statement");
console.log("Third statement");


// ------------------------------------------------------
// 2. Asynchronous JavaScript using setTimeout()
// ------------------------------------------------------

console.log("\n2. ASYNCHRONOUS JAVASCRIPT");

console.log("Starting operation");

setTimeout(() => {
    console.log("Operation completed after 2 seconds");
}, 2000);

console.log("Program continues");


// ------------------------------------------------------
// 3. Demonstrating Blocking Operation
// ------------------------------------------------------

console.log("\n3. BLOCKING OPERATION");

console.log("Blocking operation started");

const startTime = Date.now();

while (Date.now() - startTime < 1000) {
    // Simulating a blocking operation
}

console.log("Blocking operation completed");


// ------------------------------------------------------
// 4. Call Stack and Function Execution
// ------------------------------------------------------

console.log("\n4. CALL STACK");

function firstFunction() {
    console.log("Inside firstFunction");

    secondFunction();

    console.log("Returning to firstFunction");
}

function secondFunction() {
    console.log("Inside secondFunction");
}

firstFunction();


// ------------------------------------------------------
// 5. Understanding Event Loop
// ------------------------------------------------------

console.log("\n5. EVENT LOOP");

console.log("Start");

setTimeout(() => {
    console.log("Timer callback");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise callback");
});

console.log("End");


// ------------------------------------------------------
// 6. Creating a Promise
// ------------------------------------------------------

console.log("\n6. CREATING A PROMISE");

const studentPromise = new Promise((resolve, reject) => {

    const marks = 75;

    if (marks >= 40) {
        resolve("Student passed");
    } else {
        reject("Student failed");
    }

});


// ------------------------------------------------------
// 7. Handling Promise using then() and catch()
// ------------------------------------------------------

console.log("\n7. HANDLING A PROMISE");

studentPromise
    .then(result => {
        console.log("Result:", result);
    })
    .catch(error => {
        console.log("Error:", error);
    })
    .finally(() => {
        console.log("Result processing completed");
    });


// ------------------------------------------------------
// 8. Promise Rejection
// ------------------------------------------------------

console.log("\n8. PROMISE REJECTION");

const failedPromise = new Promise((resolve, reject) => {

    const marks = 30;

    if (marks >= 40) {
        resolve("Student passed");
    } else {
        reject("Student failed");
    }

});

failedPromise
    .then(result => {
        console.log(result);
    })
    .catch(error => {
        console.log("Rejected:", error);
    });


// ------------------------------------------------------
// 9. Promise Chaining
// ------------------------------------------------------

console.log("\n9. PROMISE CHAINING");

Promise.resolve(10)
    .then(value => {
        console.log("Initial value:", value);
        return value * 2;
    })
    .then(value => {
        console.log("After multiplication:", value);
        return value + 5;
    })
    .then(value => {
        console.log("Final value:", value);
    })
    .catch(error => {
        console.log("Error:", error);
    });


// ------------------------------------------------------
// 10. Promise.resolve() and Promise.reject()
// ------------------------------------------------------

console.log("\n10. PROMISE RESOLVE AND REJECT");

Promise.resolve("Student data available")
    .then(result => {
        console.log("Resolved:", result);
    });

Promise.reject("Unable to retrieve student data")
    .catch(error => {
        console.log("Rejected:", error);
    });


// ------------------------------------------------------
// 11. Promise.all()
// ------------------------------------------------------

console.log("\n11. PROMISE.ALL()");

const promise1 = Promise.resolve("Student data");
const promise2 = Promise.resolve("Marks data");
const promise3 = Promise.resolve("Attendance data");

Promise.all([promise1, promise2, promise3])
    .then(results => {
        console.log("All results:", results);
    })
    .catch(error => {
        console.log("Error:", error);
    });


// ------------------------------------------------------
// 12. Promise.allSettled()
// ------------------------------------------------------

console.log("\n12. PROMISE.ALLSETTLED()");

const promise4 = Promise.resolve("Student data retrieved");

const promise5 = Promise.reject("Marks data unavailable");

Promise.allSettled([promise4, promise5])
    .then(results => {
        console.log("All settled results:");

        results.forEach(result => {
            console.log(result);
        });
    });


// ------------------------------------------------------
// 13. Promise.race()
// ------------------------------------------------------

console.log("\n13. PROMISE.RACE()");

const racePromise1 = new Promise(resolve => {
    setTimeout(() => {
        resolve("First operation completed");
    }, 1000);
});

const racePromise2 = new Promise(resolve => {
    setTimeout(() => {
        resolve("Second operation completed");
    }, 2000);
});

Promise.race([racePromise1, racePromise2])
    .then(result => {
        console.log("Race result:", result);
    });


// ------------------------------------------------------
// 14. Promise.any()
// ------------------------------------------------------

console.log("\n14. PROMISE.ANY()");

const anyPromise1 = Promise.reject("First source failed");

const anyPromise2 = new Promise(resolve => {
    setTimeout(() => {
        resolve("Student data retrieved");
    }, 1000);
});

const anyPromise3 = new Promise(resolve => {
    setTimeout(() => {
        resolve("Alternative student data retrieved");
    }, 1500);
});

Promise.any([anyPromise1, anyPromise2, anyPromise3])
    .then(result => {
        console.log("First fulfilled result:", result);
    })
    .catch(error => {
        console.log("All promises rejected:", error);
    });


// ------------------------------------------------------
// 15. async Function
// ------------------------------------------------------

console.log("\n15. ASYNC FUNCTION");

async function displayMessage() {
    return "Welcome to asynchronous JavaScript";
}

displayMessage()
    .then(message => {
        console.log(message);
    });


// ------------------------------------------------------
// 16. async and await
// ------------------------------------------------------

console.log("\n16. ASYNC AND AWAIT");

function getStudentDetails() {

    return new Promise(resolve => {

        setTimeout(() => {

            resolve({
                rollNumber: 101,
                name: "Rahul",
                department: "CSE"
            });

        }, 1500);

    });

}

async function displayStudentDetails() {

    console.log("Fetching student details...");

    const student = await getStudentDetails();

    console.log("Student Details:", student);
    console.log("Student Name:", student.name);

}

displayStudentDetails();


// ------------------------------------------------------
// 17. Error Handling using async/await
// ------------------------------------------------------

console.log("\n17. ERROR HANDLING USING ASYNC/AWAIT");

function getStudentResult() {

    return new Promise((resolve, reject) => {

        const marks = 35;

        if (marks >= 40) {
            resolve("Student passed");
        } else {
            reject("Student failed");
        }

    });

}

async function displayResult() {

    try {

        const result = await getStudentResult();

        console.log(result);

    } catch (error) {

        console.log("Error:", error);

    } finally {

        console.log("Result processing completed");

    }

}

displayResult();


// ------------------------------------------------------
// 18. Sequential Asynchronous Operations
// ------------------------------------------------------

console.log("\n18. SEQUENTIAL ASYNCHRONOUS OPERATIONS");

function retrieveStudent() {

    return new Promise(resolve => {

        setTimeout(() => {

            resolve("Student information retrieved");

        }, 1000);

    });

}

function retrieveMarks() {

    return new Promise(resolve => {

        setTimeout(() => {

            resolve("Student marks retrieved");

        }, 1000);

    });

}

async function processStudentSequentially() {

    const student = await retrieveStudent();

    console.log(student);

    const marks = await retrieveMarks();

    console.log(marks);

    console.log("Sequential processing completed");

}

processStudentSequentially();


// ------------------------------------------------------
// 19. Parallel Asynchronous Operations using Promise.all()
// ------------------------------------------------------

console.log("\n19. PARALLEL ASYNCHRONOUS OPERATIONS");

function fetchStudentData() {

    return new Promise(resolve => {

        setTimeout(() => {

            resolve("Student data retrieved");

        }, 2000);

    });

}

function fetchAttendanceData() {

    return new Promise(resolve => {

        setTimeout(() => {

            resolve("Attendance data retrieved");

        }, 2000);

    });

}

async function processStudentInParallel() {

    const [student, attendance] = await Promise.all([
        fetchStudentData(),
        fetchAttendanceData()
    ]);

    console.log(student);
    console.log(attendance);

    console.log("Parallel processing completed");

}

processStudentInParallel();


// ------------------------------------------------------
// 20. Practical Application: Student Result Processing
// ------------------------------------------------------

console.log("\n20. STUDENT RESULT PROCESSING");

function getStudent() {

    return new Promise(resolve => {

        setTimeout(() => {

            resolve({
                rollNumber: 101,
                name: "Rahul",
                department: "CSE"
            });

        }, 1000);

    });

}

function getMarks() {

    return new Promise(resolve => {

        setTimeout(() => {

            resolve(85);

        }, 1000);

    });

}

async function displayStudentResult() {

    try {

        console.log("Retrieving student information...");

        const student = await getStudent();

        const marks = await getMarks();

        console.log("Roll Number:", student.rollNumber);
        console.log("Student Name:", student.name);
        console.log("Department:", student.department);
        console.log("Marks:", marks);

        if (marks >= 40) {
            console.log("Result: Pass");
        } else {
            console.log("Result: Fail");
        }

    } catch (error) {

        console.log("Unable to retrieve student result:", error);

    }

}

displayStudentResult();


// ------------------------------------------------------
// END OF TOPIC 14
// ------------------------------------------------------

console.log("\nTopic 14 asynchronous operations initiated.");
