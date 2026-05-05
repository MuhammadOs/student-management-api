const mongoose = require("mongoose");
const validator = require("validator");
const jwt = require("jsonwebtoken");
const config = require("config");

// create user schema
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        match: [/^[A-Z][a-z]*$/, 'Name must start with a capital letter and contain only letters'],
        required: [true, 'Name is required']
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        validate: {
            validator: (val) => validator.isEmail(val),
            message: '{VALUE} is not a valid Email'
        }
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        minLength: 6
    },
    isAdmin: {
        type: Boolean,
    }
});

//user.genAuthToken;
// userSchema.methods.genAuthToken=function() {
//     const token = jwt.sign({
//         userId: this._id
//     }, config.get("jwtsec"));
//     return token;
// };

//user.genAuthToken();
userSchema.method("genAuthToken",function() {
    const token = jwt.sign({
        userId: this._id,
        isAdmin: this.isAdmin
    }, config.get("jwtsec"));
    return token;
});

// create model
exports.User = mongoose.model("users", userSchema);