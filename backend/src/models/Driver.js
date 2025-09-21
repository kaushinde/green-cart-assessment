const mongoose = require('mongoose');

const driverSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  currentShiftHours: {
    type: Number,
    required: true,
    default: 0
  },
  past7DaysHours: {
    type: [Number],
    default: Array(7).fill(0) // initializes 7 days with 0 hours
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
    match: [/.+@.+\..+/, 'Please fill a valid email'], // optional validation
    required: false
  }
}, {
  timestamps: true // adds createdAt and updatedAt
});

module.exports = mongoose.model('Driver', driverSchema);
