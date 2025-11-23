const express = require('express');
const cors = require('cors');

// Import routes
const theLoaiRoutes = require('./routes/theLoaiRoutes');
const sachRoutes = require('./routes/sachRoutes');
const banDocRoutes = require('./routes/banDocRoutes');

// Import middleware
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files (Frontend)
app.use(express.static('public'));

// API Routes
app.use('/api/the-loai', theLoaiRoutes);
app.use('/api/sach', sachRoutes);
app.use('/api/ban-doc', banDocRoutes);

// Home route
app.get('/api', (req, res) => {
  res.json({
    success: true,
    message: 'API Quản Lý Thư Viện',
    version: '1.0.0',
    endpoints: {
      theLoai: '/api/the-loai',
      sach: '/api/sach',
      banDoc: '/api/ban-doc'
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint không tồn tại'
  });
});

// Error handler (phải để cuối cùng)
app.use(errorHandler);

module.exports = app;