const mongoose = require('mongoose');

const simulationSchema = new mongoose.Schema({
  inputs: {
    type: Object, // { availableDrivers, routeStartTime, maxHoursPerDriver }
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  kpis: {
    profit: Number,
    efficiency: Number,
    onTimeCount: Number,
    totalCount: Number
  },
  orders: {
    type: Array, // per-order breakdown
    default: []
  }
});

module.exports = mongoose.model('Simulation', simulationSchema);
