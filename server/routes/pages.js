const express = require('express');
const { body } = require('express-validator');
const { authenticate } = require('../middleware/auth');
const {
  createPageController,
  getStoryPagesController,
  getPageController,
  updatePageController,
  deletePageController
} = require('../controllers/pageController');

const router = express.Router();

router.use(authenticate);

// Créer une page
router.post('/', [
  body('story_id').isInt().withMessage('Story ID is required'),
  body('is_ending').optional().isBoolean(),
  body('ending_label').optional().trim()
], createPageController);

// Obtenir toutes les pages d'une histoire
router.get('/story/:storyId', getStoryPagesController);

// Obtenir une page par ID
router.get('/:id', getPageController);

// Modifier une page
router.put('/:id', [
  body('is_ending').optional().isBoolean(),
  body('ending_label').optional().trim(),
  body('text').optional().isString(),
  body('images').optional().isArray()
], updatePageController);

// Supprimer une page
router.delete('/:id', deletePageController);

module.exports = router;
