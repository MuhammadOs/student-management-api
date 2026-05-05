//1) Require Mongoose
const mongoose = require("mongoose");

//2) Create schema
const studentSchema = new mongoose.Schema({
    name: {
        type: String, 
        required: true,
        maxLength: 50,
        trim: true
    },
    dept: {
        type: String,
        required: true,
        default: "NON"
    },
    id: {
        type: Number,
        required: true
    }
});
//3) Create Model
const Student = mongoose.model("Students", studentSchema);

module.exports = Student;