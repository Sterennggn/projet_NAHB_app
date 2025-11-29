const express = require('express');
const { body } = require('express-validator');
const { authenticate } = require('../middleware/auth');
const {
  createChoiceController,
  getPageChoicesController,
  updateChoiceController,
  deleteChoiceController
} = require('../controllers/choiceController');

const router = express.Router();

router.use(authenticate);

// Créer un choix
router.post('/', [
  body('page_id').isInt().withMessage('Page ID is required'),
  body('target_page_id').optional().isInt(),
  body('text').trim().isLength({ min: 1 }).withMessage('Choice text is required')
], createChoiceController);

// Obtenir tous les choix d'une page
router.get('/page/:pageId', getPageChoicesController);

// Modifier un choix
router.put('/:id', [
  body('target_page_id').optional().isInt(),
  body('text').optional().trim().isLength({ min: 1 })
], updateChoiceController);

// Supprimer un choix
router.delete('/:id', deleteChoiceController);

module.exports = router;
