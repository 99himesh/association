const express=require("express");
const router=express.Router();
const studentsController=require("../controller/studentsController.js")

router.get("/addStudent",studentsController.addStudents)
router.post("/studentAndIdCard",studentsController.addStudentAndIdCard)


module.exports=router;