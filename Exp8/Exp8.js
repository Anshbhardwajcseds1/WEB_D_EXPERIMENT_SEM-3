const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

const studentSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    roll: { type: String, required: true, trim: true },
    branch: { type: String, required: true, trim: true },
    age: { type: Number, required: true, min: 0 }
});
const Student = mongoose.model('Experiment8Student', studentSchema, 'students');

app.post('/students/seed', async (req, res) => {
    try {
        if (await Student.exists({})) {
            return res.status(409).json({ message: 'Students already exist; seed the collection only once.' });
        }

        const students = await Student.insertMany([
            { name: 'Aarav Sharma', roll: '101', branch: 'CSE', age: 21 },
            { name: 'Diya Patel', roll: '102', branch: 'IT', age: 19 },
            { name: 'Kabir Singh', roll: '103', branch: 'CSE', age: 22 },
            { name: 'Meera Gupta', roll: '104', branch: 'ECE', age: 20 },
            { name: 'Ishaan Verma', roll: '105', branch: 'CSE', age: 23 }
        ]);
        return res.status(201).json({ message: 'Five student records inserted.', students });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
});

app.get('/students/older-than-20', async (req, res) => {
    try {
        const students = await Student.find({ age: { $gt: 20 } });
        return res.json(students);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

app.put('/students/:roll/age', async (req, res) => {
    const age = Number(req.body.age);
    if (!Number.isInteger(age) || age < 0) {
        return res.status(400).json({ message: 'Age must be a non-negative integer.' });
    }

    try {
        const student = await Student.findOneAndUpdate(
            { roll: req.params.roll },
            { $set: { age } },
            { new: true, runValidators: true }
        );
        if (!student) {
            return res.status(404).json({ message: 'Student not found.' });
        }
        return res.json(student);
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
});

app.delete('/students/:roll', async (req, res) => {
    try {
        const student = await Student.findOneAndDelete({ roll: req.params.roll });
        if (!student) {
            return res.status(404).json({ message: 'Student not found.' });
        }
        return res.json({ message: 'Student deleted.', student });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

app.get('/students', async (req, res) => {
    try {
        return res.json(await Student.find());
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

const PORT = Number(process.env.PORT) || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/studentDB';

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log(`Connected to ${mongoose.connection.name}.`);
        app.listen(PORT, () => console.log(`Experiment 8 server running at http://localhost:${PORT}`));
    })
    .catch((error) => {
        console.error('Could not connect to MongoDB:', error.message);
        process.exitCode = 1;
    });
