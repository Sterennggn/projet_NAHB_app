const express = require('express');
const { authenticate, requireAdmin } = require('../middleware/auth');
const {
  banAuthorController,
  unbanAuthorController,
  suspendStoryController,
  unsuspendStoryController,
  getStatisticsController,
  getUsersController,
  getReportsController,
  updateReportController
} = require('../controllers/adminController');

const router = express.Router();

// Toutes les routes admin nécessitent authentification et rôle admin
router.use(authenticate);
router.use(requireAdmin);

// Bannir un auteur
router.post('/ban-author/:userId', banAuthorController);

// Débannir un auteur
router.post('/unban-author/:userId', unbanAuthorController);

// Suspendre une histoire
router.post('/suspend-story/:storyId', suspendStoryController);

// Réactiver une histoire
router.post('/unsuspend-story/:storyId', unsuspendStoryController);

// Obtenir les statistiques globales
router.get('/statistics', getStatisticsController);

// Obtenir tous les utilisateurs
router.get('/users', getUsersController);

// Obtenir les signalements
router.get('/reports', getReportsController);

// Mettre à jour le statut d'un signalement
router.put('/reports/:id', updateReportController);

module.exports = router;
