const express = require('express');
const foodController = require('../controllers/food.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const router = express.Router();
const multer = require('multer');

const upload = multer({ 
    storage: multer.memoryStorage(),
});
// Route to create a new food item
router.post('/', 
    authMiddleware.authFoodPartnerMiddleware, 
    upload.single('video'), 
    foodController.createFood);
// Route to get all food items (customers and food partners)
router.get('/',
    authMiddleware.authAnyMiddleware,
    foodController.getFoodItems
);
module.exports = router