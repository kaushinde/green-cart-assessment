const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Manager = require('../models/Manager');

router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  const manager = await Manager.findOne({ username });
  if (!manager) return res.status(401).json({ message: 'Invalid credentials' });

  const isMatch = await bcrypt.compare(password, manager.password);
  if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

  const token = jwt.sign(
    { id: manager._id, username: manager.username },
    process.env.JWT_SECRET,
    { expiresIn: '8h' }
  );

  res.json({ token });
});

module.exports = router;
