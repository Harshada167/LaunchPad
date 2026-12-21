
const express = require("express");
const router = express.Router();

const Internship = require("../models/Internship");
const Student = require("../models/Student");

// Add a new internship
router.post("/", async (req, res) => {
    try {
        const internship = await Internship.create(req.body);

        res.status(201).json({
            message: "Internship added successfully",
            internship
        });

    } catch (error) {
        res.status(400).json({
            message: "Failed to add internship",
            error: error.message
        });
    }
});
// Get all internships
router.get("/", async (req, res) => {
    try {
        const internships = await Internship.find();

        res.status(200).json(internships);

    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch internships",
            error: error.message
        });
    }
});
// Update internship
router.put("/:id", async (req, res) => {
    try {
        const updatedInternship = await Internship.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedInternship) {
            return res.status(404).json({
                message: "Internship not found"
            });
        }

        res.status(200).json({
            message: "Internship updated successfully",
            internship: updatedInternship
        });

    } catch (error) {
        res.status(400).json({
            message: "Update failed",
            error: error.message
        });
    }
});
// Delete internship
router.delete("/:id", async (req, res) => {
    try {
        const deletedInternship = await Internship.findByIdAndDelete(
            req.params.id
        );

        if (!deletedInternship) {
            return res.status(404).json({
                message: "Internship not found"
            });
        }

        res.status(200).json({
            message: "Internship deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            message: "Delete failed",
            error: error.message
        });
    }
});
// Check student eligibility for an internship
router.get("/eligibility/:studentId/:internshipId", async (req, res) => {
    try {
        const { studentId, internshipId } = req.params;

        // Find student and internship
        const student = await Student.findById(studentId);
        const internship = await Internship.findById(internshipId);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        if (!internship) {
            return res.status(404).json({
                message: "Internship not found"
            });
        }

        // Check branch eligibility
        const branchEligible =
            internship.eligibleBranches.length === 0 ||
            internship.eligibleBranches.some(
                branch =>
                    branch.trim().toLowerCase() ===
                    student.branch.trim().toLowerCase()
            );

        // Check CGPA eligibility
        const cgpaEligible =
            student.cgpa !== undefined &&
            student.cgpa >= internship.minCGPA;

        // Check graduation year eligibility
        const graduationYearEligible =
            internship.eligibleGraduationYears.length === 0 ||
            internship.eligibleGraduationYears.includes(
                student.graduationYear
            );

        // Final eligibility result
        const isEligible =
            branchEligible &&
            cgpaEligible &&
            graduationYearEligible;

        res.status(200).json({
            studentName: student.name,
            internshipRole: internship.role,
            eligibility: isEligible ? "Eligible" : "Not Eligible",
            checks: {
                branchEligible,
                cgpaEligible,
                graduationYearEligible
            }
        });

    } catch (error) {
        res.status(400).json({
            message: "Eligibility check failed",
            error: error.message
        });
    }
});
module.exports = router;
