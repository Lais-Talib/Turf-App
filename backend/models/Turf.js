const mongoose = require('mongoose');

const turfSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please provide turf name'],
        trim: true,
    },
    location: {
        type: String,
        required: [true, 'Please provide location'],
    },
    description: {
        type: String,
        required: [true, 'Please provide description'],
    },
    images: [{
        type: String, // Base64 encoded images
    }],
    pricePerHour: {
        type: Number,
        required: [true, 'Please provide price per hour'],
        min: [0, 'Price cannot be negative'],
    },
    amenities: [{
        type: String,
    }],
    availableTimeSlots: [{
        type: String, // Format: "09:00-10:00", "10:00-11:00", etc.
    }],
    isActive: {
        type: Boolean,
        default: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Turf', turfSchema);
