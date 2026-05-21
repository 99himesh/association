const express=require("express");
const router=express.Router();
const dummyController=require("../controller/dummyController.js")

router.get("/",dummyController.dummyPost)


module.exports=router;