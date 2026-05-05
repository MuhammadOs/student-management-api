const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const app = express();
const cookieParser = require("cookie-parser");
const helmet = require("helmet");

process.on("uncaughtException",(exception)=>{
    console.log(`Uncought exception: ${exception}`);
    process.exit(1);
});
process.on("unhandledRejection",(exception)=>{
    console.log(`Prmoise rejected: ${exception}`);
    process.exit(1);
});

const studentsRouter = require("./routes/Students");
const userRouter = require("./routes/User");
const authRouter = require("./routes/auth")
const adminRouter = require("./routes/Admin");
const errorMW = require("./middlewares/ErrorMW");

//MonogoDB Connection
mongoose.connect("mongodb://localhost:27017/Students")
.then(()=>console.log("Connected to DB.."))
.catch((err)=>console.log(err)
);

app.use(express.urlencoded({extended: true}));
app.use(express.json());
app.use("/assets",express.static("public"));
//3rd party middlewares
app.use(cookieParser());
app.use(helmet());

// throw Error("Unhandled exception");

//let p = Promise.reject(new Error("Something went wrong"));
// p.then(); //unhandled promise
// p.then().catch();
//async await
//try { await p} catch(err) {}

app.use("/api/students",studentsRouter);
app.use("/api/users",userRouter);
app.use("/api/login",authRouter);
app.use("/api/admin",adminRouter);
app.use(errorMW);

//app setting
app.set("template engine", "ejs");
app.set("views","templates");

const port = process.env.PORT || 3000;

//Route handler Middleware
app.get("/",(req, res, nxt)=>{
    //
    //
    console.log("First Middleware")
    nxt();
},(res,req,nxt)=>{
    console.log("Second Middleware")
    nxt();
},(req,res)=>{
    console.log("Send Middleware");
    res.sendFile(path.join(__dirname,"/main.html"));
});

//Passing data from client to server via query string
app.get("/welcome.html", (req, res)=>{
    let fnm = req.query.fnm;
    let lnm = req.query.lnm;
    console.log(fnm,lnm);
    res.send(`Welcome ${fnm} ${lnm}!`);
    //    res.sendFile(path.join(__dirname,"/welcome.html"));
});

app.get("/abc", (req, res)=>{
    console.log(Buffer.from(req.cookies.username,'base64').toString());
    console.log(req.cookies.userage);
    res.sendStatus(200);
});

//Post data via request body
app.post("/welcome.html", (req,res)=> {
    console.log(req.body);
    res.cookie("username", Buffer.from(req.body.fnm).toString('base64'));
    res.cookie("userage", 25,{httpOnly: true});
    res.send(`Thanks, ${req.body.fnm} ${req.body.lnm} for sending required information`);
});


app.listen(port,()=>{console.log(`Server is running on port ${port}`)});