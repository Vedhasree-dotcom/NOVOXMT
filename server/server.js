const express = require('express');
const mongoose = require('mongoose');
const app = express();
const authRoute = require('./Routes/AuthRoute')
// const adminRoute = require('./Routes/adminRoute')
// const studentRoute = require('./Routes/studentsRoute')

app.use(express.json());
app.use(cors());

mongoose.connect('mongodb://localhost:27017/novoxdB').then(() => console.log('Connected to MongoDB'))


app.use('/api', authRoute);
// app.use('/api', adminRoute);
// app.use('/api', studentRoute);


app.listen(5000, () => {
    console.log('Server is running on port 5000')
})