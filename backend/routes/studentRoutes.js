
const express = require("express");
const router = express.Router();

const Student = require("../models/Student");

// Register a new student
router.post("/register", async (req, res) => {
    try {
        const { name, email, college, branch, graduationYear, cgpa } = req.body;

        const existingStudent = await Student.findOne({ email });

        if (existingStudent) {
            return res.status(409).json({
                message: "Email is already registered"
            });
        }

        const student = await Student.create({
            name,
            email,
            college,
            branch,
            graduationYear,
            cgpa
        });

        res.status(201).json({
            message: "Student registered successfully",
            student
        });

    } catch (error) {
        res.status(500).json({
            message: "Registration failed",
            error: error.message
        });
    }
});

// Get all students
router.get("/", async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json(students);

    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch students",
            error: error.message
        });
    }
});
// Update student details
router.put("/:id", async (req, res) => {
    try {
        const updatedStudent = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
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
        res.status(500).json({
            message: "Update failed",
            error: error.message
        });
    }
});

// Delete student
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
            message: "Student deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Delete failed",
            error: error.message
        });
    }
});

module.exports = router;
