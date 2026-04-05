const User = require('../models/User');
const { createCouponForUser } = require('../services/coupon.service');
const sendCouponEmail = require('../services/email.service');

exports.signupUser = async (req, res) => {
  try {
    const { name, email } = req.body  || {};

    if (!email) {
      return res.status(400).json({ message: "All fields required" });
    }
    let user = await User.findOne({ email });
    if (user) {
      
      return res.status(400).json({ message: "User already exists" });
    }
    user = await User.create({ name, email });
    const coupon = await createCouponForUser(user._id);
    await sendCouponEmail(user, coupon.code);

    res.json({
      message: "Signup successful",
      coupon: coupon.code
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};