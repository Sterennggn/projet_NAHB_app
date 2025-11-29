const express = require('express');
const { body } = require('express-validator');
const { authenticate } = require('../middleware/auth');
const {
  createStoryController,
  listStoriesController,
  getThemesController,
  searchStoriesController,
  getStoryController,
  updateStoryController,
  deleteStoryController,
  getMyStoriesController,
  getMyStatsController,
  getStoryStatsController,
  rateStoryController,
  getMyRatingController,
  reportStoryController
} = require('../controllers/storyController');

const router = express.Router();

// Toutes les routes nécessitent une authentification
router.use(authenticate);

// Créer une histoire
router.post('/', [
  body('title').trim().isLength({ min: 1, max: 255 }).withMessage('Title is required'),
  body('description').optional().trim(),
  body('tags').optional().trim(),
  body('theme').optional().trim()
], createStoryController);

// Lister toutes les histoires
router.get('/', listStoriesController);

// Obtenir la liste des thèmes disponibles
router.get('/themes/list', getThemesController);

// Rechercher des histoires
router.get('/search', searchStoriesController);

// Obtenir les histoires de l'utilisateur connecté
router.get('/my/stories', getMyStoriesController);

// Obtenir les statistiques globales de l'auteur
router.get('/my/stats', getMyStatsController);

// Obtenir une histoire par ID
router.get('/:id', getStoryController);

// Modifier une histoire
router.put('/:id', [
  body('title').optional().trim().isLength({ min: 1, max: 255 }),
  body('description').optional().trim(),
  body('tags').optional().trim(),
  body('theme').optional().trim(),
  body('status').optional().isIn(['draft', 'published']),
  body('start_page_id').optional()
], updateStoryController);

// Supprimer une histoire
router.delete('/:id', deleteStoryController);

// Obtenir les statistiques détaillées d'une histoire
router.get('/:id/stats', getStoryStatsController);

// Noter une histoire
router.post('/:id/rate', [
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  body('comment').optional().trim()
], rateStoryController);

// Obtenir la note de l'utilisateur pour une histoire
router.get('/:id/my-rating', getMyRatingController);

// Signaler une histoire
router.post('/:id/report', [
  body('reason').trim().isLength({ min: 10, max: 500 }).withMessage('Reason must be between 10 and 500 characters')
], reportStoryController);

module.exports = router;
