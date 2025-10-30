const Task = require('../Models/Task');


exports.createTask = async (req, res) => {
try {
const { title, description, status } = req.body;
const userId = req.user.id;
if (!title) return res.status(400).json({ message: 'Title required' });


const task = new Task({ title, description, status: status || 'pending', userId });
await task.save();
res.status(201).json(task);
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
};


exports.getTasks = async (req, res) => {
try {
const userId = req.user.id;
const tasks = await Task.find({ userId }).sort({ createdAt: -1 });
res.json(tasks);
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
};


exports.updateTask = async (req, res) => {
try {
const userId = req.user.id;
const taskId = req.params.id;
const updates = (({ title, description, status }) => ({ title, description, status }))(req.body);


const task = await Task.findOneAndUpdate({ _id: taskId, userId }, { $set: updates }, { new: true });
if (!task) return res.status(404).json({ message: 'Task not found' });
res.json(task);
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
};


exports.deleteTask = async (req, res) => {
try {
const userId = req.user.id;
const taskId = req.params.id;
const task = await Task.findOneAndDelete({ _id: taskId, userId });
if (!task) return res.status(404).json({ message: 'Task not found' });
res.json({ message: 'Task deleted' });
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
};