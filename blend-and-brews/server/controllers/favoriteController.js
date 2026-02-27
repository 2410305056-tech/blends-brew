const Favorite = require('../models/Favorite');

exports.getMyFavorites = async (req, res) => {
    try {
        const favs = await Favorite.find({ user: req.user._id }).populate('menuItem');
        res.json(favs.map(f => f.menuItem));
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.toggle = async (req, res) => {
    try {
        const { menuItemId } = req.body;
        const existing = await Favorite.findOne({ user: req.user._id, menuItem: menuItemId });
        if (existing) {
            await existing.deleteOne();
            return res.json({ favorited: false });
        }
        await Favorite.create({ user: req.user._id, menuItem: menuItemId });
        res.json({ favorited: true });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
