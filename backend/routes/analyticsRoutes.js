const router = require('express').Router();
const { getAnalytics } = require('../controllers/analyticsController');
const auth = require('../middleware/auth');

router.get('/', auth, getAnalytics);

module.exports = router;
