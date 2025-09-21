const mongoose = require('mongoose');
const Driver = require('./models/Driver');
const drivers = require('./dataset/drivers.json'); // load your JSON file
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    await Driver.deleteMany(); // remove old data
    await Driver.insertMany(drivers); // insert new data
    console.log('Drivers seeded successfully');
    mongoose.disconnect();
  })
  .catch(err => console.error(err));
