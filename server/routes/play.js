const express = require('express');
const { authenticate } = require('../middleware/auth');
const {
  startGameController,
  makeChoiceController,
  getMySessionsController,
  getUnlockedEndingsController,
  restartGameController
} = require('../controllers/playController');

const router = express.Router();

router.use(authenticate);

// Démarrer ou reprendre une partie
router.post('/start/:storyId', startGameController);

// Faire un choix et aller à la page suivante
router.post('/choose', makeChoiceController);

// Obtenir l'historique des parties de l'utilisateur
router.get('/my-sessions', getMySessionsController);

// Obtenir les fins débloquées pour une histoire
router.get('/unlocked-endings/:storyId', getUnlockedEndingsController);

// Recommencer une nouvelle partie
router.post('/restart/:storyId', restartGameController);

module.exports = router;
