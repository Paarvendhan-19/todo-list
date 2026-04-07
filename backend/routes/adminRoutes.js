const router = require('express').Router();
const { getUsers, getStats, getUserTasks } = require('../controllers/adminController');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

router.use(auth, admin);
router.get('/users', getUsers);
router.get('/stats', getStats);
router.get('/users/:id/tasks', getUserTasks);

module.exports = router;
