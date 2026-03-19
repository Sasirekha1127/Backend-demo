// let fs = require("fs")
 
// fs.unlink("test.txt",(err)=>{
//     if(err) throw err
//     console.log("file deleted")
// }
// )

let fs = require("fs")

fs.readFile("test.txt","utf8",(err,data)=>{
    if(err) throw err

    let result = data.replace("World","")

    fs.writeFile("test.txt",result,(err)=>{
        if(err) throw err
        console.log("Word deleted")
    })
})