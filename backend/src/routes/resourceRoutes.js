const { Router } = require('express');
const { getResources, uploadResource } = require('../controllers/resourceController');
const { protect, admin } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

const router = Router();

// @route   GET /api/resources
// @desc    Get all resources (publicly accessible)
router.get('/', getResources);

// @route   POST /api/resources
// @desc    Upload a new resource (admin only)
// This route runs a chain of middleware before executing the controller:
// 1. protect: Checks if the user is logged in.
// 2. admin: Checks if the logged-in user has the 'ADMIN' role.
// 3. upload.single('file'): Processes the incoming file named 'file'.
// 4. uploadResource: The main controller logic runs only if all previous steps pass.
router.post('/', protect, admin, upload.single('file'), uploadResource);

module.exports = router;

