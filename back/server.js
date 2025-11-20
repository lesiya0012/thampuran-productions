require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const app = express();
const PORT = process.env.PORT || 5000;


console.log('MONGODB_URI:', process.env.MONGODB_URI);

const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const contactRoutes = require('./routes/contact');
const errorHandler = require('./middleware/errorhandler');



app.use(cors());
app.use(express.json());            
app.use(morgan('dev'));           

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});


app.use('/api/auth', authRoutes);
app.use('/api', contactRoutes);
app.use(errorHandler);



connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}).catch((err) => {
  console.error('Failed to connect DB:', err);
  process.exit(1);
});