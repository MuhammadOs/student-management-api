const express= require("express");
const router = express.Router();
const validator = require("../middlewares/UserValidatorMWR");
const {User} = require("../models/UserModel");
const bcrypt = require("bcrypt");
const config = require("config");

// Registration
router.post("/", validator, async (req, res,next) => {
    try {
        // Check if user already exists
        let user = await User.findOne({email: req.body.email}).exec();
        if(user) {
            return res.status(400).send("User already registered!!");
        }

        // create new user to be added to DB
        let salt = await bcrypt.genSalt(10);
        let hashedPswd = await bcrypt.hash(req.body.password, salt);
        
        user = new User({
            name: req.body.name,
            email: req.body.email,
            password: hashedPswd
        });
        
        await user.save();
        if(!config.get("jwtsec")) {
            return res.status(500).send("Request can't be fulfilled..Token is not defined")
        }
        const token = user.genAuthToken();
        res.header("x-auth-token", token);
        res.status(200).send({name: user.name, email: user.email, token: token});
        
    } catch(err) {
        next(err);
    }
});

module.exports = router;