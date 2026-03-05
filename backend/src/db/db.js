const mongoose = require('mongoose');
require('node:dns').setServers(['1.1.1.1', '8.8.8.8']);
function connectDB() {
    // MongoDB connection URI
    const mongoURI = process.env.MONGO_URI;
    
    // Connect to MongoDB using Mongoose
    mongoose.connect(mongoURI)
        .then(() => {
            console.log('Connected to MongoDB');
        })
        .catch((err) => {
            console.log('Error connecting to MongoDB', err);
        });
}

module.exports = connectDB;