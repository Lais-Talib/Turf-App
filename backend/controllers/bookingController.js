const Booking = require('../models/Booking');
const Turf = require('../models/Turf');

// @desc    Create booking
// @route   POST /api/bookings
// @access  Private
exports.createBooking = async (req, res, next) => {
    try {
        const { turf, date, timeSlot } = req.body;

        // Check if turf exists
        const turfExists = await Turf.findById(turf);
        if (!turfExists) {
            return res.status(404).json({ message: 'Turf not found' });
        }

        // Check if date is in the future
        const bookingDate = new Date(date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (bookingDate < today) {
            return res.status(400).json({ message: 'Cannot book for past dates' });
        }

        // Check if slot is available
        const existingBooking = await Booking.findOne({
            turf,
            date: bookingDate,
            timeSlot,
            status: { $ne: 'cancelled' },
        });

        if (existingBooking) {
            return res.status(400).json({ message: 'This time slot is already booked' });
        }

        // Create booking
        const booking = await Booking.create({
            user: req.user._id,
            turf,
            date: bookingDate,
            timeSlot,
            totalPrice: turfExists.pricePerHour,
            status: 'confirmed',
        });

        const populatedBooking = await Booking.findById(booking._id)
            .populate('turf', 'name location pricePerHour')
            .populate('user', 'name email');

        res.status(201).json(populatedBooking);
    } catch (error) {
        next(error);
    }
};

// @desc    Get user bookings
// @route   GET /api/bookings/user
// @access  Private
exports.getUserBookings = async (req, res, next) => {
    try {
        const bookings = await Booking.find({ user: req.user._id })
            .populate('turf', 'name location pricePerHour images')
            .sort({ date: -1 });

        res.json(bookings);
    } catch (error) {
        next(error);
    }
};

// @desc    Get all bookings
// @route   GET /api/bookings
// @access  Private/Admin
exports.getAllBookings = async (req, res, next) => {
    try {
        const bookings = await Booking.find()
            .populate('turf', 'name location')
            .populate('user', 'name email')
            .sort({ createdAt: -1 });

        res.json(bookings);
    } catch (error) {
        next(error);
    }
};

// @desc    Cancel booking
// @route   PUT /api/bookings/:id/cancel
// @access  Private
exports.cancelBooking = async (req, res, next) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        // Check if user owns the booking or is admin
        if (booking.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Not authorized to cancel this booking' });
        }

        // Check if booking is already cancelled
        if (booking.status === 'cancelled') {
            return res.status(400).json({ message: 'Booking is already cancelled' });
        }

        booking.status = 'cancelled';
        await booking.save();

        res.json(booking);
    } catch (error) {
        next(error);
    }
};

// @desc    Update booking status
// @route   PUT /api/bookings/:id/status
// @access  Private/Admin
exports.updateBookingStatus = async (req, res, next) => {
    try {
        const { status } = req.body;

        if (!['pending', 'confirmed', 'cancelled'].includes(status)) {
            return res.status(400).json({ message: 'Invalid status' });
        }

        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        booking.status = status;
        await booking.save();

        res.json(booking);
    } catch (error) {
        next(error);
    }
};
