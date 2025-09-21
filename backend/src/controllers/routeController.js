const Route = require('../models/Route'); // Assuming Route model is defined

// Get all routes
exports.getRoutes = async (req, res) => {
  try {
    const routes = await Route.find();
    res.status(200).json(routes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Create a new route
exports.createRoute = async (req, res) => {
  const { routeId, distanceKm, trafficLevel, baseTimeMinutes } = req.body;

  // Input validation
  if (!routeId || !distanceKm || !trafficLevel || !baseTimeMinutes) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  try {
    const newRoute = new Route({ routeId, distanceKm, trafficLevel, baseTimeMinutes });
    await newRoute.save();
    res.status(201).json(newRoute);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update an existing route
exports.updateRoute = async (req, res) => {
  const { id } = req.params;
  const { routeId, distanceKm, trafficLevel, baseTimeMinutes } = req.body;

  // Input validation
  if (!routeId || !distanceKm || !trafficLevel || !baseTimeMinutes) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  try {
    const updatedRoute = await Route.findByIdAndUpdate(id, { routeId, distanceKm, trafficLevel, baseTimeMinutes }, { new: true });
    if (!updatedRoute) {
      return res.status(404).json({ error: 'Route not found.' });
    }
    res.status(200).json(updatedRoute);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete a route
exports.deleteRoute = async (req, res) => {
  const { id } = req.params;

  try {
    const deletedRoute = await Route.findByIdAndDelete(id);
    if (!deletedRoute) {
      return res.status(404).json({ error: 'Route not found.' });
    }
    res.status(200).json({ message: 'Route deleted successfully.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
