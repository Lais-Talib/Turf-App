const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    turf: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Turf',
        required: true,
    },
    date: {
        type: Date,
        required: [true, 'Please provide booking date'],
    },
    timeSlot: {
        type: String,
        required: [true, 'Please provide time slot'],
    },
    status: {
        type: String,
        enum: ['pending', 'confirmed', 'cancelled'],
        default: 'confirmed',
    },
    totalPrice: {
        type: Number,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

// Compound index to prevent double booking
bookingSchema.index({ turf: 1, date: 1, timeSlot: 1 }, { unique: true });

module.exports = mongoose.model('Booking', bookingSchema);
