const Coupon = require('../models/Coupon');

const generateCouponCode = () => {
  return 'SAVE-' + Math.random().toString(36).substring(2, 8).toUpperCase();
};

const createCouponForUser = async (userId) => {
  const code = generateCouponCode();

  const coupon = await Coupon.create({
    code,
    assignedTo: userId
  });

  return coupon;
};

module.exports = {
  createCouponForUser
};