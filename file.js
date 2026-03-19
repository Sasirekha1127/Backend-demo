let fs = require("fs")

fs.writeFile("test.txt", "Hello World",(err)=>{
    if(err) throw err
    console.log("file created")
})