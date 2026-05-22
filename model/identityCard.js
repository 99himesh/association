const {Sequelize,DataTypes}=require("sequelize");
const sequelize=require("../utils/database.js")


const identityCard=sequelize.define(
    'identitycard',{
        id:{
            type:DataTypes.INTEGER,
            primaryKey:true,
            autoIncrement:true,
            allowNull:false
        },
        cardNumber:{
          type:DataTypes.INTEGER,
          allowNull:false  
        }
        
    }

)


module.exports=identityCard;