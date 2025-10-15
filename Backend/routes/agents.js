const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const { createAgent, listAgents } = require('../controllers/agentController');


router.post('/', auth, createAgent); // admin creates agent
router.get('/', auth, listAgents);


module.exports = router;