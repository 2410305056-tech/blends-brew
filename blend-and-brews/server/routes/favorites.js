const router = require('express').Router();
const { getMyFavorites, toggle } = require('../controllers/favoriteController');
const { auth } = require('../middleware/auth');

router.get('/', auth, getMyFavorites);
router.post('/toggle', auth, toggle);

module.exports = router;
