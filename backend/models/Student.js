
const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        college: {
            type: String,
            required: true
        },

        branch: {
            type: String,
            required: true
        },

        graduationYear: {
            type: Number,
            required: true
        },
cgpa: {
    type: Number,
    required: true,
    min: 0,
    max: 10
}
    },
    {
        timestamps: true
    }
);

const Student = mongoose.model("Student", studentSchema);

module.exports = Student;
