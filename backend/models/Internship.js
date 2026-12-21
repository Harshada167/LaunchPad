const mongoose = require("mongoose");

const internshipSchema = new mongoose.Schema(
    {
        companyName: {
            type: String,
            required: true,
            trim: true
        },
        role: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            required: true
        },
        location: {
            type: String,
            required: true
        },
        workMode: {
            type: String,
            enum: ["Remote", "On-site", "Hybrid"],
            required: true
        },
        stipend: {
            type: Number,
            default: 0
        },
        duration: {
            type: String,
            required: true
        },
        eligibleBranches: {
            type: [String],
            default: []
        },
        eligibleGraduationYears: {
    type: [Number],
    default: []
},
        minCGPA: {
            type: Number,
            default: 0,
            min: 0,
            max: 10
        },
        deadline: {
            type: Date,
            required: true
        },
        applicationLink: {
            type: String,
            trim: true
        },
        skills: {
            type: [String],
            default: []
        }
    },
    { timestamps: true }
);

const Internship = mongoose.model("Internship", internshipSchema);

module.exports = Internship;