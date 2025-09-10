const prisma = require('../db');

// Get all events
const getEvents = async (req, res) => {
  try {
    const events = await prisma.event.findMany({});
    res.status(200).json(events);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error fetching events' });
  }
};

module.exports = { getEvents };