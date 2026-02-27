const mongoose = require('mongoose');

const couponSchema = new mongoose.Schema({
    code: { type: String, required: true, unique: true, uppercase: true },
    discount: { type: Number, required: true, min: 0, max: 100 },
    maxUses: { type: Number, default: 1 },
    currentUses: { type: Number, default: 0 },
    expiresAt: { type: Date, required: true },
    createdByWheel: { type: Boolean, default: false },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    active: { type: Boolean, default: true },
}, { timestamps: true });

couponSchema.methods.isValid = function () {
    return this.active && this.currentUses < this.maxUses && new Date() < this.expiresAt;
};

module.exports = mongoose.model('Coupon', couponSchema);
