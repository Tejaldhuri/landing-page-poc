const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const sendCouponEmail = async (user, couponCode) => {
    try{
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: user.email,
    subject: "Your Coupon Code 🎉",
    html: `
      <h1>Dear ${user.name}</h1>
      <h2>Thanks for signing up!</h2>
      <p>Your coupon code is:</p>
      <h1>${couponCode}</h1>
    `
  });
} catch(e){
    console.error("Email Error:", e.message);
    throw new Error("Failed to send email");
}
};

module.exports = sendCouponEmail;