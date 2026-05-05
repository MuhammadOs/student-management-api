const express = require("express");
const router = express.Router();
const { User } = require("../models/UserModel");
const auth = require("../middlewares/AuthMWRPermission");

//update
router.put("/:id", auth, async (req, res,next) => {
    try {
        const data = await User.findOneAndUpdate(
            { _id: req.params.id }, 
            { isAdmin: true },
        );

        if (data) {
            res.status(200).send("User role is set to Admin..");
        } else {
            res.status(404).send("User not found..");
        }

    } catch (err) {
        next(err);
    }
});



module.exports = router;