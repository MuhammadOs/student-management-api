const Student = require("../models/StudentModel");
const asyncFunction = require("../middlewares/Async");

//createStudent
let addNewStudent=(req,res,next)=>{
    let std = new Student({
        name: req.body.name, dept: req.body.dept, id: req.body.id
    });

    std.save().then(()=>{
        res.send(std);
    })
    .catch((err)=>{
        next(err);
    });
}

//getStudentByID
let getStudentByID = asyncFunction(async (req,res)=> {
    const std = await Student.findById(req.params.id);
    if(!std) {
        return res.status(404).send("No student found with the given ID");
    }
    res.send(student);
    }
);

//getAllStudents
let getAllStudents = asyncFunction(async (req,res)=> {
    const students = await Student.find().select({name: 1, dept: 1, id: 1}).sort({id:1});
    res.send(students);
    }
);

//updateStudent
let updateStudent = asyncFunction(async (req,res)=> {
    let std = await Student.findOneAndUpdate(req.params.id, req.body,{returnOriginal: false});
    if(!std) {
        return res.status(404).send("No student found with the given ID");
    }
    res.send(student);
    }
);

//deleteStudent
let deleteStudent = asyncFunction(async (req,res)=>{
    let std = await Student.findByIdAndRemove(req.params.id);
    if(!std) {
        return res.status(404).send("No student found with the given ID");
    }
    res.send(student);
    }
);

module.exports={
    addNewStudent,
    getStudentByID,
    getAllStudents,
    updateStudent,
    deleteStudent
}