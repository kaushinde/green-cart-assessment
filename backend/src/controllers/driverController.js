const Driver = require('../models/Driver'); 

// Get all drivers
exports.getDrivers = async (req, res) => {
  try {
    const drivers = await Driver.find();
    res.status(200).json(drivers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Create a new driver
exports.createDriver = async (req, res) => {
  const { name, currentShiftHours, past7DayWorkHours } = req.body;

  // Input validation
  if (!name || !currentShiftHours || !past7DayWorkHours) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  try {
    const newDriver = new Driver({ name, currentShiftHours, past7DayWorkHours });
    await newDriver.save();
    res.status(201).json(newDriver);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update an existing driver
exports.updateDriver = async (req, res) => {
  const { id } = req.params;
  const { name, currentShiftHours, past7DayWorkHours } = req.body;

  // Input validation
  if (!name || !currentShiftHours || !past7DayWorkHours) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  try {
    const updatedDriver = await Driver.findByIdAndUpdate(id, { name, currentShiftHours, past7DayWorkHours }, { new: true });
    if (!updatedDriver) {
      return res.status(404).json({ error: 'Driver not found.' });
    }
    res.status(200).json(updatedDriver);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete a driver
exports.deleteDriver = async (req, res) => {
  const { id } = req.params;

  try {
    const deletedDriver = await Driver.findByIdAndDelete(id);
    if (!deletedDriver) {
      return res.status(404).json({ error: 'Driver not found.' });
    }
    res.status(200).json({ message: 'Driver deleted successfully.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
