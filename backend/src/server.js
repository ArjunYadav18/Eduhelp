const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');

const authRoutes = require('./routes/authRoutes');
const resourceRoutes = require('./routes/resourceRoutes');

const eventRoutes = require('./routes/eventRoutes'); 



dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors());
app.use(express.json());
app.use(morgan('tiny')); // optional

// --- API Routes ---
app.use('/api/auth', authRoutes); // Use the auth routes
app.use('/api/resources', resourceRoutes); // Use the resource router
app.use('/api/events', eventRoutes);
app.get('/', (req, res) => {
  res.send('EduHelp JavaScript Backend is running!');
});

// health check
app.get('/health', (req, res) => res.send({ status: 'ok' }));

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});