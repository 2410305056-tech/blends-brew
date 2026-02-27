const router = require('express').Router();
const { getAll, getById, create, update, remove } = require('../controllers/menuController');
const { auth, adminOnly } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', getAll);
router.get('/:id', getById);
router.post('/', auth, adminOnly, upload.single('image'), create);
router.put('/:id', auth, adminOnly, upload.single('image'), update);
router.delete('/:id', auth, adminOnly, remove);

module.exports = router;
