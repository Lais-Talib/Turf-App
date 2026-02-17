const Turf = require('../models/Turf');

// @desc    Get all turfs
// @route   GET /api/turfs
// @access  Public
exports.getAllTurfs = async (req, res, next) => {
    try {
        const { location, minPrice, maxPrice } = req.query;

        let query = { isActive: true };

        // Filter by location
        if (location) {
            query.location = { $regex: location, $options: 'i' };
        }

        // Filter by price range
        if (minPrice || maxPrice) {
            query.pricePerHour = {};
            if (minPrice) query.pricePerHour.$gte = Number(minPrice);
            if (maxPrice) query.pricePerHour.$lte = Number(maxPrice);
        }

        const turfs = await Turf.find(query).sort({ createdAt: -1 });

        res.json(turfs);
    } catch (error) {
        next(error);
    }
};

// @desc    Get single turf
// @route   GET /api/turfs/:id
// @access  Public
exports.getTurfById = async (req, res, next) => {
    try {
        const turf = await Turf.findById(req.params.id);

        if (!turf) {
            return res.status(404).json({ message: 'Turf not found' });
        }

        res.json(turf);
    } catch (error) {
        next(error);
    }
};

// @desc    Create turf
// @route   POST /api/turfs
// @access  Private/Admin
exports.createTurf = async (req, res, next) => {
    try {
        const turf = await Turf.create(req.body);
        res.status(201).json(turf);
    } catch (error) {
        next(error);
    }
};

// @desc    Update turf
// @route   PUT /api/turfs/:id
// @access  Private/Admin
exports.updateTurf = async (req, res, next) => {
    try {
        const turf = await Turf.findById(req.params.id);

        if (!turf) {
            return res.status(404).json({ message: 'Turf not found' });
        }

        const updatedTurf = await Turf.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        res.json(updatedTurf);
    } catch (error) {
        next(error);
    }
};

// @desc    Delete turf (soft delete)
// @route   DELETE /api/turfs/:id
// @access  Private/Admin
exports.deleteTurf = async (req, res, next) => {
    try {
        const turf = await Turf.findById(req.params.id);

        if (!turf) {
            return res.status(404).json({ message: 'Turf not found' });
        }

        turf.isActive = false;
        await turf.save();

        res.json({ message: 'Turf deleted successfully' });
    } catch (error) {
        next(error);
    }
};
