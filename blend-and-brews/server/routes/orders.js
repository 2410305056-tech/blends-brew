const router = require('express').Router();
const { create, getMyOrders, getAllOrders, updateStatus, getAnalytics } = require('../controllers/orderController');
const { auth, adminOnly } = require('../middleware/auth');

router.post('/', auth, create);
router.get('/mine', auth, getMyOrders);
router.get('/all', auth, adminOnly, getAllOrders);
router.put('/:id/status', auth, adminOnly, updateStatus);
router.get('/analytics', auth, adminOnly, getAnalytics);

module.exports = router;
