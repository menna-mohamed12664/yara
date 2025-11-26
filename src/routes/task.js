const express=require("express")
const Tasks = require("../models/tasks")

const router=express.Router()
const auth = require("../middleware/auth")
const admin=require("../middleware/admin")




//add
router.post("/task",async(req,res)=>{
    try{
         const task=new Tasks({...req.body ,ownar:req.user.id})
         await task.save()
          res.status(200).send(task)

    }catch(e){
               res.status(400).send({err:e.message})
    }
})

router.get("/tasks",auth ,async(req,res)=>{
    try{
         // const tasks=await Tasks.find({})
         // if(!tasks) return res.status(404).send("التاسك غير موجود")
          await req.user.populate("tasks")
          res.status(200).send(req.user.tasks)
    }catch(e){

        res.status(400).send({err:e.message})
    }
})


router.get("/task/:id",async(req,res)=>{
    try{
        const _id=req.params.id
        // const task=await Tasks.findById(req.params.id)
        const task=await Tasks.findOne({_id:_id  ,ownar:req.user.id})
         if(!task) return res.status(404).send("التاسك ليس ملكك")
         await task.populate('ownar')
         res.status(200).send(task) 
    }catch(e){
        res.status(400).send({err:e.message})
    }
})
//////////////////////////////////////////////
//patch
router.patch("/task/:id",auth,async(req,res)=>{
    try{
        const _id=req.params.id
        const task=await Tasks.findOneAndUpdate({_id: _id ,ownar :req.user.id} ,req.body ,{
                    new:true,
                    runValidators:true

        })
        
        if(!task) return res.status(404).send("the file is not found")
    await task.save()
    res.status(200).send(task)
               }catch(e){
        res.status(500).send({err:e.massage})
    }
})
/////////////////////////////////////////////////////////
//delete
router.delete("/task/:id",auth,async(req,res)=>{
    try{
const _id=req.params.id
const task=await Tasks.findOneAndDelete({_id:_id ,ownar:req.user.id})
if(!task) return res.status(404).send("التاسك غير موجود")
res.status(200).send("تم حذف التاسك")
    }catch(e){
        res.status(500).send({error:e.massage})
    }
})
module.exports=router