const http = require("http");
const fs = require("fs");

http.createServer((req,res)=>{

if(req.url === "/read"){

    fs.readFile("test.txt","utf8",(err,data)=>{
        if(err) throw err;

        res.write(data);
        res.end();
    });

}

else if(req.url === "/delete"){

    fs.unlink("test.txt",(err)=>{
        if(err) throw err;

        res.write("File deleted!");
        res.end();
    });

}

else if(req.url === "/update"){

    fs.appendFile("test.txt","\nNew content added",(err)=>{
        if(err) throw err;

        res.write("File updated!");
        res.end();
    });

}

else{
    res.write("Server running");
    res.end();
}

}).listen(4000,()=>console.log("Server is running on port 4000"));

