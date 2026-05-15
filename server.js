const dotenv = require('dotenv');
// Load env vars
dotenv.config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const visitorRoutes = require('./routes/visitorRoutes');
const otpRoutes = require('./routes/otpRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // Body parser

// Mount routes
app.use('/api/visitors', visitorRoutes);
app.use('/api/otp', otpRoutes);
app.use('/api/auth', require('./routes/authRoutes'));

// Basic route for testing
app.get('/', (req, res) => {
  res.send('Visitor Management API is running...');
});

// Connect to database and start server
const startServer = async () => {
  try {
    await connectDB();
    
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`Server running in development mode on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
};

startServer();
