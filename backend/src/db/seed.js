require('dotenv').config();
const mongoose = require('mongoose');
const bcryptjs = require('bcryptjs');
const userModel = require('../models/user.model');
const foodPartnerModel = require('../models/foodpartner.model');
const foodModel = require('../models/food.model');

const SAMPLE_FOODS = [
    {
        name: 'Crispy Street Tacos',
        description: 'Freshly grilled tortillas packed with smoky spices and salsa.',
        video: 'http://localhost:3000/videos/3298479-hd_720_1366_25fps.mp4',
    },
    {
        name: 'Artisan Pasta Bowl',
        description: 'Handmade pasta tossed in roasted garlic and herb sauce.',
        video: 'http://localhost:3000/videos/5269551-hd_720_1280_24fps.mp4',
    },
    {
        name: 'Signature Sizzling Platter',
        description: 'Chef special served straight from the kitchen grill.',
        video: 'http://localhost:3000/videos/6202680-uhd_2160_3840_25fps.mp4',
    },
];

async function seed() {
    const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/food-gram';
    await mongoose.connect(mongoURI);
    console.log('Connected to MongoDB');

    const hashedPassword = await bcryptjs.hash('password123', 10);

    let user = await userModel.findOne({ email: 'foodie@foodgram.dev' });
    if (!user) {
        user = await userModel.create({
            fullname: 'Demo Foodie',
            username: 'demofoodie',
            email: 'foodie@foodgram.dev',
            password: hashedPassword,
        });
    }

    let partner = await foodPartnerModel.findOne({ email: 'partner@foodgram.dev' });
    if (!partner) {
        partner = await foodPartnerModel.create({
            restaurant_name: 'Food-Gram Kitchen',
            owner_name: 'Chef Demo',
            email: 'partner@foodgram.dev',
            phone_no: '+1 555 0100',
            address: '123 Flavor Street',
            password: hashedPassword,
        });
    }

    const existingFoods = await foodModel.countDocuments();
    if (existingFoods === 0) {
        await foodModel.insertMany(
            SAMPLE_FOODS.map((item) => ({
                ...item,
                foodPartner: partner._id,
            }))
        );
        console.log(`Seeded ${SAMPLE_FOODS.length} sample food videos.`);
    } else {
        console.log(`Database already has ${existingFoods} food items; skipping food seed.`);
    }

    console.log('Demo customer: foodie@foodgram.dev / password123');
    console.log('Demo partner:  partner@foodgram.dev / password123');
    await mongoose.disconnect();
}

seed().catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
});
