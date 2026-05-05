const express = require("express");
const router = express.Router();
const studentsController = require("../controllers/StudentController");
const stdValidator = require("../middlewares/StudentValidatorMWR");
const auth = require("../middlewares/AuthMWRPermission");

router.param("id", (req,res,nxt,val)=>{
    //parameter validation
    if(/^[0-9a-fA-F]{24}&/.test(val)) {
        //add param as prop for req
        req.id = val; 
        nxt();
    } else {
        res.status(400).send("Invalid ID Format");
    }
});

//create new student 
router.post("/",stdValidator,auth, studentsController.addNewStudent);

//Delete data
router.delete("/:id",auth, studentsController.deleteStudent);

//update student data
router.put("/:id",auth, studentsController.updateStudent);

router.all("/", (req, res, nxt)=>{
    console.log("Request received on Students collection.");
    nxt();
});

//request all students
router.get("/", studentsController.getAllStudents);

//Request specific student
//Passing data from client to server via url parameters
router.get("/:id", studentsController.getStudentByID);

//Passing data from client to server via url parameters
router.get("/:id", (req, res)=>{
    let studentId = req.params.id;
    const std = students.find((val, index, arr)=>{
        return val.id == studentId
    });
    if(std) return res.json(std);
    else return res.send("There is no student with this ID!")
});

module.exports = router;