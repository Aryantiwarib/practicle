const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    rollNumber:{
        type:String,
        required:true,
    },
    branch:{
        type:String
    },
    marks:{
        type:Number,   
    }
},
    {timestamps:true})

const Student = mongoose.model("student",studentSchema);

module.exports = Student;