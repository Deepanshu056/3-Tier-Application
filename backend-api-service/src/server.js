const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const itemRoutes = require('./routes/itemRoutes');
const authMiddleware = require('./middleware/authMiddleware');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/items', authMiddleware, itemRoutes);

// Public route
app.get('/api/public', (req, res) => {
  res.json({ message: 'Public endpoint - No auth needed' });
});

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', service: 'backend-api-service' });
});

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb+srv://deepanshuwork56_db_user:Z7lGobM5NP9Twg4O@cluster0.09gdt8l.mongodb.net/', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('Backend API: Connected to MongoDB'))
.catch(err => console.error('Backend API: MongoDB connection error:', err));

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => {
  console.log(`Backend API Service running on port ${PORT}`);
});