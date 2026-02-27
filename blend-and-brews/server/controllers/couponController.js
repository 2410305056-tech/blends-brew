const Coupon = require('../models/Coupon');
const crypto = require('crypto');

const WHEEL_SEGMENTS = [
    { label: '10% Off', discount: 10 },
    { label: '15% Off', discount: 15 },
    { label: '20% Off', discount: 20 },
    { label: '5% Off', discount: 5 },
    { label: 'Free Coffee', discount: 100 },
    { label: '25% Off', discount: 25 },
    { label: 'Try Again', discount: 0 },
    { label: '30% Off', discount: 30 },
];

exports.getWheelSegments = (req, res) => {
    res.json(WHEEL_SEGMENTS.map(s => s.label));
};

exports.spin = async (req, res) => {
    try {
        const segmentIndex = Math.floor(Math.random() * WHEEL_SEGMENTS.length);
        const segment = WHEEL_SEGMENTS[segmentIndex];

        if (segment.discount === 0) {
            return res.json({ segmentIndex, label: segment.label, coupon: null });
        }

        const code = 'BB' + crypto.randomBytes(3).toString('hex').toUpperCase();
        const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days

        const coupon = await Coupon.create({
            code, discount: segment.discount, maxUses: 1, expiresAt,
            createdByWheel: true, user: req.user._id,
        });

        res.json({ segmentIndex, label: segment.label, coupon: { code: coupon.code, discount: coupon.discount, expiresAt } });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.validate = async (req, res) => {
    try {
        const coupon = await Coupon.findOne({ code: req.body.code?.toUpperCase() });
        if (!coupon) return res.status(404).json({ message: 'Coupon not found' });
        if (!coupon.isValid()) return res.status(400).json({ message: 'Coupon expired or fully used' });
        res.json({ discount: coupon.discount, code: coupon.code });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getAll = async (req, res) => {
    try {
        const coupons = await Coupon.find().populate('user', 'name email').sort({ createdAt: -1 });
        res.json(coupons);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.toggleActive = async (req, res) => {
    try {
        const coupon = await Coupon.findById(req.params.id);
        if (!coupon) return res.status(404).json({ message: 'Coupon not found' });
        coupon.active = !coupon.active;
        await coupon.save();
        res.json(coupon);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
