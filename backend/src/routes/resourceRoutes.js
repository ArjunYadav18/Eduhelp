const { Router } = require('express');
const { getResources, uploadResource } = require('../controllers/resourceController');
const { protect, admin } = require('../middleware/authMiddleware');

const router = Router();

// This route is now public for any visitor
router.get('/', getResources);

// The upload route is STILL protected for admins only
router.post('/', protect, admin, uploadResource);

module.exports = router;