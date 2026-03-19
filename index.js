let myserver = require("http")

let app = myserver.createServer((req, res) => {
     if(req.url=="/"){res.write("Hello World")
    res.end()
}
else if(req.url=="/about"){
    res.write("This is about page")
    res.end()
}
else if(req.url=="/contact"){
    res.write("This is contact page")
    res.end()
}
else{
    res.write("Page not found")
    res.end()
}
})
app.listen(3000, () => console.log("Server is running on port 3000"))