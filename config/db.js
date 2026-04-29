const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/techInventoryDB');
        console.log('DB connected');
    } catch (err) {
        console.error('DB error:', err.message);
    }
};

module.exports = connectDB;