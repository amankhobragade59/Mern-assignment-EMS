import mongoose from "mongoose";

const employeeSchema = mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        unique:true,
        required:true,
    },
    department:{
        type:String,
        required:true,
    },
    salary:{
        type:Number,
        required:true,
    },
    status:{
        type:String,
        default:"ACTIVE",
        required:true,
    },
},{timeStamps:true});

const Employee = mongoose.model("Employee",employeeSchema);
export default Employee;