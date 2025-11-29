const express = require('express');
const { body } = require('express-validator');
const {
  registerController,
  loginController,
  verifyController
} = require('../controllers/authController');

const router = express.Router();

// Inscription
router.post('/register', [
  body('username').trim().isLength({ min: 3, max: 50 }).withMessage('Username must be between 3 and 50 characters'),
  body('email').isEmail().withMessage('Invalid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
], registerController);

// Connexion
router.post('/login', [
  body('email').isEmail().withMessage('Invalid email'),
  body('password').notEmpty().withMessage('Password is required')
], loginController);

// Vérifier le token
router.get('/verify', verifyController);

module.exports = router;
