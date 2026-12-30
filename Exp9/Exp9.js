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
const Student = mongoose.model('Experiment9Student', studentSchema, 'students');

app.post('/students', async (req, res) => {
    try {
        const student = await Student.create(req.body);
        return res.status(201).json(student);
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
});

app.get('/students', async (req, res) => {
    try {
        return res.json(await Student.find());
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

app.put('/students/:id', async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ message: 'A valid student ID is required.' });
    }

    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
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

app.delete('/students/:id', async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ message: 'A valid student ID is required.' });
    }

    try {
        const student = await Student.findByIdAndDelete(req.params.id);
        if (!student) {
            return res.status(404).json({ message: 'Student not found.' });
        }
        return res.json({ message: 'Student deleted.', student });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

const PORT = Number(process.env.PORT) || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/studentApiDB';

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log(`Connected to ${mongoose.connection.name}.`);
        app.listen(PORT, () => console.log(`Experiment 9 API running at http://localhost:${PORT}`));
    })
    .catch((error) => {
        console.error('Could not connect to MongoDB:', error.message);
        process.exitCode = 1;
    });
