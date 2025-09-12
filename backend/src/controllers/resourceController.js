const prisma = require('../db');
const cloudinary = require('../config/cloudinaryConfig');

// A helper function to convert the file buffer from multer into a format
// that Cloudinary can understand (a Data URI).
const bufferToDataURI = (file) => {
  return `data:${file.mimetype};base64,${file.buffer.toString('base64')}`;
};

// @desc    Get all resources with filtering
// @route   GET /api/resources
// @access  Public
const getResources = async (req, res) => {
  const { branch, semester, subject, category, search } = req.query;

  // Build a dynamic 'where' object for the Prisma query
  const where = {};
  if (branch) where.branch = branch;

  // Safely parse the semester and only add it to the query if it's a valid number.
  // This prevents crashes if the filter is empty.
  const semesterNumber = parseInt(semester, 10);
  if (!isNaN(semesterNumber)) {
    where.semester = semesterNumber;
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
      orderBy: {
        createdAt: 'desc' // Always show the newest resources first
      }
    });
    res.status(200).json(resources);
  } catch (error) {
    console.error('Error fetching resources:', error);
    res.status(500).json({ message: 'Server error fetching resources' });
  }
};

// @desc    Upload a new resource
// @route   POST /api/resources
// @access  Admin Only
const uploadResource = async (req, res) => {
  const { title, subject, category, branch, semester } = req.body;

  // Check if a file was actually included in the request
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded.' });
  }

  try {
    // Convert the file buffer to a Data URI
    const fileUri = bufferToDataURI(req.file);

    // Send the file to Cloudinary for storage
    const uploadResult = await cloudinary.uploader.upload(fileUri, {
      resource_type: 'auto', // Cloudinary will automatically detect the file type
      folder: 'eduhelp_resources', // Store it in a specific folder for organization
    });

    // Save the new resource's details, including the Cloudinary URL, to our database
    const newResource = await prisma.resource.create({
      data: {
        title,
        subject,
        category,
        branch,
        semester: parseInt(semester, 10),
        fileUrl: uploadResult.secure_url, // The secure URL from Cloudinary
        size: `${(uploadResult.bytes / 1024 / 1024).toFixed(2)} MB`, // Calculate file size
        uploaderId: req.user.id, // req.user is added by our 'protect' middleware
      },
    });

    res.status(201).json(newResource);
  } catch (error) {
    console.error('Error uploading file:', error);
    res.status(500).json({ message: 'Error uploading file' });
  }
};

module.exports = { getResources, uploadResource };

