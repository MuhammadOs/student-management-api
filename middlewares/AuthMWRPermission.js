const jwt = require("jsonwebtoken");
const config = require("config");
module.exports = (req,res,next) => {
    //check user role
    const token = req.header("x-auth-token");
    if(!token) return res.status(401).send("Access denied...");
    try{
        const decodedPayload = jwt.verify(token,config.get("jwtsec"));
        if(!decodedPayload.isAdmin) return res.status(401).send("Access denied...");
        next();
    } catch(err) {
        res.status(400).send("Invalid Token...");
    }
}