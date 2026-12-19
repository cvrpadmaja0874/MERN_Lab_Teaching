const mongoose = require("mongoose");

// Define Student Schema
const studentSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        rollNumber: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },

        course: {
            type: String,
            required: true,
            trim: true
        },

        year: {
            type: Number,
            required: true,
            min: 1,
            max: 4
        }
    },
    {
        timestamps: true
    }
);

// Create Student Model
const Student = mongoose.model("Student", studentSchema);

module.exports = Student;
