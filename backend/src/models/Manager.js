const mongoose = require('mongoose');

const managerSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  password: { // hashed
    type: String,
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Manager', managerSchema);
