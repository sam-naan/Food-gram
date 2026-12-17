
const foodModel = require('../models/food.model');
const storageService = require('../services/storage.service');
const { v4:uuid } = require('uuid');


async function createFood(req, res) {
    if (!req.file) {
        return res.status(400).json({ message: 'Video file is required' });
    }

    try {
        const fileuploadResult = await storageService.uploadfile(req.file.buffer, uuid());

        const foodItem = await foodModel.create({
            name: req.body.name,
            description: req.body.description,
            video: fileuploadResult.url,
            foodPartner: req.foodPartner._id,
        });

        res.status(201).json({
            message: 'Food item created successfully',
            food: foodItem,
        });
    } catch (error) {
        res.status(500).json({
            message: error.message || 'Failed to upload food item',
        });
    }
}

async function getFoodItems(req, res){
    const foodItems = await foodModel.find({})
    res.status(200).json({
        message: 'Food items retrieved successfully',
        foodItems,
    })
}

module.exports = { 
    createFood,
    getFoodItems
}; 