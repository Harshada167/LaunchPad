
const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
    {
        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Student",
            required: true
        },

        internship: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Internship",
            required: true
        },

        status: {
            type: String,
            enum: ["Applied", "Test", "Interview", "Selected", "Rejected"],
            default: "Applied"
        },

        appliedAt: {
            type: Date,
            default: Date.now
        },

        notes: {
            type: String,
            trim: true,
            default: ""
        }
    },
    { timestamps: true }
);

// एका Student ने एकाच Internship साठी पुन्हा Application करू नये.
applicationSchema.index(
    { student: 1, internship: 1 },
    { unique: true }
);

const Application = mongoose.model("Application", applicationSchema);

module.exports = Application;
