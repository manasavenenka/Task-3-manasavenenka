const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.static("public"));
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb+srv://manasa:hello123@cluster0.eqvtfbk.mongodb.net/studentDB?retryWrites=true&w=majority")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));
// Student Schema
const studentSchema = new mongoose.Schema({
    name: String
});

// Student Model
const Student = mongoose.model("Student", studentSchema);

// Add Student API
app.post("/addStudent", async (req, res) => {

    const student = new Student({
        name: req.body.name
    });

    await student.save();

    res.send("Student Saved");
});

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});

app.listen(5000, () => {
    console.log("Server Started");
});