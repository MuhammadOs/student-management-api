const express = require("express");
const router = express.Router();
const validator = require("../middlewares/AuthValidatorMWR");
const {User} = require("../models/UserModel");
const bcrypt = require("bcrypt");
const config = require("config");

router.post("/",validator, async (req,res,next)=>{
    try {
        //check email
        let user = await User.findOne({email: req.body.email}).exec();
        if(!user) return res.status(400).send("Invalid email or password..");
        
        //check password
        const validPassword = await bcrypt.compare(req.body.password, user.password);
        if(!validPassword) return res.status(400).send("Invalid email or password..");
        //send res
        if(!config.get("jwtsec")) {
            return res.status(500).send("Request can't be fulfilled..Token is not defined")
        }
        const token = user.genAuthToken();
        res.header("x-auth-token",token)
        res.status(200).send("logged-in sucessfully");
    } catch(err) {
        next(err);
    }
});

module.exports = router;