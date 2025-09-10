const { Router } = require('express');
const { getEvents } = require('../controllers/eventController');

const router = Router();

// This route is public for any visitor
router.get('/', getEvents);

module.exports = router;