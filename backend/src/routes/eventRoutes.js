const { Router } = require('express');
const { getEvents, createEvent } = require('../controllers/eventController');
const { protect, admin } = require('../middleware/authMiddleware');

const router = Router();

// This route is public for any visitor
router.get('/', getEvents);

// This route is for creating events, protected and admin only
router.post('/', protect, admin, createEvent);

module.exports = router;