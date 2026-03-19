const express = require("express");
const fs = require("fs");
let bd = require("body-parser");
let db = require("mongoose");

db.connect("mongodb://localhost:27017/studentdb")
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => { console.log("Error connecting to MongoDB" + err) });

let studentSchema = new db.Schema({
    name: { required: true, unique: true, type:String },
    age: { required: true, type: Number },
    course: { required: true, type: String }
});
let addstudent = db.model("Student", studentSchema);


const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }))

// Helper function to generate unique IDs
function generateId() {
    return Date.now(); // using timestamp as unique id
}

// --------------------
// POST - CREATE (insert)
// --------------------
app.post("/add", (req, res) => {
    const { name, age, course } = req.body;
    if (!name || !age || !course) return res.send("Missing data");

    fs.readFile("data.json", "utf8", (err, data) => {
        if (err) return res.send("Error reading file");

        let users = JSON.parse(data || "[]");
        const newUser = { id: generateId(), name, age: Number(age), course };
        users.push(newUser);

        fs.writeFile("data.json", JSON.stringify(users, null, 2), () => {
            res.json(newUser); // return the created user with id
        });
    });
});

// --------------------
// POST - UPDATE by id
// --------------------
app.post("/update", (req, res) => {
    const { id, name, age, course } = req.body;
    if (!id) return res.send("ID required to update");

    fs.readFile("data.json", "utf8", (err, data) => {
        if (err) return res.send("Error reading file");

        let users = JSON.parse(data || "[]");
        let user = users.find(u => u.id == id);
        if (!user) return res.send("User Not Found");

        if (name) user.name = name;
        if (age) user.age = Number(age);
        if (course) user.course = course;

        fs.writeFile("data.json", JSON.stringify(users, null, 2), () => {
            res.json(user); // return updated user
        });
    });
});

// --------------------
// GET - READ all users
// --------------------
app.get("/read", (req, res) => {
    fs.readFile("data.json", "utf8", (err, data) => {
        if (err) return res.send("Error reading file");
        let users = JSON.parse(data || "[]");
        res.json(users);
    });
});

// --------------------
// GET - DELETE by id
// Example: /delete?id=1678976543210
// --------------------
app.get("/delete", (req, res) => {
    const { id } = req.query;
    if (!id) return res.send("ID required to delete");

    fs.readFile("data.json", "utf8", (err, data) => {
        if (err) return res.send("Error reading file");

        let users = JSON.parse(data || "[]");
        const index = users.findIndex(u => u.id == id);
        if (index === -1) return res.send("User Not Found");

        const deletedUser = users.splice(index, 1)[0];
        fs.writeFile("data.json", JSON.stringify(users, null, 2), () => {
            res.json(deletedUser);
        });
    });
});

// --------------------
// GET - FILTER by course
// Example: /filter?course=MCA
// --------------------
app.get("/filter", (req, res) => {
    const { course } = req.query;
    if (!course) return res.send("Course required to filter");

    fs.readFile("data.json", "utf8", (err, data) => {
        let users = JSON.parse(data || "[]");
        const filtered = users.filter(u => u.course === course);
        res.json(filtered);
    });
});

// --------------------
// GET - SORT by name or age
// Example: /sort?by=age&order=desc
// --------------------
app.get("/sort", (req, res) => {
    const { by = "name", order = "asc" } = req.query;

    fs.readFile("data.json", "utf8", (err, data) => {
        let users = JSON.parse(data || "[]");

        users.sort((a, b) => {
            if (by === "age") return order === "asc" ? a.age - b.age : b.age - a.age;
            else return order === "asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
        });

        res.json(users);
    });
});

// --------------------
// GET - SEARCH by name or course
// Example: /search?query=sasi
// --------------------
app.get("/search", (req, res) => {
    const { query } = req.query;
    if (!query) return res.send("Query required for search");

    fs.readFile("data.json", "utf8", (err, data) => {
        let users = JSON.parse(data || "[]");

        const result = users.filter(u =>
            (u.name && u.name.toLowerCase().includes(query.toLowerCase())) ||
            (u.course && u.course.toLowerCase().includes(query.toLowerCase()))
        );

        res.json(result);
    });
});
app.post("/addstudent", async (req, res) => {
let { name, age, course } = req.body || {}
    await addstudent.create({ name, age, course });
    res.send("Student added to MongoDB");
});

app.listen(3000, () => console.log("Server running on port 3000"));