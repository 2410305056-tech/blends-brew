const Order = require('../models/Order');
const User = require('../models/User');
const Coupon = require('../models/Coupon');

exports.create = async (req, res) => {
    try {
        const { items, couponCode } = req.body;
        let total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
        let discount = 0;
        let couponUsed = '';

        if (couponCode) {
            const coupon = await Coupon.findOne({ code: couponCode.toUpperCase() });
            if (coupon && coupon.isValid()) {
                discount = Math.round(total * (coupon.discount / 100));
                total -= discount;
                coupon.currentUses++;
                await coupon.save();
                couponUsed = coupon.code;
            }
        }

        const loyaltyPointsEarned = Math.floor(total / 10);
        const order = await Order.create({
            user: req.user._id, items, total, discount, couponUsed, loyaltyPointsEarned,
        });

        await User.findByIdAndUpdate(req.user._id, { $inc: { loyaltyPoints: loyaltyPointsEarned } });
        res.status(201).json(order);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

exports.getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
        res.json(orders);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 });
        res.json(orders);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.updateStatus = async (req, res) => {
    try {
        const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
        if (!order) return res.status(404).json({ message: 'Order not found' });
        res.json(order);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

exports.getAnalytics = async (req, res) => {
    try {
        const today = new Date(); today.setHours(0, 0, 0, 0);
        const [dailyOrders, totalRevenue, popularItems] = await Promise.all([
            Order.countDocuments({ createdAt: { $gte: today } }),
            Order.aggregate([{ $group: { _id: null, total: { $sum: '$total' } } }]),
            Order.aggregate([
                { $unwind: '$items' },
                { $group: { _id: '$items.name', count: { $sum: '$items.quantity' } } },
                { $sort: { count: -1 } },
                { $limit: 10 },
            ]),
        ]);
        res.json({
            dailyOrders,
            totalRevenue: totalRevenue[0]?.total || 0,
            popularItems,
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
