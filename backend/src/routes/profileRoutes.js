const { Router } = require('express');
const { getMyProfile, updateMyProfile, getActivity } = require('../controllers/profileController');
const { protect } = require('../middleware/authMiddleware');

const router = Router();

// @route   GET /api/profile/me
// @desc    Get current user's profile
// @access  Private
// This route is protected. The 'protect' middleware runs first to verify the user's token.
// If the token is valid, it proceeds to the 'getMyProfile' controller function.
router.get('/me', protect, getMyProfile);

// @route   PUT /api/profile/me
// @desc    Update current user's profile
// @access  Private
// This route is also protected, ensuring only the logged-in user can update their own profile.
router.put('/me', protect, updateMyProfile);

// @route   GET /api/profile/activity
// @desc    Get current user's activity
// @access  Private
// This route is protected, allowing users to view their activity only if they are logged in.
router.get('/activity', protect, getActivity);

module.exports = router;
