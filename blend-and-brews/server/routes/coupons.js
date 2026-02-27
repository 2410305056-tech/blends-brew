const router = require('express').Router();
const { getWheelSegments, spin, validate, getAll, toggleActive } = require('../controllers/couponController');
const { auth, adminOnly } = require('../middleware/auth');

router.get('/wheel', getWheelSegments);
router.post('/spin', auth, spin);
router.post('/validate', auth, validate);
router.get('/all', auth, adminOnly, getAll);
router.put('/:id/toggle', auth, adminOnly, toggleActive);

module.exports = router;
