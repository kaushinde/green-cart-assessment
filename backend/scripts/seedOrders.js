const mongoose = require('mongoose');
const Order = require('./models/Order'); // adjust path if needed
const orders = require('./dataset/orders.json'); // your orders JSON file
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    await Order.deleteMany(); // remove old data
    await Order.insertMany(orders); // insert new orders
    console.log('Orders seeded successfully');
    mongoose.disconnect();
  })
  .catch(err => console.error(err));
