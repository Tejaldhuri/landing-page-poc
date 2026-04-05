const express = require('express');
const router = express.Router();
const { signupUser } = require('../controllers/user.controller');

router.post('/signup', signupUser);

module.exports = router;