const express = require('express');
const authController = require('../controllers/auth.controller');

const router = express.Router();

// Routes for user authentication
router.post('/user/register', authController.registerUser);
router.post('/user/login', authController.loginUser);
router.post('/user/logout', authController.logoutUser);

// Routes for food partner authentication
router.post('/food-partner/register', authController.registerFoodPartner);
router.post('/food-partner/login', authController.loginFoodPartner);
router.post('/food-partner/logout', authController.logoutFoodPartner);

module.exports = router;