const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    category: {
        type: String,
        required: true,
        enum: ['coffee', 'food', 'pastry', 'beverage'],
    },
    image: { type: String, default: '' },
    chefRecommended: { type: Boolean, default: false },
    available: { type: Boolean, default: true },
    tags: [String],
}, { timestamps: true });

module.exports = mongoose.model('MenuItem', menuItemSchema);
