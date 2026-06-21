const mongoose=require("mongoose");

const studentSchema= new mongoose.Schema({
    name: {
        type: String,
        minlength:3,
        required: true
    },
    age: {
        type: Number,
        required: true,
        minlength: 5
    },
    email:{
        type: String,
        required: true,
        minlength: 4
    },
    course: {
        type: String,
        required: true,
        minlength:2
    },
    city:{
        type: String,
        required: true,
        minlength: 2
    }
    
})

module.exports=mongoose.model("student managemnet", studentSchema);