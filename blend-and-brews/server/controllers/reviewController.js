const Review = require('../models/Review');

exports.getAll = async (req, res) => {
    try {
        const reviews = await Review.find().populate('user', 'name').sort({ createdAt: -1 });
        res.json(reviews);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.create = async (req, res) => {
    try {
        const { rating, comment } = req.body;
        const review = await Review.create({ user: req.user._id, rating, comment });
        const populated = await review.populate('user', 'name');
        res.status(201).json(populated);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};
