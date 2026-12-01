const mongoose = require('mongoose');

// Connect to the MongoDB Atlas database
mongoose.connect(process.env.DATABASE_URI)
    .then(() => {
        console.log('Successfully connected to MongoDB');
    })
    .catch((err) => {
        console.error('MongoDB connection failed:', err.message);
    });

module.exports = mongoose;
