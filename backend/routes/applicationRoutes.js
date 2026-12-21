
const express = require("express");
const router = express.Router();

const Application = require("../models/Application");
const Student = require("../models/Student");
const Internship = require("../models/Internship");

// Apply for an internship
router.post("/", async (req, res) => {
    try {
        const { student, internship, notes } = req.body;

        if (!student || !internship) {
            return res.status(400).json({
                message: "Student ID and Internship ID are required"
            });
        }

        const studentExists = await Student.findById(student);
        if (!studentExists) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        const internshipExists = await Internship.findById(internship);
        if (!internshipExists) {
            return res.status(404).json({
                message: "Internship not found"
            });
        }

        const application = await Application.create({
            student,
            internship,
            notes
        });

        res.status(201).json({
            message: "Application submitted successfully",
            application
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "You have already applied for this internship"
            });
        }

        res.status(500).json({
            message: "Application failed",
            error: error.message
        });
    }
});

// Get all applications of a student
router.get("/student/:studentId", async (req, res) => {
    try {
        const applications = await Application.find({
            student: req.params.studentId
        })
        .populate("internship")
        .sort({ appliedAt: -1 });

        res.status(200).json(applications);

    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch applications",
            error: error.message
        });
    }
});

// Update application status
router.put("/:id/status", async (req, res) => {
    try {
        const { status } = req.body;

        const allowedStatuses = [
            "Applied",
            "Test",
            "Interview",
            "Selected",
            "Rejected"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid application status"
            });
        }

        const application = await Application.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        res.status(200).json({
            message: "Application status updated successfully",
            application
        });

    } catch (error) {
        res.status(500).json({
            message: "Status update failed",
            error: error.message
        });
    }
});

// Delete an application
router.delete("/:id", async (req, res) => {
    try {
        const application = await Application.findByIdAndDelete(
            req.params.id
        );

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        res.status(200).json({
            message: "Application deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Delete failed",
            error: error.message
        });
    }
});

module.exports = router;
