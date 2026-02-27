const router = require('express').Router();
const { getAll, create } = require('../controllers/reviewController');
const { auth } = require('../middleware/auth');

router.get('/', getAll);
router.post('/', auth, create);

module.exports = router;
