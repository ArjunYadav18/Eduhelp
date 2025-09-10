const prisma = require('../db');

const getResources = async (req, res) => {
  try {
    const resources = await prisma.resource.findMany({}); // Gets all resources for now
    res.status(200).json(resources);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error fetching resources' });
  }
};

const uploadResource = async (req, res) => {
  res.status(200).json({
    message: `Welcome, Admin ${req.user.name}! Resource upload endpoint is ready.`,
  });
};

// ✅ This line is the key. It makes BOTH functions available for import.
module.exports = { getResources, uploadResource };