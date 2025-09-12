const { Router } = require('express');
const { getEvents, createEvent } = require('../controllers/eventController');
const { protect, admin } = require('../middleware/authMiddleware');

const router = Router();

router.get('/', getEvents);               // public
router.post('/', protect, admin, createEvent); // admin only

module.exports = router;