const express = require('express');
const { body } = require('express-validator');
const { register, login, verifyToken } = require('../controllers/authController');

const router = express.Router();

router.post(
  '/register',
  [
    body('email').isEmail().normalizeEmail(),
    body('password').isLength({ min: 6 }),
    body('name').notEmpty().trim(),
  ],
  register
);

router.post('/login', login);
router.get('/verify', verifyToken);

module.exports = router;