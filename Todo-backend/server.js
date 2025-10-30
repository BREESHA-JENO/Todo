const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');


dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());


const PORT = process.env.PORT || 8000;


// Routes
const usersRoute = require('./router/users');
const tasksRoute = require('./router/tasks');


app.use('/api/users', usersRoute);
app.use('/api/tasks', tasksRoute);


// connect to mongo
mongoose
.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
.then(() => {
console.log('Connected to MongoDB');
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
})
.catch(err => {
console.error('MongoDB connection error:', err.message);
});