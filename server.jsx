const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
mongoose.connect("mongodb://localhost:27017/sandra")
    .then(() => {console.log("Connected to MongoDB");})
    .catch(err => console.log( err));
    const studentSchema = new mongoose.Schema({
        name: String,
        course: String
    });
    app.post("/add", async (req, res) => {
    
        const student = new student(req.body);
        await student.save()
        res.json({ message: "Student added " });
    }
    );
    app.get("/students", async (req, res) => {
        const data = await Student.find();
        res.json(data);
    });
    app.delete("/delete/:id", async (req, res) => {
        await Student.findByIdAndDelete(req.params.id);
        res.send( "Student deleted" )
});

        app.listen(5000, () => {
            console.log("Server is running on port 5000");
    });
    
