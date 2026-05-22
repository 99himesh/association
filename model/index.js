const students=require("./studentModel.js")
const identityCard=require("./identityCard.js")


//one to one 


students.hasOne(identityCard);
identityCard.belongsTo(students);


module.exports={
    students,identityCard
}