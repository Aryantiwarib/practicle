const Student = require("../models/student")
const express = require("express")

const router = new express.Router();

router.get("/",(req,res)=>{
    res.render("home");
})

router.get("/students",(req,res)=>{
    res.render("createStudent")
})

router.post("/students",(req,res)=>{
    const {name,rollNumber,branch,marks} = req.body;

    if(!name || !rollNumber|| !branch || !marks){
        res.send("Please Provide all the details to proceed")
    }

    const student = Student.create({
        name,
        rollNumber,
        branch,
        marks
    })


    console.log("created")

    res.send("created")
})

router.get("/show/students",(req,res)=>{
    // find all students 
    const students = Student.find({})
    // console.log(students)
    res.render("students",{students})
})

router.get("/students/:id",(req,res)=>{
    const id = req.params.id;
    const student = Student.find({_id: id})
    console.log(student)
    res.send("Get Student")
})

router.put("/students/:id",(req,res)=>{
    const {name,rollNumber,branch,marks} = req.body;
    const id = req.params.id;
    const student = Student.find({_id: id})

    Student.updateOne({_id:id},{
        name,
        rollNumber,
        branch,
        marks
    })

    console.log(student)
    res.send("Updated Student")
})


router.delete("/students/:id",(req,res)=>{
    const id = req.params.id;
    const student = Student.find({_id: id})

    Student.deleteOne({_id:id})
    
    res.send("delete Student")
})

module.exports = router;