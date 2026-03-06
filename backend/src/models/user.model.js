const mongoose = require('mongoose');
// import mongoose from 'mongoose';

// Define the User schema
const userSchema = new mongoose.Schema({
    fullname: {
        type: String,
        required: true
    },
    username: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
    }
},
  {
    timestamps: true
  }
);

const userModel = mongoose.model("User", userSchema);
module.exports = userModel;