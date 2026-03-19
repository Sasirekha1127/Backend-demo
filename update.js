let fs = require("fs")

fs.appendFile("test.txt"," Welcome sasi ",(err)=>{
    if(err) throw err
    console.log("file updated")
})