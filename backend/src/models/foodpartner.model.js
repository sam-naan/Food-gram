const mongoose = require('mongoose');

// Define the FoodPartner schema
const foodPartnerSchema = new mongoose.Schema({
    restaurant_name: {
        type: String,
        required: true
    },
    owner_name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    phone_no: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    }
});

const foodPartnerModel = mongoose.model("FoodPartner", foodPartnerSchema);
module.exports = foodPartnerModel;