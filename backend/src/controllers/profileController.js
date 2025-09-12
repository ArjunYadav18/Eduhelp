const prisma = require('../db');

// @desc    Get current user's profile
// @route   GET /api/profile/me
// @access  Private
const getMyProfile = async (req, res) => {
  try {
    const userProfile = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        branch: true,
        semester: true,
      },
    });

    if (userProfile) {
      res.status(200).json(userProfile);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error fetching profile' });
  }
};

// @desc    Update current user's profile
// @route   PUT /api/profile/me
// @access  Private
const updateMyProfile = async (req, res) => {
  try {
    const updatedUser = await prisma.user.update({
      where: {
        id: req.user.id, // req.user comes from the 'protect' middleware
      },
      data: {
        name: req.body.name,
        branch: req.body.branch,
        semester: req.body.semester,
      },
      select: { // Select the data to send back, excluding the password
        id: true,
        name: true,
        email: true,
        role: true,
        branch: true,
        semester: true,
      },
    });
    res.status(200).json(updatedUser);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error updating profile' });
  }
};

const getActivity = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });
    const uploads = await prisma.resource.findMany({
      where: { uploaderId: userId },
      orderBy: { createdAt: 'desc' },
      take: 20,
    });
    res.status(200).json({ uploads });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error fetching activity' });
  }
};

// ✅ This line is the key. It makes BOTH functions available for import.
module.exports = { getMyProfile, updateMyProfile, getActivity };