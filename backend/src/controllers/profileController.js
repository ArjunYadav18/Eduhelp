const prisma = require('../db');

// @desc    Get current user's profile
// @route   GET /api/profile/me
// @access  Private
const getProfile = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        branch: true,
        semester: true,
      },
    });

    if (!user) return res.status(404).json({ message: 'User not found' });
    res.status(200).json(user);
  } catch (error) {
    console.error('Error fetching profile:', error);
    res.status(500).json({ message: 'Server error fetching profile' });
  }
};

// @desc    Update current user's profile
// @route   PUT /api/profile/me
// @access  Private
const updateProfile = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });

    const { name, branch, semester } = req.body;

    const updated = await prisma.user.update({
      where: { id: userId },
      data: { name, branch, semester },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        branch: true,
        semester: true,
      },
    });

    res.status(200).json(updated);
  } catch (error) {
    console.error('Error updating profile:', error);
    res.status(500).json({ message: 'Error updating profile' });
  }
};

module.exports = { getProfile, updateProfile };

