const {Sequelize,DataTypes}=require("sequelize");
const sequelize=require("../utils/database.js")


const dummyModel=sequelize.define(
    'dummy',{
        id:{
            type:DataTypes.INTEGER,
            primaryKey:true,
            autoIncrement:true,
            allowNull:false
        },
        dummyName:{
          type:DataTypes.STRING,
          allowNull:false  
        }
        
    }

)


module.exports=dummyModel;