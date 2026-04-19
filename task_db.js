const mongoose = require('mongoose');
const dbName = "TaskDB";
const connectionString = `mongodb://127.0.0.1:27017/${dbName}`;

mongoose.connect(connectionString)
    .then(() => console.log(`Connected successfully to database: ${dbName}`))
    .catch((err) => console.error("Could not connect to MongoDB:", err));


const taskSchema = new mongoose.Schema({
    studentID: { type: String, required: true },
    studentName: { type: String, required: true },
    course: String,
    subjects: [{
        title: String,
        marks: Number,
        grade: String,
        performance: String
    }],
    totalMarks: Number,
    percentage: Number,
    backlogCount: Number,
    backlogList: [String],
    createdAt: { type: Date, default: Date.now }
});

const Task = mongoose.model('Tasks', taskSchema);
console.log("Database 'TaskDB' and Collection 'Tasks' are configured.");
module.exports = Task;