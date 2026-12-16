
const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    branch: {
        type: String,
        required: true
    },

    semester: {
        type: Number,
        required: true
    },

    cgpa: {
        type: Number
    }
});

module.exports = mongoose.model(
    "Student",
    studentSchema,
    "studentDb"
);
    