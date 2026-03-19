const http = require("http")
const fs = require("fs")

http.createServer((req,res)=>{

// READ
if(req.method === "GET" && req.url === "/read"){

    fs.readFile("data.json","utf8",(err,data)=>{
        res.write(data)
        res.end()
    })
}
// CREATE (POST)
else if(req.method === "POST" && req.url === "/create"){

    let body = ""
    req.on("data",(chunk)=>{
        body += chunk
    })
    req.on("end",()=>{

        let newUser = JSON.parse(body)

        fs.readFile("data.json","utf8",(err,data)=>{

            let users = JSON.parse(data)

            users.push(newUser)

            fs.writeFile("data.json",JSON.stringify(users,null,2),(err)=>{
                res.write("User Added")
                res.end()
            })

        })

    })
}
else{
    res.write("Server running")
    res.end()
}
}).listen(5000,()=>console.log("Server running on port 5000"))