const express = require("express");
const router = express.Router();

// Import Student Model
const Student = require("../models/Student");

// GET - Retrieve all students
router.get("/", async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({
            message: "Error retrieving students",
            error: error.message
        });
    }
});

// POST - Add a new student
router.post("/", async (req, res) => {
    try {
        // Check whether request body is valid
        if (
            !req.body ||
            typeof req.body !== "object" ||
            Array.isArray(req.body)
        ) {
            return res.status(400).json({
                message: "Invalid request data"
            });
        }

        const newStudent = new Student(req.body);

        const savedStudent = await newStudent.save();

        res.status(201).json({
            message: "Student added successfully",
            student: savedStudent
        });

    } catch (error) {

        // Handle duplicate roll number
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Roll number already exists"
            });
        }

        // Handle Mongoose validation errors
        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: "Student validation failed",
                errors: Object.values(error.errors).map(
                    validationError => validationError.message
                )
            });
        }

        // Handle other server errors
        res.status(500).json({
            message: "Error adding student",
            error: error.message
        });
    }
});


// GET - Retrieve a student by ID
router.get("/:id", async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json(student);
    } catch (error) {
        res.status(400).json({
            message: "Invalid student ID",
            error: error.message
        });
    }
});

// PUT - Update a student by ID
router.put("/:id", async (req, res) => {
    try {
        const allowedFields = ["name", "rollNumber", "course", "year"];

        // Check request body
        if (
            !req.body ||
            typeof req.body !== "object" ||
            Array.isArray(req.body)
        ) {
            return res.status(400).json({
                message: "Invalid request data"
            });
        }

        // Allow only permitted fields
        const updateData = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updateData[field] = req.body[field];
            }
        }

        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({
                message: "No valid fields provided for update"
            });
        }

        const updatedStudent = await Student.findByIdAndUpdate(
            req.params.id,
            updateData,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedStudent) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student updated successfully",
            student: updatedStudent
        });

    } catch (error) {

        if (error.code === 11000) {
            return res.status(409).json({
                message: "Roll number already exists"
            });
        }

        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: "Student validation failed",
                errors: Object.values(error.errors).map(
                    validationError => validationError.message
                )
            });
        }

        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid student ID"
            });
        }

        res.status(500).json({
            message: "Error updating student",
            error: error.message
        });
    }
});

// DELETE - Remove a student by ID
router.delete("/:id", async (req, res) => {
    try {
        const deletedStudent = await Student.findByIdAndDelete(
            req.params.id
        );

        if (!deletedStudent) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully",
            student: deletedStudent
        });

    } catch (error) {

        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid student ID"
            });
        }

        res.status(500).json({
            message: "Error deleting student",
            error: error.message
        });
    }
});

module.exports = router;