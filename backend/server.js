const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const connectDB = async () => {
    if (!process.env.MONGODB_URI) {
        console.log('⚠️ MongoDB URI not found in .env. Using in-memory storage.');
        return;
    }
    
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            serverSelectionTimeoutMS: 10000,
            connectTimeoutMS: 10000,
            retryWrites: true,
        });
        console.log('✅ MongoDB Connected');
    } catch (err) {
        console.log('⚠️ MongoDB Connection Failed. Using local storage mode.');
        console.log('Error:', err.message);
        console.log('📌 To fix: Add your IP to MongoDB Atlas whitelist at https://cloud.mongodb.com/');
    }
};

connectDB();

// Helper function to convert MongoDB _id to id for frontend compatibility
const formatTask = (task) => {
    const taskObj = task.toObject ? task.toObject() : task;
    return {
        ...taskObj,
        id: taskObj._id || taskObj.id,
    };
};

const formatProfile = (user) => {
    const userObj = user.toObject ? user.toObject() : user;
    return {
        ...userObj,
        id: userObj._id || userObj.id,
    };
};

// Task Schema
const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    date: {
        type: String,
        required: true,
    },
    priority: {
        type: String,
        enum: ['low', 'medium', 'high'],
        default: 'medium',
    },
    status: {
        type: String,
        enum: ['todo', 'in-progress', 'done'],
        default: 'todo',
    },
    completed: {
        type: Boolean,
        default: false,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

const Task = mongoose.model('Task', taskSchema);

// User Profile Schema
const userSchema = new mongoose.Schema({
    userId: {
        type: String,
        unique: true,
        default: 'default-user',
    },
    name: {
        type: String,
        default: 'User',
    },
    email: {
        type: String,
        default: '',
    },
    updatedAt: {
        type: Date,
        default: Date.now,
    },
});

const User = mongoose.model('User', userSchema);

// Fallback in-memory storage
let inMemoryTasks = [];
let inMemoryUsers = [];

// Routes

// Get all tasks
app.get('/api/tasks', async (req, res) => {
    try {
        if (mongoose.connection.readyState === 1) {
            const tasks = await Task.find().sort({ createdAt: -1 });
            res.json(tasks.map(formatTask));
        } else {
            res.json(inMemoryTasks);
        }
    } catch (err) {
        res.json(inMemoryTasks);
    }
});

// Create a task
app.post('/api/tasks', async (req, res) => {
    try {
        if (mongoose.connection.readyState === 1) {
            const task = new Task({
                title: req.body.title,
                date: req.body.date,
                priority: req.body.priority,
                status: req.body.status,
                completed: req.body.completed,
            });
            const newTask = await task.save();
            res.status(201).json(formatTask(newTask));
        } else {
            const newTask = {
                _id: Date.now().toString(),
                id: Date.now().toString(),
                ...req.body,
                createdAt: new Date(),
            };
            inMemoryTasks.push(newTask);
            res.status(201).json(newTask);
        }
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Update a task
app.patch('/api/tasks/:id', async (req, res) => {
    try {
        if (mongoose.connection.readyState === 1) {
            const task = await Task.findById(req.params.id);
            if (!task) return res.status(404).json({ message: 'Task not found' });

            if (req.body.title) task.title = req.body.title;
            if (req.body.date) task.date = req.body.date;
            if (req.body.priority) task.priority = req.body.priority;
            if (req.body.status) task.status = req.body.status;
            if (req.body.completed !== undefined) task.completed = req.body.completed;

            const updatedTask = await task.save();
            res.json(formatTask(updatedTask));
        } else {
            const task = inMemoryTasks.find(t => t._id === req.params.id || t.id === req.params.id);
            if (!task) return res.status(404).json({ message: 'Task not found' });
            
            Object.assign(task, req.body);
            res.json(task);
        }
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Delete a task
app.delete('/api/tasks/:id', async (req, res) => {
    try {
        if (mongoose.connection.readyState === 1) {
            const task = await Task.findByIdAndDelete(req.params.id);
            if (!task) return res.status(404).json({ message: 'Task not found' });
            res.json({ message: 'Task deleted', id: req.params.id });
        } else {
            inMemoryTasks = inMemoryTasks.filter(t => t._id !== req.params.id && t.id !== req.params.id);
            res.json({ message: 'Task deleted' });
        }
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Health check
app.get('/api/health', (req, res) => {
    const dbConnected = mongoose.connection.readyState === 1;
    res.json({ 
        status: 'Server running',
        database: dbConnected ? 'MongoDB connected' : 'Using in-memory storage',
        mode: dbConnected ? 'production' : 'development (offline)'
    });
});

// Get user profile
app.get('/api/profile/:userId', async (req, res) => {
    try {
        if (mongoose.connection.readyState === 1) {
            let user = await User.findOne({ userId: req.params.userId });
            if (!user) {
                user = await User.create({ userId: req.params.userId });
            }
            res.json(formatProfile(user));
        } else {
            const user = inMemoryUsers.find(u => u.userId === req.params.userId);
            if (user) {
                res.json(user);
            } else {
                const newUser = { userId: req.params.userId, id: req.params.userId, name: 'User', email: '', updatedAt: new Date() };
                inMemoryUsers.push(newUser);
                res.json(newUser);
            }
        }
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Update user profile
app.patch('/api/profile/:userId', async (req, res) => {
    try {
        if (mongoose.connection.readyState === 1) {
            let user = await User.findOne({ userId: req.params.userId });
            if (!user) {
                user = await User.create({ userId: req.params.userId });
            }
            if (req.body.name) user.name = req.body.name;
            if (req.body.email) user.email = req.body.email;
            user.updatedAt = new Date();
            const updatedUser = await user.save();
            res.json(formatProfile(updatedUser));
        } else {
            let user = inMemoryUsers.find(u => u.userId === req.params.userId);
            if (!user) {
                user = { userId: req.params.userId, id: req.params.userId, name: 'User', email: '', updatedAt: new Date() };
                inMemoryUsers.push(user);
            }
            if (req.body.name) user.name = req.body.name;
            if (req.body.email) user.email = req.body.email;
            user.updatedAt = new Date();
            res.json(user);
        }
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
