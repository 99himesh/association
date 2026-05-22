const { students, identityCard } = require("../model");

const addStudents=async(req,res)=>{
    res.send("Hello")
}
const addStudentAndIdCard=async(req,res)=>{
    try {
        const {studentData,idCards}=req.body;

        const student=await students.create(studentData);
        const idCard=await identityCard.create({
            ...idCards,
            studentId:student.id
        });
        console.log(idCard);
        return res.status(200).json({data:{student,idCard}})
        
    } catch (error) {
        console.log(error);
        res.status(500).json(error.message)
        
        
    }
}




module.exports={
    addStudents,
    addStudentAndIdCard
};