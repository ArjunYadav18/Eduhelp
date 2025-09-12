const prisma = require('../db');
const cloudinary = require('../config/cloudinaryConfig');

const bufferToDataURI = (file) => {
  return `data:${file.mimetype};base64,${file.buffer.toString('base64')}`;
};

const getResources = async (req, res) => {
  const { branch, semester, subject, category, search } = req.query;

  const where = {};
  if (branch) where.branch = branch;

  // Only add the semester to the query if it's a valid, non-empty number
  if (semester && !isNaN(parseInt(semester, 10))) {
    where.semester = parseInt(semester, 10);
  }

  if (subject) where.subject = subject;
  if (category) where.category = category;
  if (search) {
    where.OR = [
      { title: { contains: search, mode: 'insensitive' } },
      { subject: { contains: search, mode: 'insensitive' } },
    ];
  }

  try {
    const resources = await prisma.resource.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });
    res.status(200).json(resources);
  } catch (error) {
    console.error('Error fetching resources:', error);
    res.status(500).json({ message: 'Server error while fetching resources' });
  }
};

const uploadResource = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded.' });
  }

  try {
    const { title, subject, category, branch, semester } = req.body;
    if (!title || !subject || !category || !branch) {
      return res.status(400).json({ message: 'Missing required fields.' });
    }

    const semNum = semester && !isNaN(parseInt(semester, 10))
      ? parseInt(semester, 10)
      : null;
    if (semNum === null) {
      return res.status(400).json({ message: 'Invalid semester.' });
    }

    const uploaderId = req.user?.id;
    if (!uploaderId) return res.status(401).json({ message: 'Unauthorized' });

    const fileUri = bufferToDataURI(req.file);
    const uploadResult = await cloudinary.uploader.upload(fileUri, {
      resource_type: 'raw',
      folder: 'eduhelp_resources',
    });

    // Create record using fields that exist in your Resource model
    const newResource = await prisma.resource.create({
      data: {
        title,
        subject,
        category,
        branch,
        semester: semNum,
        fileUrl: uploadResult.secure_url,
        size: `${(uploadResult.bytes / 1024 / 1024).toFixed(2)} MB`,
        uploaderId, // Resource.uploaderId is a String in your schema
      },
    });

    res.status(201).json(newResource);
  } catch (error) {
    console.error('Error uploading file:', error);
    // include error.message for debugging — remove in production if needed
    res.status(500).json({ message: 'Error uploading file', detail: error.message });
  }
};

module.exports = { getResources, uploadResource };

