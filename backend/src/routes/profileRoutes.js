const { Router } = require('express');
const { getMyProfile, updateMyProfile } = require('../controllers/profileController');
const { protect } = require('../middleware/authMiddleware');

const router = Router();

// @route   GET /api/profile/me
// @desc    Get the profile of the currently logged-in user
// @access  Private
router.get('/me', protect, getMyProfile);

// @route   PUT /api/profile/me
// @desc    Update the profile of the currently logged-in user
// @access  Private
router.put('/me', protect, updateMyProfile);

module.exports = router;

