const userModel = require('../models/user.model');
const foodPartnerModel = require('../models/foodpartner.model');
const bcryptjs = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Register user
async function registerUser(req, res) {
    const { fullname, username, email, password } = req.body;
    
    const isUserAlreadyExists = await userModel.findOne({
        $or: [{ email }, { username }]
    });

    if (isUserAlreadyExists) {
        return res.status(400).json({
            message: 'User already exists'
        });
    }

    // Hash the password with a salt round of 10
    const hashedPassword = await bcryptjs.hash(password, 10); 

    // Create a new user with the hashed password
    const user = await userModel.create({
        fullname,
        username,
        email,
        password: hashedPassword
    });

    // Generate a JWT token for the user
    const token = jwt.sign({ 
        id: user._id,
    }, process.env.JWT_SECRET)

    // Set the token in a cookie
    res.cookie("token", token)
    res.status(201).json({
        message: 'User registered successfully',
        user: {
            id: user._id,
            email: user.email,
            username: user.username,
            fullname: user.fullname,
        }
    })
}

// Login user
async function loginUser(req, res) {
        const { email, password } = req.body;
        
        const user = await userModel.findOne({
            $or: [{ email }, { username }]
        });

        if (!user) {
            return res.status(400).json({
                message: 'Invalid email/username'
            });
        }
        // Compare the password with the hashed password
        const isPasswordValid = await bcryptjs.compare(password, user.password);
        // If the password is invalid, return an error response
        if (!isPasswordValid) {
            return res.status(400).json({
                message: 'Invalid password'
            });
        }
        // Generate a JWT token for the user
        const token = jwt.sign({ 
            id: user._id,
        }, process.env.JWT_SECRET)

        // Set the token in a cookie
        res.cookie("token", token)
        res.status(200).json({
            message: 'User logged in successfully',
            user: {
                id: user._id,
                email: user.email,
                username: user.username,
                fullname: user.fullname,
            }
        })
 }

// Logout user
async function logoutUser(req, res) {
    // Clear the token cookie
    res.clearCookie("token");
    res.status(200).json({
        message: 'User logged out successfully'
    })
}

// Register Food Partner
async function registerFoodPartner(req, res) {
    const { restaurant_name, owner_name, email, phone_no, address, password } = req.body;

    const isAccountAlreadyExists = await foodPartnerModel.findOne({
        email
    });

    if (isAccountAlreadyExists) {
        return res.status(400).json({
            message: 'Food Partner already exists'
        });
    }

    // Hash the password with a salt round of 10
    const hashedPassword = await bcryptjs.hash(password, 10); 

    // Create a new food partner with the hashed password
    const foodPartner = await foodPartnerModel.create({
        restaurant_name,
        owner_name,
        email,
        phone_no,
        address,
        password: hashedPassword
    });

    // Generate a JWT token for the food partner
    const token = jwt.sign({ 
        id: foodPartner._id,
    }, process.env.JWT_SECRET)

    // Set the token in a cookie
    res.cookie("token", token)

    res.status(201).json({
        message: 'Food Partner registered successfully',
        foodPartner: {
            id: foodPartner._id,
            email: foodPartner.email,
            restaurant_name: foodPartner.restaurant_name,
            owner_name: foodPartner.owner_name,
            phone_no: foodPartner.phone_no,
            address: foodPartner.address
        }
    })
}

// Login Food Partner
async function loginFoodPartner(req, res) {
    const { email, password } = req.body;

    const foodPartner = await foodPartnerModel.findOne({
        email
    });

    if (!foodPartner) {
        return res.status(400).json({
            message: 'Invalid email or password'
        });
    }
    // Compare the password with the hashed password
    const isPasswordValid = await bcryptjs.compare(password, foodPartner.password);
    // If the password is invalid, return an error response
    if (!isPasswordValid) {
        return res.status(400).json({
            message: 'Invalid email or password'
        });
    }

    // Generate a JWT token for the food partner
    const token = jwt.sign({ 
        id: foodPartner._id,
    }, process.env.JWT_SECRET)

    // Set the token in a cookie
    res.cookie("token", token)
    res.status(200).json({
        message: 'Food Partner logged in successfully',
        foodPartner: {
            id: foodPartner._id,
            email: foodPartner.email,
            restaurant_name: foodPartner.restaurant_name,
            owner_name: foodPartner.owner_name,
            phone_no: foodPartner.phone_no,
            address: foodPartner.address
        }
    })
}

// Logout Food Partner
async function logoutFoodPartner(req, res) {
    // Clear the token cookie
    res.clearCookie("token");
    res.status(200).json({
        message: 'Food Partner logged out successfully'
    })
}

module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    registerFoodPartner,
    loginFoodPartner,
    logoutFoodPartner
};
