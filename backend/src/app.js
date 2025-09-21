const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const driverRoutes = require('./routes/driverRoutes');
const routeRoutes = require('./routes/routeRoutes');
const orderRoutes = require('./routes/orderRoutes');



const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/drivers', driverRoutes);
app.use('/api/routes', routeRoutes);
app.use('/api/orders', orderRoutes);


// Test route
app.get('/', (req, res) => {
  res.send({ message: 'Backend is running!' });
});

module.exports = app;
