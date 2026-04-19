const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const Task = require('./task_db');

const app = express();
const PORT = 3000;


app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname));


app.get('/', (req, res) => {
    res.send(`
        <h1>Student Marksheet Server is Running!</h1>
        <p>To view your data, visit: <a href="/api/get-marks">/api/get-marks</a></p>
        <p>To submit data, use your <a href="student_marksheet.html">HTML Form</a></p>
    `);
});


app.post('/api/save-marks', async (req, res) => {
    try {
        const studentData = req.body;


        const newTask = new Task({
            studentID: studentData.ID,
            studentName: studentData.Name,
            course: studentData.Course,
            subjects: studentData.Subjects.map(s => ({
                title: s.Title,
                marks: s.Marks,
                grade: s.Grade,
                performance: s.Performance
            })),
            totalMarks: studentData.Total,
            percentage: studentData.Percentage,
            backlogCount: studentData.Backlog,
            backlogList: studentData.BacklogList
        });

        const savedTask = await newTask.save();
        console.log("Data saved to TaskDB/Tasks collection:", savedTask);
        res.status(201).json({ message: "Data saved successfully!", id: savedTask._id });
    } catch (error) {
        console.error("Error saving data:", error);
        res.status(500).json({ error: "Failed to save data to database." });
    }
});
app.get('/api/get-marks', async (req, res) => {
    try {
        const tasks = await Task.find();
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ error: "Failed to retrieve data." });
    }
});
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`- POST data to http://localhost:${PORT}/api/save-marks`);
    console.log(`- GET all data from http://localhost:${PORT}/api/get-marks`);
});
