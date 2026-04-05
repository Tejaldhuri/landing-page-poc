const mongoose = require('mongoose');

const couponSchema = new mongoose.Schema({
  code: String,
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
});

module.exports = mongoose.model('Coupon', couponSchema);