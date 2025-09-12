const prisma = require('../db');

// Get all events
const getEvents = async (req, res) => {
  try {
    const events = await prisma.event.findMany({ orderBy: { date: 'asc' } });
    res.status(200).json(events);
  } catch (err) {
    console.error('Error fetching events:', err);
    res.status(500).json({ message: 'Server error fetching events' });
  }
};

// Create a new event
const createEvent = async (req, res) => {
  try {
    const { title, description, date, location, category, registrationLink, organizer, prize } = req.body;
    if (!title || !date) return res.status(400).json({ message: 'Missing required fields' });

    const event = await prisma.event.create({
      data: {
        title,
        description: description || '',
        category: category || '',
        date: new Date(date),
        location: location || '',
        registrationLink: registrationLink || '',
        organizer: organizer || '',
        prize: prize || null,
      },
    });

    res.status(201).json(event);
  } catch (err) {
    console.error('Error creating event:', err);
    res.status(500).json({ message: 'Server error creating event' });
  }
};

module.exports = { getEvents, createEvent };