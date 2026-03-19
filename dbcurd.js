const express = require("express")
const mongoose = require("mongoose")

const app = express()
app.use(express.json())

// MongoDB connect
mongoose.connect("mongodb://localhost:27017/studentdb")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err))

// Schema
const studentSchema = new mongoose.Schema({
id:Number,
name:String,
age:Number,
course:String
})

const Student = mongoose.model("list",studentSchema)

// CREATE
app.post("/addstudent", async (req,res)=>{

const {id,name,age,course} = req.body

// new student create
await Student.create({id,name,age,course})

// all students fetch
let students = await Student.find()
 
// sort by name (A-Z)
students.sort((a,b)=> a.name.localeCompare(b.name))

// clear collection
await Student.deleteMany()

 // re-insert sorted data
await Student.insertMany(students)

res.json(students)

})

// READ
app.get("/students", async (req,res)=>{
const students = await Student.find()
res.json(students)
})

// UPDATE
app.post("/updatestudent/:id", async (req,res)=>{
const {id,name,age,course} = req.body
const updated = await Student.findOneAndUpdate(
{id},
{name,age,course},
{new:true}
)
res.json(updated)
})

// DELETE
app.get("/deletestudent/:id", async (req,res)=>{
await Student.findOneAndDelete({id:req.params.id})
res.send("Student deleted")
})

// SERVER
app.listen(3001, ()=>{
console.log("Server running on port 3001")
})