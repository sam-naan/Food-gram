const mongoose = require('mongoose');

// Define the FoodPartner schema
const foodPartnerSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    }
});

const foodPartnerModel = mongoose.model("FoodPartner", foodPartnerSchema);
module.exports = foodPartnerModel;