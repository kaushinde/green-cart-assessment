const mongoose = require('mongoose');
const Route = require('./models/Route'); // adjust path if needed
const routes = require('./dataset/routes.json'); // your routes JSON file
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    await Route.deleteMany(); // remove old data
    await Route.insertMany(routes); // insert new routes
    console.log('Routes seeded successfully');
    mongoose.disconnect();
  })
  .catch(err => console.error(err));
